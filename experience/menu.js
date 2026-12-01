const groups = {
  all: ['Все', 'All'],
  wine: ['Вино', 'Wine', ['sparkling', 'white', 'red', 'rose', 'nonalcoholic', 'porto']],
  spirits: ['Крепкие', 'Spirits', ['cognac', 'singlemalt', 'whisky', 'vodka', 'gin', 'rum', 'tequila', 'shot', 'liqueur', 'vermouth']],
  beers: ['Пиво', 'Beer', ['draft', 'beer']],
};

const byId = id => document.getElementById(id);
const search = byId('search');
const category = byId('category');
const tabs = byId('tabs');
const items = byId('items');
const detail = byId('detail');
const featured = menu.find(drink => drink.id === 'menu-014');
let language = 0;
let selection = 'all';
let opener;
const translate = (ru, en) => language ? en : ru;
const normalize = text => text.toLowerCase().normalize('NFD')
  .replace(/ё/g, 'е').replace(/\p{M}/gu, '').replace(/[’']/g, '');

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function prices(drink) {
  const list = element('div', 'prices');
  const formatter = new Intl.NumberFormat(translate('ru-RU', 'en-GB'));
  for (const {ml, rub} of drink.servings) {
    const row = element('div', 'price');
    row.append(
      element('span', '', formatter.format(ml) + translate(' мл', ' ml')),
      element('strong', '', formatter.format(rub) + '\u00a0₽'),
    );
    list.append(row);
  }
  return list;
}

function openDrink(drink, button) {
  opener = button;
  byId('drink-category').textContent = categories[drink.category][language];
  byId('drink-name').textContent = drink.name[language];
  byId('drink-alt').textContent = drink.name[1 - language];
  byId('drink-alt').lang = translate('en', 'ru');
  byId('drink-description').textContent = drink.description[language];
  byId('drink-prices').replaceChildren(prices(drink));
  const story = byId('story');
  story.hidden = drink.id !== 'menu-014';
  story.open = false;
  detail.showModal();
}

function drinkRow(drink) {
  const item = element('li');
  const button = element('button', 'drink');
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  const text = element('span');
  text.append(element('span', 'drink-name', drink.name[language]));
  if (drink.description[language]) {
    text.append(element('span', 'drink-context', drink.description[language]));
  }
  const chevron = element('span', 'chevron');
  chevron.setAttribute('aria-hidden', 'true');
  button.append(text, prices(drink), chevron);
  button.onclick = () => openDrink(drink, button);
  item.append(button);
  return item;
}

function renderMenu() {
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const allowed = groups[selection]?.[2] ?? [selection];
  const found = menu.filter(drink => {
    if (selection !== 'all' && !allowed.includes(drink.category)) return false;
    const searchable = normalize([...drink.name, ...drink.description, ...categories[drink.category]].join(' '));
    return words.every(word => searchable.includes(word));
  });
  const output = document.createDocumentFragment();
  for (const [key, label] of Object.entries(categories)) {
    const drinks = found.filter(drink => drink.category === key);
    if (!drinks.length) continue;
    const section = element('section', 'menu-section');
    const heading = element('h3', '', label[language]);
    const list = element('ul', 'menu-list');
    for (const drink of drinks) list.append(drinkRow(drink));
    section.append(heading, list);
    output.append(section);
  }
  if (!found.length) {
    output.append(element('p', 'empty', translate(
      'Ничего не найдено. Проверьте название или выберите другой раздел.',
      'No matches. Check the drink name or select another category.',
    )));
  }
  items.replaceChildren(output);
  byId('results').textContent = translate('Найдено позиций: ', 'Items found: ') + found.length;
}

function selectCategory(value) {
  selection = value;
  category.value = categories[value] ? value : 'all';
  for (const button of tabs.children) {
    button.setAttribute('aria-pressed', String(button.value === value));
  }
  renderMenu();
}

function renderLanguage() {
  document.documentElement.lang = translate('ru', 'en');
  document.title = translate('Барная карта · LUNA Lounge & Bar', 'Bar menu · LUNA Lounge & Bar');
  for (const node of document.querySelectorAll('[data-ru]')) {
    node.textContent = node.dataset[document.documentElement.lang];
  }
  const toggle = byId('language');
  toggle.textContent = translate('EN', 'RU');
  toggle.lang = translate('en', 'ru');
  toggle.setAttribute('aria-label', translate('Switch to English', 'Переключить на русский'));
  search.placeholder = translate('Поиск напитка', 'Find a drink');
  search.setAttribute('aria-label', search.placeholder);
  category.setAttribute('aria-label', translate('Категория напитков', 'Drink category'));
  tabs.setAttribute('aria-label', translate('Разделы меню', 'Menu sections'));
  byId('close').setAttribute('aria-label', translate('Закрыть', 'Close'));
  category.replaceChildren();
  tabs.replaceChildren();
  for (const [key, label] of Object.entries({all: groups.all, ...categories})) {
    category.add(new Option(key === 'all' ? translate('Все категории', 'All categories') : label[language], key));
  }
  for (const [key, label] of Object.entries(groups)) {
    const button = element('button', '', label[language]);
    button.type = 'button';
    button.value = key;
    button.onclick = () => selectCategory(key);
    tabs.append(button);
  }
  byId('featured-prices').replaceChildren(prices(featured));
  selectCategory(selection);
}

byId('language').onclick = () => {
  language = 1 - language;
  renderLanguage();
};
search.oninput = renderMenu;
category.onchange = () => selectCategory(category.value);
byId('featured-drink').onclick = event => openDrink(featured, event.currentTarget);
byId('close').onclick = () => detail.close();
detail.addEventListener('close', () => opener?.focus());
renderLanguage();
