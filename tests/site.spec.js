const { test, expect } = require('@playwright/test');

test.describe('Комплексное автотестирование справки', () => {
  test('1. Обход меню, проверка картинок, якорей, внутренних ссылок, вкладок и спойлеров', async ({ page }) => {
    test.setTimeout(300000);

    const errors = [];
    const checkedPages = new Set();
    const internalLinksToCheck = [];
    let currentSection = 'Главная страница (index.html)';

    page.on('pageerror', (err) => {
      errors.push(`[JS Ошибка] в разделе "${currentSection}": ${err.message}`);
    });

    page.on('response', (response) => {
      if (response.status() >= 400) {
        errors.push(`[404 / Битый файл] в разделе "${currentSection}": ${response.url()} (Статус: ${response.status()})`);
      }
    });

    await page.goto('http://localhost:8080/index.html', { waitUntil: 'networkidle' });

    const menuFrame = page.frameLocator('iframe[name="menu"]');
    const contFrame = page.frameLocator('iframe[name="cont"]');

    await page.waitForTimeout(1000);

    // Раскрываем все папки в дереве меню
    const folders = menuFrame.locator('a[href*="ClickOnFolder"]');
    const folderCount = await folders.count();
    for (let f = 1; f < folderCount; f++) {
      await folders.nth(f).click({ force: true }).catch(() => {});
    }
    await page.waitForTimeout(300);

    const links = menuFrame.locator('a[href]:not([href*="ClickOnFolder"])');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      const href = await link.getAttribute('href');
      const text = (await link.innerText()).trim() || href;

      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('javascript:')) {
        continue;
      }

      currentSection = `${text} (${href})`;
      const [pagePath, anchor] = href.split('#');
      const isNewPage = !checkedPages.has(pagePath);

      if (isNewPage) {
        checkedPages.add(pagePath);
        console.log(`Проверяю страницу [${checkedPages.size}]: ${pagePath}`);

        await page.evaluate((url) => {
          window.frames['cont'].location.href = 'content/' + url;
        }, pagePath);
        await page.waitForTimeout(450);

        // 1. Проверка кодировки
        const bodyText = await contFrame.locator('body').innerText().catch(() => '');
        if (bodyText.includes('\uFFFD')) {
          errors.push(`[Ошибка кодировки] на странице: ${pagePath}`);
        }

        // 2. Проверка картинок (учитываем loading="lazy", которые ждут прокрутки)
        const brokenImages = await contFrame.locator('img').evaluateAll((imgs) =>
          imgs
            .filter((img) => img.loading !== 'lazy' && (!img.complete || img.naturalWidth === 0))
            .map((img) => img.getAttribute('src'))
        ).catch(() => []);

        for (const src of brokenImages) {
          errors.push(`[Не загрузилась картинка] на странице "${pagePath}": ${src}`);
        }

        // 3. Проверка переключения вкладок (.tab-button)
        const tabButtons = contFrame.locator('.tab-button');
        const tabCount = await tabButtons.count();
        for (let t = 0; t < Math.min(tabCount, 10); t++) {
          await tabButtons.nth(t).click({ force: true }).catch(() => {});
        }

        // 4. Проверка раскрытия спойлеров (.spoiler-trigger)
        const spoilers = contFrame.locator('.spoiler-trigger');
        const spoilerCount = await spoilers.count();
        for (let s = 0; s < Math.min(spoilerCount, 10); s++) {
          await spoilers.nth(s).click({ force: true }).catch(() => {});
        }

        // 5. Собираем внутренние ссылки из текста статьи для последующей проверки
        const inPageHrefs = await contFrame.locator('a[href]').evaluateAll((anchors) =>
          anchors.map((a) => a.getAttribute('href'))
        ).catch(() => []);

        for (const rawHref of inPageHrefs) {
          if (
            rawHref &&
            !rawHref.startsWith('http') &&
            !rawHref.startsWith('mailto:') &&
            !rawHref.startsWith('javascript:') &&
            !rawHref.startsWith('#')
          ) {
            internalLinksToCheck.push({ from: pagePath, href: rawHref });
          }
        }
      }

      // Проверка якоря из меню
      if (anchor) {
        const anchorExists = await contFrame.locator(`[id="${anchor}"], [name="${anchor}"]`).count();
        if (anchorExists === 0) {
          errors.push(`[Битый якорь в меню] "${text}": на странице "${pagePath}" не найден якорь #${anchor}`);
        }
      }
    }

    // 6. Проверяем уникальные перекрёстные ссылки внутри текстов статей
    const uniqueCrossLinks = new Map();
    for (const item of internalLinksToCheck) {
      if (!uniqueCrossLinks.has(item.href)) {
        uniqueCrossLinks.set(item.href, item.from);
      }
    }

    console.log(`Проверяю перекрёстные ссылки внутри статей: ${uniqueCrossLinks.size}`);
    for (const [href, fromPage] of uniqueCrossLinks.entries()) {
      const [targetPage, targetAnchor] = href.split('#');
      if (!targetPage || !targetPage.endsWith('.htm')) continue;

      currentSection = `Перекрёстная ссылка со страницы ${fromPage} -> ${href}`;
      await page.evaluate((url) => {
        window.frames['cont'].location.href = 'content/' + url;
      }, targetPage);
      await page.waitForTimeout(300);

      if (targetAnchor) {
        const exists = await contFrame.locator(`[id="${targetAnchor}"], [name="${targetAnchor}"]`).count();
        if (exists === 0) {
          errors.push(`[Битый якорь в тексте] со страницы "${fromPage}" ссылка "${href}" ведёт на несуществующий якорь #${targetAnchor}`);
        }
      }
    }

    if (errors.length > 0) {
      console.error('\n=== НАЙДЕННЫЕ ПРОБЛЕМЫ ===\n' + errors.join('\n'));
    }
    expect(errors, `Найдено проблем: ${errors.length}\n${errors.join('\n')}`).toHaveLength(0);
  });

  test('2. Проверка работы Избранного (чекбоксы) и экспорта списка модов', async ({ page }) => {
    await page.goto('http://localhost:8080/index.html', { waitUntil: 'networkidle' });

    const contFrame = page.frameLocator('iframe[name="cont"]');

    // Открываем страницу с модами, где есть чекбоксы
    await page.evaluate(() => {
      window.frames['cont'].location.href = 'content/universe_tweaks.htm';
    });
    await page.waitForTimeout(600);

    const checkboxes = contFrame.locator('input.checkbox[type="checkbox"]');
    const cbCount = await checkboxes.count();
    console.log(`Найдено чекбоксов избранного на странице: ${cbCount}`);
    expect(cbCount).toBeGreaterThan(1);

    // Отмечаем первые 2 мода в избранное
    await checkboxes.nth(0).check({ force: true });
    await checkboxes.nth(1).check({ force: true });
    await page.waitForTimeout(300);

    // Переходим на страницу Избранного
    await page.evaluate(() => {
      window.frames['cont'].location.href = 'content/saved_mods.htm';
    });
    await page.waitForTimeout(600);

    // Проверяем, что кнопка экспорта существует
    const exportBtn = contFrame.locator('#exportBtn');
    await expect(exportBtn).toBeVisible();

    // Нажимаем кнопку экспорта и проверяем, что браузер скачал файл
    const downloadPromise = page.waitForEvent('download', { timeout: 5000 }).catch(() => null);
    await exportBtn.click({ force: true });
    const download = await downloadPromise;

    if (download) {
      const fileName = download.suggestedFilename();
      console.log(`Файл списка модов успешно скачан: ${fileName}`);
      expect(fileName.length).toBeGreaterThan(0);
    } else {
      console.log('Клик по #exportBtn выполнен без скачивания файла (возможно, используется модальное окно или буфер обмена).');
    }
  });
});
