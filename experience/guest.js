(() => {
  const menuSection = document.getElementById('menu');
  const modeSwitch = document.getElementById('menu-modes');
  const list = document.getElementById('items');
  const heading = document.getElementById('menu-title');
  heading.parentElement.append(modeSwitch);
  const dishByName = new Map(dishes.flatMap(dish => dish.name.map(name => [name, dish])));

  function decorateList() {
    for (const button of list.querySelectorAll('.drink')) {
      const title = button.querySelector('.drink-name');
      const dish = dishByName.get(title.textContent);
      if (!dish || mode !== 'kitchen') continue;
      if (mode !== 'kitchen') continue;
      const ingredients = academyContent[dish.id]?.ingredients?.[language];
      if (ingredients && !button.querySelector('.dish-preview')) {
        const words = ingredients.split(', ').slice(0, 3).join(' · ');
        title.after(element('span', 'dish-preview', words));
      }
      const pairings = kitchenPairings[dish.id];
      if (pairings?.length && !button.querySelector('.pair-preview')) {
        title.after(element('span', 'pair-preview', translate(
          'Подходит напитков: ' + pairings.length,
          pairings.length + ' drink pairings',
        )));
      }
    }
    const empty = list.querySelector('.empty');
    if (!empty || list.querySelector('.reset-search')) return;
    const reset = element('button', 'reset-search', translate('Показать весь раздел', 'Show all items'));
    reset.type = 'button';
    reset.onclick = () => {
      search.value = '';
      selectCategory('all');
      search.focus();
    };
    empty.after(reset);
  }
  new MutationObserver(decorateList).observe(list, {childList: true});
  decorateList();
  if (new URLSearchParams(location.search).get('qr') === '1') {
    document.body.classList.add('table-menu');
    menuSection.scrollIntoView();
  }
})();
