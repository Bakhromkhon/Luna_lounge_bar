const groups = {
  all: ['Все', 'All'],
  wine: ['Вино', 'Wine', ['sparkling', 'white', 'red', 'rose', 'nonalcoholic', 'porto']],
  spirits: ['Крепкие', 'Spirits', ['cognac', 'singlemalt', 'whisky', 'vodka', 'gin', 'rum', 'tequila', 'shot', 'liqueur', 'vermouth']],
  beers: ['Пиво', 'Beer', ['draft', 'beer']],
  coffeeTea: ['Кофе и чай', 'Coffee & tea', ['coffee', 'coffeeAdd', 'tea']],
  softDrinks: ['Вода и соки', 'Water & soft drinks', ['water', 'juice', 'fresh', 'shakes', 'soft']],
};

const foodCategories = Object.fromEntries(Object.entries(kitchenCategories).slice(0, 7));
const softCategories = Object.fromEntries(Object.entries(kitchenCategories).slice(7));
const drinkCategories = {...softCategories, ...categories};
const drinks = [...kitchen.filter(item => item.category in softCategories), ...menu];
const dishes = kitchen.filter(item => item.category in foodCategories);
const allCategories = {...categories, ...kitchenCategories};
const foodGroups = {
  all: groups.all,
  salads: kitchenCategories.salads,
  mains: kitchenCategories.mains,
  pizza: kitchenCategories.pizza,
  pasta: kitchenCategories.pasta,
};
let mode = 'kitchen';

const byId = id => document.getElementById(id);
const search = byId('search');
const category = byId('category');
const tabs = byId('tabs');
const items = byId('items');
const detail = byId('detail');
let language = 0;
let selection = 'all';
let opener;
let returnToDish;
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
  for (const {ml, amount = ml, unit = 'ml', rub, extra} of drink.servings) {
    const row = element('div', 'price');
    row.append(
      element('span', '', formatter.format(amount) + (unit === 'g' ? translate(' г', ' g') : translate(' мл', ' ml'))),
      element('strong', '', (extra ? '+' : '') + formatter.format(rub) + '\u00a0₽'),
    );
    list.append(row);
  }
  return list;
}

function detailSection(parent, title, copy) {
  const section = element('section', 'detail-section');
  section.append(element('h3', '', title), copy);
  parent.append(section);
}

// Calculated by the published Barbook analyzer using uploaded Academy food item 5.
const caesarTaste = [
  ['sweet', 'Сладость', 'Sweetness', 2],
  ['spicy', 'Острота', 'Spiciness', 2],
  ['salty', 'Солёность', 'Saltiness', 6],
  ['hearty', 'Сытность', 'Heartiness', 5],
];

const caesarPairingNotes = {
  'menu-007': ['Сливочные ноты шардоне хорошо сочетаются с соусом «Цезарь».', 'Chardonnay’s creamy notes complement the Caesar dressing.'],
  'menu-076': ['Светлый лагер освежает после насыщенного соуса.', 'A crisp lager refreshes the palate after the rich dressing.'],
};

function renderTasteProfile(visible) {
  byId('taste-profile').hidden = !visible;
  const container = byId('taste-meters');
  container.replaceChildren();
  if (!visible) return;
  for (const [style, ru, en, value] of caesarTaste) {
    const row = element('div', 'taste-meter taste-' + style);
    const label = element('span', 'taste-label', translate(ru, en));
    const score = element('span', 'taste-score', value + '/10');
    const track = element('div', 'taste-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = element('span', 'taste-fill');
    fill.style.setProperty('--taste-level', value / 10);
    track.append(fill);
    row.append(label, score, track);
    container.append(row);
  }
}

function openDrink(drink, button, returning = false) {
  detail.dataset.itemId = drink.id;
  detail.classList.toggle('returning', returning);
  if (!detail.open) opener = button;
  byId('detail-back').hidden = !returnToDish;
  detail.scrollTop = 0;
  const content = academyContent[drink.id];
  const isFood = drink.category in foodCategories;
  const signature = drink.id === 'chicken-caesar';
  detail.classList.toggle('signature-detail', signature);
  byId('signature-summary').hidden = !signature;
  byId('signature-allergens').hidden = !signature;
  renderTasteProfile(signature);
  const photo = byId('detail-photo');
  const img = photo.querySelector('img');
  const caption = photo.querySelector('figcaption');
  photo.hidden = !content?.image;
  if (content?.image) {
    img.onerror = () => { photo.hidden = true; };
    img.src = content.image;
    caption.hidden = !content.example;
    caption.textContent = translate('Один из вариантов подачи', 'One serving option');
  } else {
    img.removeAttribute('src');
  }
  byId('drink-category').textContent = allCategories[drink.category][language];
  byId('drink-name').textContent = drink.name[language];
  byId('drink-prices').replaceChildren(prices(drink));

  const sections = byId('detail-sections');
  sections.replaceChildren();
  byId('detail-history').replaceChildren();
  byId('detail-pairings').replaceChildren();
  const ingredients = content?.ingredients?.[language] || drink.description[language];
  if (ingredients) {
    const title = content?.ingredients || isFood ? translate('Состав', 'Ingredients') : translate('О напитке', 'About the drink');
    if (signature) {
      const list = element('ul', 'ingredient-list');
      for (const ingredient of ingredients.split(', ')) list.append(element('li', '', ingredient));
      detailSection(sections, title, list);
    } else {
      detailSection(sections, title, element('p', '', ingredients));
    }
  }
  if (drink.options) {
    const options = element('ul', 'option-list');
    for (const option of drink.options[language].split(' · ')) options.append(element('li', '', option));
    detailSection(sections, translate('Варианты', 'Options'), options);
  }
  if (drink.extras) {
    const extras = element('ul', 'extra-list');
    for (const [ru, en, rub] of drink.extras) {
      const row = element('li');
      row.append(element('span', '', translate(ru, en)), element('strong', '', '+' + rub + ' ₽'));
      extras.append(row);
    }
    detailSection(sections, translate('Можно добавить', 'Add-ons'), extras);
  }
  const kitchenStory = kitchenStories[drink.id];
  if (kitchenStory || content?.story) {
    const story = kitchenStory?.text ?? content.story;
    const history = element('details');
    history.append(element('summary', '', isFood ? translate('О блюде', 'About the dish') : translate('О напитке', 'About the drink')), element('p', '', story[language]));
    byId('detail-history').append(history);
  }
  if (kitchenPairings[drink.id]) {
    const pairings = element('ul', 'extra-list pairings');
    for (const id of kitchenPairings[drink.id]) {
      const match = menu.find(item => item.id === id);
      const row = element('li');
      const link = element('button', 'pairing-button');
      link.type = 'button';
      link.value = match.id;
      const copy = element('span', 'pairing-copy');
      copy.append(element('span', 'pairing-name', match.name[language]));
      const note = signature && caesarPairingNotes[match.id];
      if (note) copy.append(element('span', 'pairing-note', note[language]));
      copy.append(element('span', 'pairing-more', translate('О напитке', 'Drink details')));
      const imageUrl = academyContent[match.id]?.image;
      if (imageUrl) {
        const thumb = element('img', 'pairing-thumb');
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.src = imageUrl;
        thumb.onerror = () => thumb.remove();
        link.append(thumb);
      }
      link.append(copy, prices(match));
      link.onclick = () => {
        returnToDish = {drink, id: match.id, scrollTop: detail.scrollTop};
        openDrink(match, button);
        byId('detail-back').focus({preventScroll: true});
      };
      row.append(link);
      pairings.append(row);
    }
    detailSection(byId('detail-pairings'), translate('Хорошо сочетается с…', 'Pairs well with…'), pairings);
  }
  if (!signature && drink.category in kitchenCategories) {
    sections.append(element('p', 'ingredient-note', translate(
      'Полный состав и информацию об аллергенах уточните у команды бара.',
      'Ask the bar team for the full ingredients and allergen information.',
    )));
  }
  const story = byId('story');
  story.hidden = drink.id !== 'menu-014';
  story.open = false;
  if (!detail.open) detail.showModal();
}

function drinkRow(drink) {
  const item = element('li');
  const button = element('button', 'drink');
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  const image = drink.category in foodCategories ? academyContent[drink.id]?.image : null;
  if (image) {
    const thumbnail = element('img', 'dish-thumb');
    thumbnail.src = image;
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    thumbnail.onerror = () => { thumbnail.remove(); button.classList.remove('has-thumb'); };
    button.classList.add('has-thumb');
    button.append(thumbnail);
  }
  const text = element('span');
  text.append(element('span', 'drink-name', drink.name[language]));
  if (mode === 'bar' && drink.description[language]) {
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
  const currentCategories = mode === 'kitchen' ? foodCategories : drinkCategories;
  const allowed = groups[selection]?.[2] ?? [selection];
  const found = (mode === 'kitchen' ? dishes : drinks).filter(drink => {
    if (selection !== 'all' && !allowed.includes(drink.category)) return false;
    const searchable = normalize([...drink.name, ...drink.description, ...allCategories[drink.category], ...(drink.options ?? [])].join(' '));
    return words.every(word => searchable.includes(word));
  });
  const output = document.createDocumentFragment();
  for (const [key, label] of Object.entries(currentCategories)) {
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
  category.value = (mode === 'kitchen' ? foodCategories : drinkCategories)[value] ? value : '';
  for (const button of tabs.children) {
    button.setAttribute('aria-pressed', String(button.value === value));
  }
  renderMenu();
}

function renderLanguage() {
  document.documentElement.lang = translate('ru', 'en');
  document.title = translate('Меню · LUNA Lounge & Bar', 'Menu · LUNA Lounge & Bar');
  for (const node of document.querySelectorAll('[data-ru]')) {
    node.textContent = node.dataset[document.documentElement.lang];
  }
  byId('navigation').setAttribute('aria-label', translate('Навигация', 'Navigation'));
  const toggle = byId('language');
  toggle.textContent = translate('EN', 'RU');
  toggle.lang = translate('en', 'ru');
  toggle.setAttribute('aria-label', translate('Switch to English', 'Переключить на русский'));
  search.placeholder = mode === 'kitchen' ? translate('Поиск блюда', 'Find a dish') : translate('Поиск напитка', 'Find a drink');
  search.setAttribute('aria-label', search.placeholder);
  category.setAttribute('aria-label', translate('Категория меню', 'Menu category'));
  tabs.setAttribute('aria-label', translate('Разделы меню', 'Menu sections'));
  byId('close').setAttribute('aria-label', translate('Закрыть', 'Close'));
  const currentCategories = mode === 'kitchen' ? foodCategories : drinkCategories;
  const currentGroups = mode === 'kitchen' ? foodGroups : groups;
  category.replaceChildren();
  tabs.replaceChildren();
  const categoryLabel = new Option(translate('Все категории', 'All categories'), '');
  category.add(categoryLabel);
  for (const [key, label] of Object.entries(currentCategories)) {
    category.add(new Option(label[language], key));
  }
  for (const [key, label] of Object.entries(currentGroups)) {
    const button = element('button', '', label[language]);
    button.type = 'button';
    button.value = key;
    button.onclick = () => selectCategory(key);
    tabs.append(button);
  }
  selectCategory(selection);
}

for (const button of byId('menu-modes').children) {
  button.onclick = () => {
    mode = button.value;
    selection = 'all';
    search.value = '';
    for (const control of byId('menu-modes').children) {
      control.setAttribute('aria-pressed', String(control.value === mode));
    }
    renderLanguage();
  };
  button.setAttribute('aria-pressed', String(button.value === mode));
}
byId('language').onclick = () => {
  language = 1 - language;
  renderLanguage();
};
search.oninput = renderMenu;
category.onchange = () => selectCategory(category.value || 'all');
byId('allergen-jump').onclick = () => {
  const panel = byId('signature-allergens');
  panel.focus({preventScroll: true});
  panel.scrollIntoView({block: 'nearest'});
};
byId('detail-back').onclick = () => {
  const previous = returnToDish;
  if (!previous) return;
  returnToDish = undefined;
  openDrink(previous.drink, opener, true);
  detail.scrollTop = previous.scrollTop;
  [...detail.querySelectorAll('.pairing-button')].find(button => button.value === previous.id)?.focus({preventScroll: true});
};
byId('close').onclick = () => detail.close();
detail.addEventListener('close', () => {
  returnToDish = undefined;
  opener?.focus();
});
renderLanguage();
