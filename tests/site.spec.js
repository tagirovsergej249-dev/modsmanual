const { test, expect } = require('@playwright/test');

test('Полная проверка всех страниц, картинок, якорей и скриптов справки', async ({ page }) => {
  // Даем тесту 5 минут на обход всех 446 пунктов меню
  test.setTimeout(300000);

  const errors = [];
  const checkedPages = new Set();
  let currentSection = 'Главная страница (index.html)';

  // 1. Слушаем ошибки JavaScript
  page.on('pageerror', (err) => {
    errors.push(`[JS Ошибка] в разделе "${currentSection}": ${err.message}`);
  });

  // 2. Слушаем сетевые запросы (ловим 404 и ошибки загрузки)
  page.on('response', (response) => {
    if (response.status() >= 400) {
      errors.push(`[404 / Битый файл] в разделе "${currentSection}": ${response.url()} (Статус: ${response.status()})`);
    }
  });

  // Открываем сайт
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle' });


  const menuFrame = page.frameLocator('iframe[name="menu"]');
  const contFrame = page.frameLocator('iframe[name="cont"]');

  await page.waitForTimeout(1000);
  const links = menuFrame.locator('a[href]');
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

    // Кликаем по пункту меню
    await link.click({ force: true });

    if (isNewPage) {
      checkedPages.add(pagePath);
      console.log(`Проверяю новую страницу [${i + 1}/${count}]: ${currentSection}`);
      // Ждем прогрузки картинок на новой странице
      await page.waitForTimeout(350);

      // Проверка кодировки (кракозябр)
      const bodyText = await contFrame.locator('body').innerText().catch(() => '');
      if (bodyText.includes('')) {
        errors.push(`[Ошибка кодировки / Кракозябры] на странице: ${pagePath}`);
      }

      // Проверка всех картинок <img>
      const brokenImages = await contFrame.locator('img').evaluateAll((imgs) =>
        imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'))
      ).catch(() => []);

      for (const src of brokenImages) {
        errors.push(`[Не загрузилась картинка] на странице "${pagePath}": ${src}`);
      }
    } else {
      // Если страница уже проверена, быстро проверяем только существование якоря #...
      await page.waitForTimeout(30);
      if (anchor) {
        const anchorExists = await contFrame.locator(`[id="${anchor}"], [name="${anchor}"]`).count();
        if (anchorExists === 0) {
          errors.push(`[Битый якорь] в меню "${text}": на странице "${pagePath}" не найден якорь #${anchor}`);
        }
      }
    }
  }

  console.log(`Проверено уникальных HTML-страниц: ${checkedPages.size}`);

  if (errors.length > 0) {
    console.error('\n=== НАЙДЕННЫЕ ПРОБЛЕМЫ ===\n' + errors.join('\n'));
  }
  expect(errors, `Найдено проблем: ${errors.length}\n${errors.join('\n')}`).toHaveLength(0);
});
