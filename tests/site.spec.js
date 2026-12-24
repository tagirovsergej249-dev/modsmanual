const { test, expect } = require('@playwright/test');

test('Полная проверка всех страниц, картинок, якорей и скриптов справки', async ({ page }) => {
  test.setTimeout(300000);

  const errors = [];
  const checkedPages = new Set();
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

  // Раскрываем все папки в дереве меню (нажимаем на все иконки с плюсиками)
  const folders = menuFrame.locator('a[href*="ClickOnFolder"]');
  const folderCount = await folders.count();
  for (let f = 1; f < folderCount; f++) {
    await folders.nth(f).click({ force: true }).catch(() => {});
  }
  await page.waitForTimeout(300);

  const links = menuFrame.locator('a[href]:not([href*="ClickOnFolder"])');
  const count = await links.count();

  console.log(`Найдено ссылок в меню: ${count}`);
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
      console.log(`Проверяю новую страницу [${i + 1}/${count}]: ${currentSection}`);
      // Открываем страницу в правом фрейме напрямую, чтобы избежать двойного срабатывания onclick
      await page.evaluate((url) => {
        window.frames['cont'].location.href = 'content/' + url;
      }, pagePath);
      await page.waitForTimeout(450);

      const bodyText = await contFrame.locator('body').innerText().catch(() => '');
      if (bodyText.includes('\uFFFD')) {
        errors.push(`[Ошибка кодировки / Кракозябры] на странице: ${pagePath}`);
      }

      const brokenImages = await contFrame.locator('img').evaluateAll((imgs) =>
        imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'))
      ).catch(() => []);

      for (const src of brokenImages) {
        errors.push(`[Не загрузилась картинка] на странице "${pagePath}": ${src}`);
      }
    }

    if (anchor) {
      const anchorExists = await contFrame.locator(`[id="${anchor}"], [name="${anchor}"]`).count();
      if (anchorExists === 0) {
        errors.push(`[Битый якорь] в меню "${text}": на странице "${pagePath}" не найден якорь #${anchor}`);
      }
    }
  }

  console.log(`Проверено уникальных HTML-страниц: ${checkedPages.size}`);

  if (errors.length > 0) {
    console.error('\n=== НАЙДЕННЫЕ ПРОБЛЕМЫ ===\n' + errors.join('\n'));
  }
  expect(errors, `Найдено проблем: ${errors.length}\n${errors.join('\n')}`).toHaveLength(0);
});
