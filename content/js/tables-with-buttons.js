function showTab(tabId, event, groupId) { //РЎРєСЂРёРїС‚ С‚Р°Р±Р»РёС† РЅР° РїРµСЂРµРєР»СЋС‡Р°РµРјС‹С… РєРЅРѕРїРєР°С…
    // РџСЂРѕРІРµСЂСЏРµРј, РµСЃР»Рё СЌС‚Рѕ РІРєР»Р°РґРєР° EvoBalanceMM (С‡С‚РѕР±С‹ РѕС‚РєСЂС‹Р»РѕСЃСЊ РѕРєРЅРѕ РІ РЅРѕРІРѕР№ РІРєР»Р°РґРєРµ)
    if (tabId === 'EvoBalanceMM') {
        window.open('mmtables.htm#evobalance', '_blank');
        return; // Р’С‹С…РѕРґРёРј РёР· С„СѓРЅРєС†РёРё, С‡С‚РѕР±С‹ РЅРµ РїСЂРѕРґРѕР»Р¶Р°С‚СЊ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РІРєР»Р°РґРѕРє
    }
	
	if (tabId === 'CatUpgradeMM') {
        window.open('mmtables.htm#catupgrade', '_blank');
        return; // Р’С‹С…РѕРґРёРј РёР· С„СѓРЅРєС†РёРё, С‡С‚РѕР±С‹ РЅРµ РїСЂРѕРґРѕР»Р¶Р°С‚СЊ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РІРєР»Р°РґРѕРє
    }
	
	if (tabId === 'CatReturnMM') {
        window.open('mmtables.htm#catreturn', '_blank');
        return; // Р’С‹С…РѕРґРёРј РёР· С„СѓРЅРєС†РёРё, С‡С‚РѕР±С‹ РЅРµ РїСЂРѕРґРѕР»Р¶Р°С‚СЊ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РІРєР»Р°РґРѕРє
    }
	
	if (tabId === 'FairanBalanceMM') {
        window.open('mmtables.htm#fairanbalance', '_blank');
        return; // Р’С‹С…РѕРґРёРј РёР· С„СѓРЅРєС†РёРё, С‡С‚РѕР±С‹ РЅРµ РїСЂРѕРґРѕР»Р¶Р°С‚СЊ РїРµСЂРµРєР»СЋС‡РµРЅРёРµ РІРєР»Р°РґРѕРє
    }

    // РЎРєСЂС‹РІР°РµРј РІСЃРµ РІРєР»Р°РґРєРё РІ СѓРєР°Р·Р°РЅРЅРѕР№ РіСЂСѓРїРїРµ
    const tabs = document.querySelectorAll(`#${groupId} .tab`);
    tabs.forEach(tab => {
        tab.style.display = 'none';
    });

    // РЈР±РёСЂР°РµРј Р°РєС‚РёРІРЅС‹Р№ РєР»Р°СЃСЃ Сѓ РІСЃРµС… РєРЅРѕРїРѕРє РІ СѓРєР°Р·Р°РЅРЅРѕР№ РіСЂСѓРїРїРµ
    const buttons = document.querySelectorAll(`#${groupId} .tab-button`);
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // РџРѕРєР°Р·С‹РІР°РµРј РІС‹Р±СЂР°РЅРЅСѓСЋ РІРєР»Р°РґРєСѓ Рё РґРѕР±Р°РІР»СЏРµРј Р°РєС‚РёРІРЅС‹Р№ РєР»Р°СЃСЃ
    document.getElementById(tabId).style.display = 'block';
    event.target.classList.add('active');
}
