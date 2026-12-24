$(document).ready(function() {
	
    // РџСЂРѕРІРµСЂСЏРµРј РїРѕРґРґРµСЂР¶РєСѓ localStorage
    if (!window.localStorage) {
        console.error("localStorage РЅРµ РїРѕРґРґРµСЂР¶РёРІР°РµС‚СЃСЏ РІ СЌС‚РѕРј Р±СЂР°СѓР·РµСЂРµ Р»РёР±Рѕ РІРєР»СЋС‡РµРЅ РїСЂРёРІР°С‚РЅС‹Р№ СЂРµР¶РёРј.");
        return;
    }
	
    // РЎРѕР·РґР°С‘Рј СЃС‚РёР»Рё РґР»СЏ СѓРІРµРґРѕРјР»РµРЅРёСЏ РїСЂРё РґРѕР±Р°РІР»РµРЅРёРё/СѓРґР°Р»РµРЅРёРё РјРѕРґР° РёР· СЃРїРёСЃРєР°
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

    // Р—Р°РіСЂСѓР·РєР° СЃРѕСЃС‚РѕСЏРЅРёСЏ С‡РµРєР±РѕРєСЃРѕРІ РёР· localStorage
    $('input[type="checkbox"]').each(function() {
        const checkboxId = $(this).attr('id');
        const pageName = window.location.pathname.split('/').pop().replace('.html', '').replace('.htm', '');
        const storageKey = `${pageName}_${checkboxId}`;
        const savedState = localStorage.getItem(storageKey);

        if (savedState === 'true') {
            $(this).prop('checked', true);
        }
    });

    // РЎРѕС…СЂР°РЅРµРЅРёРµ СЃРѕСЃС‚РѕСЏРЅРёСЏ С‡РµРєР±РѕРєСЃР° РїСЂРё РёР·РјРµРЅРµРЅРёРё
    $('input[type="checkbox"]').change(function() {
        const checkboxId = $(this).attr('id');
        const pageName = window.location.pathname.split('/').pop().replace('.html', '').replace('.htm', '');
        const storageKey = `${pageName}_${checkboxId}`;
        localStorage.setItem(storageKey, $(this).is(':checked').toString());
    });

    // РџСЂРµСЂРІР°С‚СЊ СЌРєСЃРїРѕСЂС‚ РІ С„Р°Р№Р» РµСЃР»Рё РЅРё РѕРґРЅРѕРіРѕ РѕС‚РјРµС‡РµРЅРЅРѕРіРѕ РјРѕРґР° РЅРµ РЅР°Р№РґРµРЅРѕ
    $('#exportBtn').click(function() {
        const checkedBoxes = $('input[type="checkbox"]:checked');
        if (checkedBoxes.length === 0) {
            alert("\u041d\u0430 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e \u043c\u043e\u0434\u043e\u0432, \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043d\u044b\u0445 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb.\n\n\u0427\u0442\u043e\u0431\u044b \u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043c\u043e\u0434 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb, \u043a\u043b\u0438\u043a\u043d\u0438\u0442\u0435 \u043b\u0435\u0432\u043e\u0439 \u043a\u043d\u043e\u043f\u043a\u043e\u0439 \u043c\u044b\u0448\u0438 \u043d\u0430 \u0447\u0435\u043a\u0431\u043e\u043a\u0441 (\u043a\u0432\u0430\u0434\u0440\u0430\u0442 \u0441\u043f\u0440\u0430\u0432\u0430 \u043e\u0442 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f \u043c\u043e\u0434\u0430).\n\n\u041e\u0442\u043c\u0435\u0442\u043a\u0438 \u043e \u043c\u043e\u0434\u0430\u0445 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043f\u043e\u0441\u043b\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u043a\u0440\u043e\u043c\u0435 \u0441\u0435\u0430\u043d\u0441\u043e\u0432 \u043f\u0440\u043e\u0441\u043c\u043e\u0442\u0440\u0430 \u0432 \u0440\u0435\u0436\u0438\u043c\u0435 \u0438\u043d\u043a\u043e\u0433\u043d\u0438\u0442\u043e/\u043f\u0440\u0438\u0432\u0430\u0442\u043d\u044b\u0445 \u0432\u043a\u043b\u0430\u0434\u043e\u043a.\n\n\u0421\u043f\u0438\u0441\u043e\u043a \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e\u00bb \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043f\u0440\u0438 \u043e\u0447\u0438\u0441\u0442\u043a\u0435 \u043a\u044d\u0448\u0430 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."); //Unicode-escape: РЅР° СЌС‚РѕР№ СЃС‚СЂР°РЅРёС†Рµ РЅРµ РЅР°Р№РґРµРЅРѕ РјРѕРґРѕРІ, РґРѕР±Р°РІР»РµРЅРЅС‹С… РІ В«РР·Р±СЂР°РЅРЅРѕРµВ». Р§С‚РѕР±С‹ РґРѕР±Р°РІРёС‚СЊ РјРѕРґ РІ В«РР·Р±СЂР°РЅРЅРѕРµВ», РєР»РёРєРЅРёС‚Рµ Р»РµРІРѕР№ РєРЅРѕРїРєРѕР№ РјС‹С€Рё РЅР° С‡РµРєР±РѕРєСЃ (РєРІР°РґСЂР°С‚ СЃРїСЂР°РІР° РѕС‚ РЅР°Р·РІР°РЅРёСЏ РјРѕРґР°). РћС‚РјРµС‚РєРё Рѕ РјРѕРґР°С… СЃРѕС…СЂР°РЅСЏСЋС‚СЃСЏ РїРѕСЃР»Рµ РїРµСЂРµР·Р°РїСѓСЃРєР° Р±СЂР°СѓР·РµСЂР°, РєСЂРѕРјРµ СЃРµР°РЅСЃРѕРІ РїСЂРѕСЃРјРѕС‚СЂР° РІ СЂРµР¶РёРјРµ РёРЅРєРѕРіРЅРёС‚Рѕ/РїСЂРёРІР°С‚РЅС‹С… РІРєР»Р°РґРѕРє. РЎРїРёСЃРѕРє В«РР·Р±СЂР°РЅРЅРѕРіРѕВ» СЃР±СЂР°СЃС‹РІР°РµС‚СЃСЏ РїСЂРё РѕС‡РёСЃС‚РєРµ РєСЌС€Р° Р±СЂР°СѓР·РµСЂР°.
			//Unicode-escape РёСЃРїРѕР»СЊР·СѓРµС‚СЃСЏ РїРѕС‚РѕРјСѓ С‡С‚Рѕ js РїСЂРёРЅСЏС‚Рѕ СЃРѕС…СЂР°РЅСЏС‚СЊ РІ UTF-8, Р° СЃС‚СЂР°РЅРёС†С‹ РјР°РЅСѓР°Р»Р° РёР·РЅР°С‡Р°Р»СЊРЅРѕ Р±С‹Р»Рё СЃРѕС…СЂР°РЅРµРЅС‹ СЂР°Р·СЂР°Р±РѕС‚С‡РёРєР°РјРё РёРіСЂС‹ РІ windows-1251, РёР· Р·Р° С‡РµРіРѕ СѓРІРµРґРѕРјР»РµРЅРёСЏ, РЅР°РїРёСЃР°РЅРЅС‹Рµ РІ js РѕР±С‹С‡РЅРѕР№ РєРёСЂРёР»Р»РёС†РµР№, РѕС‚РѕР±СЂР°Р¶Р°СЋС‚СЃСЏ РєСЂР°РєРѕР·СЏР±СЂР°РјРё РёР·-Р·Р° РЅРµСЃРѕРІРїР°РґРµРЅРёСЏ РєРѕРґРёСЂРѕРІРєРё С„Р°Р№Р»Р° Рё РѕР¶РёРґР°РµРјРѕР№ РєРѕРґРёСЂРѕРІРєРё Р±СЂР°СѓР·РµСЂРѕРј. РћР±РЅР°СЂСѓР¶РёР»РѕСЃСЊ СЌС‚Рѕ РЅРµ СЃСЂР°Р·Сѓ. РџСЂРѕС‰Рµ РїРёСЃР°С‚СЊ РєРёСЂРёР»Р»РёС†Сѓ РІ СЌС‚РѕРј js РІ unicode-escape С‡РµРј РїРµСЂРµСЃРѕС…СЂР°РЅСЏС‚СЊ РІСЃРµ СЃС‚СЂР°РЅРёС†С‹ РјР°РЅСѓР°Р»Р° РІ UTF-8.
            return;
        }
		
		//РџРёС€РµС‚СЃСЏ РІ С„Р°Р№Р»
        const savedMods = getAllSavedMods();
        let exportText = "\u0421\u043f\u0438\u0441\u043e\u043a \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043d\u044b\u0445 \u043c\u043e\u0434\u043e\u0432:\n\n"; //РЎРїРёСЃРѕРє СЃРѕС…СЂР°РЅРµРЅРЅС‹С… РјРѕРґРѕРІ:

        // РЎРѕСЂС‚РёСЂСѓРµРј СЃС‚СЂР°РЅРёС†С‹ РїРѕ Р°Р»С„Р°РІРёС‚Сѓ
        const sortedPages = Object.keys(savedMods).sort((a, b) => a.localeCompare(b, 'ru'));

        for (const pageName of sortedPages) {
            if (savedMods[pageName].length > 0) {  // РўРѕР»СЊРєРѕ РµСЃР»Рё РЅР° СЃС‚СЂР°РЅРёС†Рµ РµСЃС‚СЊ РѕС‚РјРµС‡РµРЅРЅС‹Рµ РјРѕРґС‹
                exportText += `=== \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430: ${pageName}.htm === \n`; //РЎС‚СЂР°РЅРёС†Р°:
                const mods = savedMods[pageName];
                for (const mod of mods) {
                    exportText += `\u2022 ${mod}\n`; //cРёРјРІРѕР» bullet (РїРёС€РµС‚СЃСЏ РІ txt СЃР»РµРІР° РѕС‚ РЅР°Р·РІР°РЅРёСЏ РјРѕРґР°)
                }
                exportText += "\n";
            }
        }

        // РЎРѕР·РґР°РЅРёРµ Рё СЃРєР°С‡РёРІР°РЅРёРµ С„Р°Р№Р»Р°
        const blob = new Blob([exportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'saved_mods.txt';
        a.click();
        URL.revokeObjectURL(url);
		
        // РЈРІРµРґРѕРјР»РµРЅРёРµ РѕР± СѓСЃРїРµС…Рµ
        alert('\u0421\u043f\u0438\u0441\u043e\u043a \u043c\u043e\u0434\u043e\u0432, \u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043d\u044b\u0445 \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb, \u0443\u0441\u043f\u0435\u0448\u043d\u043e \u044d\u043a\u0441\u043f\u043e\u0440\u0442\u0438\u0440\u043e\u0432\u0430\u043d \u0432 saved_mods.txt \u0432 \u043f\u0430\u043f\u043a\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043e\u043a \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430!'); //РЎРїРёСЃРѕРє РјРѕРґРѕРІ, РґРѕР±Р°РІР»РµРЅРЅС‹С… РІ В«РР·Р±СЂР°РЅРЅРѕРµВ», СѓСЃРїРµС€РЅРѕ СЌРєСЃРїРѕСЂС‚РёСЂРѕРІР°РЅ РІ saved_mods.txt РІ РїР°РїРєРµ Р·Р°РіСЂСѓР·РѕРє Р±СЂР°СѓР·РµСЂР°!
    });

    // РџРѕРєР°Р· СѓРІРµРґРѕРјР»РµРЅРёСЏ РїСЂРё РЅР°Р¶Р°С‚РёРё С‡РµРєР±РѕРєСЃР°
    $('input[type="checkbox"]').change(function() {
        const modName = $(this).attr('id').replace('checkbox_', '');
        const action = $(this).is(':checked')
            ? '\u0434\u043e\u0431\u0430\u0432\u043b\u0435\u043d \u0432 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435\u00bb' //Р”РѕР±Р°РІР»РµРЅ РІ В«РР·Р±СЂР°РЅРЅРѕРµВ»
			: '\u0443\u0434\u0430\u043b\u0435\u043d \u0438\u0437 \u00ab\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0433\u043e\u00bb'; //РЈРґР°Р»С‘РЅ РёР· В«РР·Р±СЂР°РЅРЅРѕРіРѕВ»

        // РЎРѕР·РґР°С‘Рј СѓРІРµРґРѕРјР»РµРЅРёРµ, РµСЃР»Рё РµРіРѕ РµС‰С‘ РЅРµС‚
        let $notification = $('#notification');
        if ($notification.length === 0) {
            $notification = $('<div id="notification"></div>');
            $('body').append($notification);
        }

        $notification.text(`\u041c\u043e\u0434 "${modName}" ${action}.`).fadeIn().delay(2000).fadeOut(); //С‚Р°Р№РјРµСЂ СѓРІРµРґРѕРјР»РµРЅРёСЏ
    });
});

// Р¤СѓРЅРєС†РёСЏ РґР»СЏ РїРѕР»СѓС‡РµРЅРёСЏ РІСЃРµС… СЃРѕС…СЂР°РЅС‘РЅРЅС‹С… РјРѕРґРѕРІ (СЃ СЃРѕСЂС‚РёСЂРѕРІРєРѕР№)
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
                if (localStorage.getItem(key) === 'true') { //РўРѕР»СЊРєРѕ РµСЃР»Рё С‡РµРєР±РѕРєСЃ РѕС‚РјРµС‡РµРЅ С„Р»Р°РіРѕРј true (РѕС‚Р¶Р°С‚С‹Рµ С‡РµРєР±РѕРєСЃС‹ РїРѕР»СѓС‡Р°СЋС‚ С„Р»Р°Рі false)
                    if (!savedMods[page]) {
                        savedMods[page] = [];
                    }
                    savedMods[page].push(modName);
                }
            }
        }
    }
    // РЎРѕСЂС‚РёСЂРѕРІРєР° РјРѕРґРѕРІ РІ Р°Р»С„Р°РІРёС‚РЅРѕРј РїРѕСЂСЏРґРєРµ РґР»СЏ РєР°Р¶РґРѕР№ СЃС‚СЂР°РЅРёС†С‹
    for (const page in savedMods) {
        savedMods[page].sort((a, b) => a.localeCompare(b, 'ru'));
    }
    return savedMods;
}
