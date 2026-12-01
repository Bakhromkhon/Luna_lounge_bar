const kitchenCategories = {
  salads: ['Салаты и закуски', 'Salads & starters'],
  snacks: ['Закуски к пиву', 'Beer snacks'],
  mains: ['Основные блюда', 'Main courses'],
  soups: ['Супы', 'Soups'],
  pizza: ['Пицца', 'Pizza'],
  pasta: ['Паста', 'Pasta'],
  gelato: ['Джелато и сорбеты', 'Gelato & sorbets'],
  water: ['Минеральная вода', 'Mineral water'],
  soft: ['Газированные напитки', 'Soft drinks'],
  juice: ['Соки', 'Juices'],
  fresh: ['Свежевыжатые соки', 'Fresh juices'],
  shakes: ['Молочные коктейли', 'Milkshakes'],
  coffee: ['Кофе', 'Coffee'],
  coffeeAdd: ['Дополнительно к кофе', 'Coffee additions'],
  tea: ['Листовой чай', 'Leaf tea'],
};

const pizzaExtras = [
  ['Сыр или бекон', 'Cheese or bacon', 90],
  ['Халапеньо, паприка, томаты или шампиньоны', 'Jalapeño, paprika, tomatoes or mushrooms', 70],
  ['Лук или зелень', 'Onion or herbs', 30],
];
const gelatoFlavours = [
  'Пломбир сливочный · молочный шоколад · фисташка · нутелла · солёная карамель · банан и шоколад · манго на кокосовых сливках · клубника · малина · груша и базилик · красный апельсин · лайм и лимон',
  'Cream ice cream · milk chocolate · pistachio · Nutella · salted caramel · banana and chocolate · mango with coconut cream · strawberry · raspberry · pear and basil · blood orange · lime and lemon',
];

const kitchen = [
  ['greek-salad', 'salads', 'Греческий салат', 'Greek salad', 275, 590],
  ['shrimp-caesar', 'salads', 'Цезарь с креветками', 'Shrimp Caesar salad', 230, 990, ['Креветки, листья салата, пармезан, крутоны. В английском описании меню также указан соус.', 'Shrimp, lettuce, Parmesan, croutons and sauce.']],
  ['chicken-caesar', 'salads', 'Цезарь с курицей', 'Chicken Caesar salad', 200, 690, ['Филе цыплёнка, листья салата, пармезан, крутоны. В английском описании меню также указан соус.', 'Chicken fillet, lettuce, Parmesan, croutons and sauce.']],
  ['herring', 'salads', 'Сельдь с жареным картофелем', 'Marinated herring with fried potatoes', 190, 560, ['Маринованная сельдь, жареный картофель.', 'Marinated herring, fried potatoes.']],
  ['beef-tartare', 'salads', 'Тартар из говядины', 'Beef tartare', 260, 990, ['Говядина.', 'Beef.']],
  ['cheese-board', 'salads', 'Ассорти сыров', 'Cheese selection', 140, 990, ['Дор блю, камамбер, пармезан, гауда.', 'Dor Blue, Camembert, Parmesan and Gouda.']],
  ['croutons', 'snacks', 'Гренки с чесночным соусом', 'Croutons with garlic sauce', 210, 420, ['Гренки, чесночный соус.', 'Croutons, garlic sauce.']],
  ['onion-rings', 'snacks', 'Луковые кольца', 'Onion rings', 130, 360],
  ['cheese-sticks', 'snacks', 'Сырные палочки', 'Cheese sticks', 180, 630, ['Моцарелла во фритюре.', 'Deep-fried mozzarella.']],
  ['squid-rings', 'snacks', 'Кольца кальмара в кляре', 'Battered squid rings', 175, 650, ['Кальмар, кляр.', 'Squid, batter.']],
  ['chicken-strips', 'snacks', 'Куриные стрипсы', 'Chicken strips', 180, 680],
  ['fries', 'snacks', 'Картофель фри с фирменным соусом', 'French fries with house sauce', 180, 390, ['Картофель фри, фирменный соус.', 'French fries, house sauce.']],
  ['beer-platter', 'snacks', 'Пивное ассорти', 'Beer snack platter', 420, 950, ['Луковые кольца, картофель фри, гренки.', 'Onion rings, French fries, croutons.']],
  ['beer-platter-xl', 'snacks', 'Пивное ассорти XL', 'Beer snack platter XL', 510, 1350, ['Свиные рёбра, кольца кальмара, сырные палочки, гренки с сыром, халапеньо, соус барбекю и айоли.', 'Pork ribs, squid rings, cheese sticks, cheese croutons, jalapeño, barbecue sauce and aioli.']],
  ['club-sandwich', 'mains', 'Клаб-сэндвич с картофелем фри', 'Club sandwich with French fries', 380, 790, ['Клаб-сэндвич, картофель фри.', 'Club sandwich, French fries.']],
  ['cheeseburger', 'mains', 'Чизбургер с котлетой из мраморной говядины', 'Marbled beef cheeseburger', 550, 1290, ['Котлета из мраморной говядины, сыр, картофель фри.', 'Marbled beef patty, cheese, French fries.'], null, [['Халапеньо', 'Jalapeño', 70], ['Сыр', 'Cheese', 90], ['Бекон', 'Bacon', 90]]],
  ['pork-ribs', 'mains', 'Свиные рёбрышки', 'Pork ribs', 480, 1250, ['Свиные рёбрышки, соус барбекю, печёный картофель и сметана.', 'Pork ribs, barbecue sauce, baked potato and sour cream.']],
  ['stroganoff', 'mains', 'Бефстроганов', 'Beef Stroganoff', 380, 1390, ['Говядина.', 'Beef.']],
  ['fish-chips', 'mains', 'Фиш & чипс', 'Fish & chips', 320, 950, ['Рыба и картофель.', 'Fish and chips.']],
  ['borscht', 'soups', 'Борщ с говядиной', 'Borscht with beef', 450, 590, ['Говядина. Полный состав уточните у команды бара.', 'Beef. Ask the bar team for the full ingredients.']],
  ['chicken-broth', 'soups', 'Куриный бульон с баварской лапшой шпецле', 'Chicken broth with Bavarian spätzle', 350, 480, ['Куриный бульон, баварская лапша шпецле.', 'Chicken broth, Bavarian spätzle noodles.']],
  ['margherita', 'pizza', 'Маргарита', 'Pizza Margherita', 380, 890, null, null, pizzaExtras],
  ['four-cheeses', 'pizza', 'Четыре сыра', 'Quattro formaggi', 380, 1150, ['Дор блю, камамбер, пармезан, гауда.', 'Dor Blue, Camembert, Parmesan and Gouda.'], null, pizzaExtras],
  ['chicken-mushroom-pizza', 'pizza', 'Сливочный цыплёнок с грибами', 'Creamy chicken and mushroom pizza', 450, 1150, ['Цыплёнок, грибы, сливочный соус.', 'Chicken, mushrooms, cream sauce.'], null, pizzaExtras],
  ['bavarian-pizza', 'pizza', 'Баварская', 'Bavarian pizza', 480, 1250, ['Томаты, бекон, куриные колбаски, перец, лук, пармезан.', 'Tomatoes, bacon, chicken sausages, peppers, onion and Parmesan.'], null, pizzaExtras],
  ['sauces', 'pizza', 'Соусы', 'Sauces', 30, 90, null, ['Барбекю · кетчуп · сырный · чесночный · свит чили', 'Barbecue · ketchup · cheese · garlic · sweet chilli']],
  ['arrabbiata', 'pasta', 'Фузилли Арабьята с томатным соусом', 'Fusilli arrabbiata with tomato sauce', 280, 580, ['Фузилли, томатный соус.', 'Fusilli, tomato sauce.']],
  ['carbonara', 'pasta', 'Спагетти карбонара', 'Spaghetti carbonara', 300, 750],
  ['shrimp-fettuccine', 'pasta', 'Феттучини с креветками и цукини', 'Fettuccine with shrimp and zucchini', 320, 920, ['Феттучини, креветки, цукини.', 'Fettuccine, shrimp, zucchini.']],
  ['cream-fusilli', 'pasta', 'Фузилли с курицей и грибами в сливках', 'Creamy fusilli with chicken and mushrooms', 330, 780, ['Фузилли, курица, грибы, сливки.', 'Fusilli, chicken, mushrooms, cream.']],
  ['gelato-scoop', 'gelato', 'Джелато и сорбеты', 'Gelato & sorbets', 50, 250, null, gelatoFlavours],
  ['gelato-set', 'gelato', 'Сет джелато / сорбетов из 6 видов', 'Six-flavour gelato or sorbet set', 180, 790, null, gelatoFlavours],
  ['tassay', 'water', 'Тассай', 'Tassay', [250, 750], [350, 630], ['Казахстан.', 'Kazakhstan.'], ['Негазированная · с газом', 'Still · sparkling']],
  ['arkhiz', 'water', 'Архыз', 'Arkhiz', 500, 400, ['Россия.', 'Russia.'], ['Негазированная · с газом', 'Still · sparkling']],
  ['soft-drinks', 'soft', 'Газированные напитки в ассортименте', 'Soft drink selection', 330, 330, null, ['Рич Кола · Рич Кола без сахара · Добрый Лайм-Лимон · Добрый Апельсин · Рич Индиан Тоник · Рич Тоник Биттер Лемон', 'Rich Cola · Rich Cola Zero Sugar · Dobrii Lime-Lemon · Dobrii Orange · Rich Indian Tonic · Rich Bitter Lemon Tonic']],
  ['burn', 'soft', 'Берн, энергетический напиток', 'Burn energy drink', 330, 450],
  ['rich-juice', 'juice', 'Сок Рич', 'Rich juice', 200, 360, null, ['Апельсин · яблоко · томат · вишня · персик', 'Orange · apple · tomato · cherry · peach']],
  ['fresh-juice', 'fresh', 'Свежевыжатый сок', 'Freshly squeezed juice', 200, 600, null, ['Апельсин · яблоко · грейпфрут', 'Orange · apple · grapefruit']],
  ['vegetable-juice', 'fresh', 'Сельдереевый / морковный свежевыжатый сок', 'Fresh celery or carrot juice', 200, 400, null, ['Сельдерей · морковь', 'Celery · carrot']],
  ['milkshake', 'shakes', 'Милкшейки в ассортименте', 'Milkshake selection', 300, 550, null, ['Ванильный · шоколадный · клубничный · банановый', 'Vanilla · chocolate · strawberry · banana']],
  ['espresso', 'coffee', 'Эспрессо', 'Espresso', 40, 280],
  ['americano', 'coffee', 'Американо', 'Americano', 150, 280],
  ['double-espresso', 'coffee', 'Двойной эспрессо', 'Double espresso', 100, 350],
  ['cappuccino', 'coffee', 'Капучино', 'Cappuccino', 200, 320],
  ['latte', 'coffee', 'Латте', 'Latte', 300, 380],
  ['double-cappuccino', 'coffee', 'Двойной капучино', 'Double cappuccino', 300, 450],
  ['coffee-xl', 'coffee', 'XL Капучино / Латте', 'XL cappuccino or latte', 400, 490, null, ['Капучино · латте', 'Cappuccino · latte']],
  ['flat-white', 'coffee', 'Флэт уайт', 'Flat white', 160, 380],
  ['raf', 'coffee', 'Раф кофе', 'Raf coffee', 200, 420],
  ['iced-cappuccino', 'coffee', 'Айс капучино', 'Iced cappuccino', 200, 380],
  ['oriental-coffee', 'coffee', 'Кофе по-восточному', 'Oriental coffee', 50, 290],
  ['matcha-latte', 'coffee', 'Матча латте', 'Matcha latte', 300, 350],
  ['hot-chocolate', 'coffee', 'Горячий шоколад', 'Hot chocolate', 100, 450],
  ['cocoa', 'coffee', 'Какао', 'Cocoa', 200, 350],
  ['alternative-milk', 'coffeeAdd', 'Альтернативное молоко', 'Alternative milk', [200, 300, 400], [150, 200, 250], null, ['Безлактозное · кокосовое · банановое · миндальное · соевое', 'Lactose-free · coconut · banana · almond · soy']],
  ['coffee-syrup', 'coffeeAdd', 'Сиропы', 'Coffee syrups', 20, 40, null, ['Ваниль · карамель · солёная карамель · кленовый · лаванда · кокос · клубника · манго · малина', 'Vanilla · caramel · salted caramel · maple · lavender · coconut · strawberry · mango · raspberry']],
  ['leaf-tea', 'tea', 'Чай в ассортименте', 'Leaf tea selection', 400, 470, null, ['Ассам · сенча · цветки жасмина · молочный улун · эрл грей · фруктовая мечта · женьшень · ромашка · травяной сбор · дарджилинг · матча · шиповник', 'Assam · sencha · jasmine flowers · milky oolong · Earl Grey · fruit dream · ginseng · chamomile · herbal tea · Darjeeling · matcha · rosehip']],
].map(([id, category, ru, en, size, price, ingredients, options, extras]) => {
  const unit = ['water', 'soft', 'juice', 'fresh', 'shakes', 'coffee', 'coffeeAdd', 'tea'].includes(category) ? 'ml' : 'g';
  return {
    id, category, name: [ru, en], description: ingredients ?? ['', ''], options, extras,
    servings: [size].flat().map((amount, index) => ({amount, unit, rub: [price].flat()[index], extra: category === 'coffeeAdd'})),
  };
});

const kitchenStories = {
  borscht: {
    text: ['Существует много версий борща. В 2022 году ЮНЕСКО внесла культуру приготовления украинского борща в список нематериального наследия, нуждающегося в срочной охране.', 'There are many versions of borscht. In 2022 UNESCO added the culture of Ukrainian borscht cooking to its Urgent Safeguarding List.'],
    url: 'https://ich.unesco.org/en/USL/culture-of-ukrainian-borscht-cooking-01852',
  },
  margherita: {
    text: ['В Неаполе искусство пиццайоло передаётся от мастера к ученику. ЮНЕСКО внесла эту традицию в список нематериального культурного наследия в 2017 году.', 'In Naples, the art of the pizzaiuolo is passed down from masters to apprentices. UNESCO inscribed the tradition on its Intangible Cultural Heritage list in 2017.'],
    url: 'https://ich.unesco.org/en/RL/art-of-neapolitan-pizzaiuolo-00722',
  },
};

// Academy pairings matched to drinks present in the December bar menu.
const kitchenPairings = {
  'chicken-caesar': ['menu-007', 'menu-076'],
  'club-sandwich': ['menu-076'],
  'fish-chips': ['menu-008', 'menu-071'],
  'shrimp-fettuccine': ['menu-075'],
  'cream-fusilli': ['menu-007', 'menu-074'],
  margherita: ['menu-070'],
  'beer-platter-xl': ['menu-070', 'menu-072', 'menu-071'],
  fries: ['menu-076', 'menu-078'],
};
