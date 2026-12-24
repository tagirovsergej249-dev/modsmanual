function showTab(tabId, event, groupId) { //Скрипт таблиц на переключаемых кнопках
    // Проверяем, если это вкладка EvoBalanceMM (чтобы открылось окно в новой вкладке)
    if (tabId === 'EvoBalanceMM') {
        window.open('mmtables.htm#evobalance', '_blank');
        return; // Выходим из функции, чтобы не продолжать переключение вкладок
    }
	
	if (tabId === 'CatUpgradeMM') {
        window.open('mmtables.htm#catupgrade', '_blank');
        return; // Выходим из функции, чтобы не продолжать переключение вкладок
    }
	
	if (tabId === 'CatReturnMM') {
        window.open('mmtables.htm#catreturn', '_blank');
        return; // Выходим из функции, чтобы не продолжать переключение вкладок
    }
	
	if (tabId === 'FairanBalanceMM') {
        window.open('mmtables.htm#fairanbalance', '_blank');
        return; // Выходим из функции, чтобы не продолжать переключение вкладок
    }

    // Скрываем все вкладки в указанной группе
    const tabs = document.querySelectorAll(`#${groupId} .tab`);
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });

    // Убираем активный класс у всех кнопок в указанной группе
    const buttons = document.querySelectorAll(`#${groupId} .tab-button`);
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // Показываем выбранную вкладку и добавляем активный класс
    document.getElementById(tabId).style.display = 'block';
    event.target.classList.add('active');
}
