$(document).ready(function() {
	
    // Проверяем поддержку localStorage
    if (!window.localStorage) {
        console.error("localStorage не поддерживается в этом браузере либо включен приватный режим.");
        return;
    }
	
    // Создаём стили для уведомления при добавлении/удалении мода из списка
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            #notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background-color: black;
                background-image:
                    linear-gradient(0.5deg, rgba(1, 67, 125, 0.3), rgba(2, 12, 22, 0.5) 3px, rgba(0, 0, 0, 0.3) 30px),
                    linear-gradient(88deg, rgba(1, 67, 125, 1), rgba(15, 26, 36, 1) 3px, rgba(0, 0, 0, 0) 31px);
                color: white;
				font-style: italic;
                padding: 10px;
                border: 1px dashed #083159;
                border-radius: 5px;
                z-index: 1000;
                display: none;
            }
        `)
        .appendTo('head');

    // Загрузка состояния чекбоксов из localStorage
    $('input[type="checkbox"]').each(function() {
        const checkboxId = $(this).attr('id');
        const pageName = window.location.pathname.split('/').pop().replace('.html', '').replace('.htm', '');
        const storageKey = `${pageName}_${checkboxId}`;
        const savedState = localStorage.getItem(storageKey);

        if (savedState === 'true') {
            $(this).prop('checked', true);
        }
    });

    // Сохранение состояния чекбокса при изменении
    $('input[type="checkbox"]').change(function() {
        const checkboxId = $(this).attr('id');
        const pageName = window.location.pathname.split('/').pop().replace('.html', '').replace('.htm', '');
        const storageKey = `${pageName}_${checkboxId}`;
        localStorage.setItem(storageKey, $(this).is(':checked').toString());
    });

    // Прервать экспорт в файл если ни одного отмеченного мода не найдено
    $('#exportBtn').click(function() {
        const checkedBoxes = $('input[type="checkbox"]:checked');
        if (checkedBoxes.length === 0) {
            alert("\u041d\u0430 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e \u043c\u043e\u0434\u043e\u0432, \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043d\u044b\u0445 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb.\n\n\u0427\u0442\u043e\u0431\u044b \u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u043e\u0434 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb, \u043a\u043b\u0438\u043a\u043d\u0438\u0442\u0435 \u043b\u0435\u0432\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u043e\u0439 \u043c\u044b\u0448\u0438 \u043d\u0430 \u0447\u0435\u043a\u0431\u043e\u043a\u0441 (\u043a\u0432\u0430\u0434\u0440\u0430\u0442 \u0441\u043f\u0440\u0430\u0432\u0430 \u043e\u0442 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f \u043c\u043e\u0434\u0430).\n\n\u041e\u0442\u043c\u0435\u0442\u043a\u0438 \u043e \u043c\u043e\u0434\u0430\u0445 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043f\u043e\u0441\u043b\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u043a\u0440\u043e\u043c\u0435 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 \u043f\u0440\u043e\u0441\u043c\u043e\u0442\u0440\u0430 \u0432 \u0440\u0435\u0436\u0438\u043c\u0435 \u0438\u043d\u043a\u043e\u0433\u043d\u0438\u0442\u043e/\u043f\u0440\u0438\u0432\u0430\u0442\u043d\u044b\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a.\n\n\u0421\u043f\u0438\u0441\u043e\u043a \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e\u00bb \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043f\u0440\u0438 \u043e\u0447\u0438\u0441\u0442\u043a\u0435 \u043a\u044d\u0448\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."); //Unicode-escape: на этой странице не найдено модов, добавленных в «Избранное». Чтобы добавить мод в «Избранное», кликните левой кнопкой мыши на чекбокс (квадрат справа от названия мода). Отметки о модах сохраняются после перезапуска браузера, кроме сеансов просмотра в режиме инкогнито/приватных вкладок. Список «Избранного» сбрасывается при очистке кэша браузера.
			//Unicode-escape используется потому что js принято сохранять в UTF-8, а страницы мануала изначально были сохранены разработчиками игры в windows-1251, из за чего уведомления, написанные в js обычной кириллицей, отображаются кракозябрами из-за несовпадения кодировки файла и ожидаемой кодировки браузером. Обнаружилось это не сразу. Проще писать кириллицу в этом js в unicode-escape чем пересохранять все страницы мануала в UTF-8.
            return;
        }
		
		//Пишется в файл
        const savedMods = getAllSavedMods();
        let exportText = "\u0421\u043f\u0438\u0441\u043e\u043a \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043d\u044b\u0445 \u043c\u043e\u0434\u043e\u0432:\n\n"; //Список сохраненных модов:

        // Сортируем страницы по алфавиту
        const sortedPages = Object.keys(savedMods).sort((a, b) => a.localeCompare(b, 'ru'));

        for (const pageName of sortedPages) {
            if (savedMods[pageName].length > 0) {  // Только если на странице есть отмеченные моды
                exportText += `=== \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430: ${pageName}.htm === \n`; //Страница:
                const mods = savedMods[pageName];
                for (const mod of mods) {
                    exportText += `\u2022 ${mod}\n`; //cимвол bullet (пишется в txt слева от названия мода)
                }
                exportText += "\n";
            }
        }

        // Создание и скачивание файла
        const blob = new Blob([exportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'saved_mods.txt';
        a.click();
        URL.revokeObjectURL(url);
		
        // Уведомление об успехе
        alert('\u0421\u043f\u0438\u0441\u043e\u043a \u043c\u043e\u0434\u043e\u0432, \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043d\u044b\u0445 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb, \u0443\u0441\u043f\u0435\u0448\u043d\u043e \u044d\u043a\u0441\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u043d \u0432 saved_mods.txt \u0432 \u043f\u0430\u043f\u043a\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043e\u043a \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430!'); //Список модов, добавленных в «Избранное», успешно экспортирован в saved_mods.txt в папке загрузок браузера!
    });

    // Показ уведомления при нажатии чекбокса
    $('input[type="checkbox"]').change(function() {
        const modName = $(this).attr('id').replace('checkbox_', '');
        const action = $(this).is(':checked')
            ? '\u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb' //Добавлен в «Избранное»
			: '\u0443\u0434\u0430\u043b\u0435\u043d \u0438\u0437 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e\u00bb'; //Удалён из «Избранного»

        // Создаём уведомление, если его ещё нет
        let $notification = $('#notification');
        if ($notification.length === 0) {
            $notification = $('<div id="notification"></div>');
            $('body').append($notification);
        }

        $notification.text(`\u041c\u043e\u0434 "${modName}" ${action}.`).fadeIn().delay(2000).fadeOut(); //таймер уведомления
    });
});

// Функция для получения всех сохранённых модов (с сортировкой)
function getAllSavedMods() {
    const savedMods = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.includes('_checkbox_')) {
            const parts = key.split('_');
            if (parts.length >= 2) {
                const page = parts[0];
                const checkboxId = parts.slice(1).join('_');			
				const modName = checkboxId.replace(/checkbox_/, '');
                if (localStorage.getItem(key) === 'true') { //Только если чекбокс отмечен флагом true (отжатые чекбоксы получают флаг false)
                    if (!savedMods[page]) {
                        savedMods[page] = [];
                    }
                    savedMods[page].push(modName);
                }
            }
        }
    }
    // Сортировка модов в алфавитном порядке для каждой страницы
    for (const page in savedMods) {
        savedMods[page].sort((a, b) => a.localeCompare(b, 'ru'));
    }
    return savedMods;
}
