(() => {
  const catalogue = new Map([...dishes, ...drinks].map(item => [item.id, item]));
  const key = 'luna-guest-selection-v1';
  let saved = new Set();
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(ids)) saved = new Set(ids.filter(id => catalogue.has(id)));
  } catch {}
  const launch = element('button', 'selection-launch');
  document.querySelector('.menu-title').append(launch);
  const toggle = element('button', 'selection-toggle');
  byId('drink-prices').after(toggle);
  const sheet = element('dialog', 'selection-sheet');
  sheet.setAttribute('aria-labelledby', 'selection-heading');
  document.body.append(sheet);
  function update() {
    launch.textContent = translate('Мой выбор', 'My selection') + (saved.size ? ' · ' + saved.size : '');
    const selected = saved.has(detail.dataset.itemId);
    toggle.textContent = selected ? translate('✓ В моём выборе', '✓ Saved') : translate('Сохранить в мой выбор', 'Save to my selection');
    toggle.setAttribute('aria-pressed', String(selected));
  }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify([...saved])); } catch {}
    update();
  }
  toggle.onclick = () => {
    const id = detail.dataset.itemId;
    if (!catalogue.has(id)) return;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    persist();
  };
  function renderSheet() {
    const close = element('button', 'selection-close', '×');
    close.setAttribute('aria-label', translate('Закрыть', 'Close'));
    close.onclick = () => sheet.close();
    const heading = element('h2', '', translate('Мой выбор', 'My selection'));
    heading.id = 'selection-heading';
    sheet.replaceChildren(close, heading);
    sheet.append(element('p', '', saved.size ? translate('Покажите список официанту, чтобы сделать заказ.', 'Show this list to your server to order.') : translate('Откройте блюдо или напиток и нажмите «Сохранить в мой выбор».', 'Open a dish or drink and tap “Save to my selection”.')));
    for (const id of saved) {
      const item = catalogue.get(id);
      const row = element('div', 'selection-row');
      const remove = element('button', '', translate('Убрать', 'Remove'));
      remove.setAttribute('aria-label', remove.textContent + ' · ' + item.name[language]);
      remove.onclick = () => {
        saved.delete(id);
        persist();
        renderSheet();
        sheet.querySelector('.selection-row button, .selection-close').focus();
      };
      row.append(element('strong', '', item.name[language]), prices(item), remove);
      sheet.append(row);
    }
  }
  launch.onclick = () => { renderSheet(); sheet.showModal(); };
  sheet.addEventListener('close', () => launch.focus());
  new MutationObserver(update).observe(detail, {attributes:true, attributeFilter:['data-item-id']});
  new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  update();
})();
