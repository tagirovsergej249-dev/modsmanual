const { test, expect } = require('@playwright/test');

test('Полная проверка всех страниц, картинок и скриптов справки', async ({ page }) => {
  const errors = [];
  let currentSection = 'Главная страница (index.html)';

  // 1. Слушаем ошибки JavaScript в консоли браузера
  page.on('pageerror', (err) => {
    errors.push(`[JS Ошибка] в разделе "${currentSection}": ${err.message}`);
  });

  // 2. Слушаем все сетевые запросы и ловим битые картинки/файлы (статус 400 и выше)
  page.on('response', (response) => {
    if (response.status() >= 400) {
      errors.push(`[404 / Битый файл] в разделе "${currentSection}": ${response.url()} (Статус: ${response.status()})`);
    }
  });

  // Открываем сайт
  await page.goto('http://127.0.0.1:8080', { waitUntil: 'networkidle' });

  // Получаем доступ к левому фрейму с меню и правому фрейму с контентом
  const menuFrame = page.frameLocator('iframe[name="menu"]');
  const contFrame = page.frameLocator('iframe[name="cont"]');

  // Ждем загрузки меню и собираем все ссылки внутри него
  await page.waitForTimeout(1000);
  const links = menuFrame.locator('a[href]');
  const count = await links.count();

  console.log(`Найдено ссылок в меню: ${count}`);
  expect(count).toBeGreaterThan(0);

  // Проходим по каждой ссылке в меню
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const href = await link.getAttribute('href');
    const text = (await link.innerText()).trim() || href;

    // Пропускаем пустые якоря и внешние ссылки (если они ведут в интернет)
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('javascript:')) {
      continue;
    }

    currentSection = `${text} (${href})`;
    console.log(`Проверяю [${i + 1}/${count}]: ${currentSection}`);

    // Кликаем по пункту меню (force: true позволяет кликать даже по скрытым в спойлерах пунктам)
    await link.click({ force: true });

    // Ждем загрузки контента и картинок во фрейме
    await page.waitForTimeout(400);

    // Проверяем, не сломалась ли кодировка (нет ли символов замены UTF-8)
    const bodyText = await contFrame.locator('body').innerText().catch(() => '');
    if (bodyText.includes('')) {
      errors.push(`[Ошибка кодировки / Кракозябры] на странице: ${currentSection}`);
    }

    // Проверяем, все ли теги <img> на странице реально загрузились
    const brokenImages = await contFrame.locator('img').evaluateAll((imgs) =>
      imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'))
    ).catch(() => []);

    for (const src of brokenImages) {
      errors.push(`[Не загрузилась картинка] на странице "${currentSection}": ${src}`);
    }
  }

  // Если накопились ошибки — выводим их списком и проваливаем тест, чтобы GitHub прислал уведомление
  if (errors.length > 0) {
    console.error('\n=== НАЙДЕННЫЕ ПРОБЛЕМЫ ===\n' + errors.join('\n'));
  }
  expect(errors, `Найдено проблем: ${errors.length}\n${errors.join('\n')}`).toHaveLength(0);
});
