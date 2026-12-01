const categories = {
  "sparkling": [
    "Игристое",
    "Sparkling"
  ],
  "white": [
    "Белое вино",
    "White wine"
  ],
  "red": [
    "Красное вино",
    "Red wine"
  ],
  "rose": [
    "Розовое",
    "Rosé"
  ],
  "nonalcoholic": [
    "Безалкогольное вино",
    "Non-alcoholic wine"
  ],
  "porto": [
    "Портвейн",
    "Port"
  ],
  "cognac": [
    "Коньяк и бренди",
    "Cognac & brandy"
  ],
  "singlemalt": [
    "Односолодовый виски",
    "Single malt"
  ],
  "whisky": [
    "Виски",
    "Whisky"
  ],
  "vodka": [
    "Водка",
    "Vodka"
  ],
  "gin": [
    "Джин",
    "Gin"
  ],
  "rum": [
    "Ром",
    "Rum"
  ],
  "tequila": [
    "Текила",
    "Tequila"
  ],
  "shot": [
    "Ледяной шот",
    "Iced cold shot"
  ],
  "liqueur": [
    "Ликёры",
    "Liqueurs"
  ],
  "vermouth": [
    "Вермут",
    "Vermouth"
  ],
  "draft": [
    "Разливное пиво",
    "Draft beer"
  ],
  "beer": [
    "Бутылочное пиво",
    "Bottled beer"
  ]
};

const menu = [
  {"id": "menu-001", "category": "sparkling", "name": ["Шато Тамань Селект Блан", "Chateau Tamagne Select Blanc"], "description": ["Россия · брют", "Russia · brut"], "servings": [{"ml": 125, "rub": 460}, {"ml": 750, "rub": 2760}]},
  {"id": "menu-002", "category": "sparkling", "name": ["Просекко Бруни", "Prosecco Bruni"], "description": ["Италия · брют", "Italy · brut"], "servings": [{"ml": 200, "rub": 2590}]},
  {"id": "menu-003", "category": "sparkling", "name": ["Шато Тамань Селект Розе", "Chateau Tamagne Select Rose"], "description": ["Россия · розовое брют", "Russia · rosé brut"], "servings": [{"ml": 750, "rub": 2700}]},
  {"id": "menu-004", "category": "sparkling", "name": ["Ка дель Чино Просекко DOC", "Ca del Cino Prosecco DOC"], "description": ["Италия · стиль уточняется", "Italy · style pending confirmation"], "servings": [{"ml": 750, "rub": 4900}]},
  {"id": "menu-005", "category": "sparkling", "name": ["Гранд Кюве 1531 Креман де Лиму", "Grande Cuvee 1531 Cremant de Limoux"], "description": ["Франция · брют", "France · brut"], "servings": [{"ml": 750, "rub": 9900}]},
  {"id": "menu-006", "category": "sparkling", "name": ["Шампань Бернар Реми Гран Крю", "Champagne Bernard Remy Grand Cru"], "description": ["Франция · брют", "France · brut"], "servings": [{"ml": 750, "rub": 18900}]},
  {"id": "menu-007", "category": "white", "name": ["Шато Тамань Селект Шардоне", "Chateau Tamagne Select Chardonnay"], "description": ["Россия · сухое", "Russia · dry"], "servings": [{"ml": 125, "rub": 460}, {"ml": 750, "rub": 2760}]},
  {"id": "menu-008", "category": "white", "name": ["Альма Романа Пино Гриджо", "Alma Romana Pinot Grigio"], "description": ["Италия · сухое", "Italy · dry"], "servings": [{"ml": 125, "rub": 790}, {"ml": 750, "rub": 4740}]},
  {"id": "menu-009", "category": "white", "name": ["Авторское Кокур Массандра", "Avtorskoe Kokur Massandra"], "description": ["Россия · сухое", "Russia · dry"], "servings": [{"ml": 750, "rub": 4300}]},
  {"id": "menu-010", "category": "white", "name": ["Рислинг Шмитт Зене", "Riesling Schmitt Sohne"], "description": ["Германия · полусухое", "Germany · semi-dry"], "servings": [{"ml": 750, "rub": 5100}]},
  {"id": "menu-011", "category": "white", "name": ["Мисти Клифф Совиньон Блан", "Misty Cliff Sauvignon Blanc"], "description": ["Новая Зеландия · полусухое", "New Zealand · semi-dry"], "servings": [{"ml": 750, "rub": 7500}]},
  {"id": "menu-012", "category": "white", "name": ["Ондейш Винью Верде", "Ondevais Vinho Verde"], "description": ["Португалия · полусухое", "Portugal · semi-dry"], "servings": [{"ml": 750, "rub": 5500}]},
  {"id": "menu-013", "category": "red", "name": ["Каберне Совиньон Севре", "Cabernet Sauvignon Sevre"], "description": ["Россия · сухое", "Russia · dry"], "servings": [{"ml": 125, "rub": 460}, {"ml": 750, "rub": 2760}]},
  {"id": "menu-014", "category": "red", "name": ["Пиччини Кьянти DOCG", "Piccini Chianti DOCG"], "description": ["Италия · сухое", "Italy · dry"], "servings": [{"ml": 125, "rub": 790}, {"ml": 750, "rub": 4740}]},
  {"id": "menu-015", "category": "red", "name": ["Риоха Крианса Лопес де Аро", "Rioja Crianza Hacienda Lopez de Haro"], "description": ["Испания · сухое", "Spain · dry"], "servings": [{"ml": 750, "rub": 8100}]},
  {"id": "menu-016", "category": "red", "name": ["Дарлинг Ривер Шираз", "Darling River Shiraz"], "description": ["Австралия · сухое", "Australia · dry"], "servings": [{"ml": 750, "rub": 5600}]},
  {"id": "menu-017", "category": "rose", "name": ["Пино Гриджо Розе", "Pinot Grigio Rose"], "description": ["Италия · полусухое", "Italy · semi-dry"], "servings": [{"ml": 750, "rub": 5500}]},
  {"id": "menu-018", "category": "nonalcoholic", "name": ["Винья Альбали Уайт", "Vina Albali White"], "description": ["Игристое · крепость уточняется", "Sparkling · ABV pending confirmation"], "servings": [{"ml": 750, "rub": 4500}]},
  {"id": "menu-019", "category": "nonalcoholic", "name": ["Винья Альбали Каберне Темпранильо", "Vina Albali Cabernet Tempranillo"], "description": ["Красное полусухое · страна и крепость уточняются", "Semi-dry red · origin and ABV pending confirmation"], "servings": [{"ml": 750, "rub": 4800}]},
  {"id": "menu-020", "category": "nonalcoholic", "name": ["Клаус Лангхофф", "Klaus Langhoff Rotwein"], "description": ["Германия · красное сладкое · крепость уточняется", "Germany · sweet red · ABV pending confirmation"], "servings": [{"ml": 750, "rub": 6000}]},
  {"id": "menu-021", "category": "porto", "name": ["Доус Файн Руби", "Dow's Fine Ruby"], "description": ["Португалия", "Portugal"], "servings": [{"ml": 40, "rub": 570}]},
  {"id": "menu-022", "category": "porto", "name": ["Доус Файн Уайт", "Dow's Fine White"], "description": ["Португалия", "Portugal"], "servings": [{"ml": 40, "rub": 570}]},
  {"id": "menu-023", "category": "cognac", "name": ["Курвуазье VS", "Courvoisier VS"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1650}]},
  {"id": "menu-024", "category": "cognac", "name": ["Курвуазье VSOP", "Courvoisier VSOP"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1850}]},
  {"id": "menu-025", "category": "cognac", "name": ["Курвуазье XO", "Courvoisier XO"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 3900}]},
  {"id": "menu-026", "category": "cognac", "name": ["Мартель VS", "Martell VS"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1350}]},
  {"id": "menu-027", "category": "cognac", "name": ["Мартель VSOP", "Martell VSOP"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1650}]},
  {"id": "menu-028", "category": "cognac", "name": ["Мезон Готье VS", "Maison Gautier VS"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1150}]},
  {"id": "menu-029", "category": "cognac", "name": ["Мезон Готье VSOP", "Maison Gautier VSOP"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 1450}]},
  {"id": "menu-030", "category": "cognac", "name": ["Арарат 5*", "Ararat 5*"], "description": ["Армения", "Armenia"], "servings": [{"ml": 40, "rub": 740}]},
  {"id": "menu-031", "category": "cognac", "name": ["Арарат Ахтамар 10 лет", "Ararat Akhtamar 10 years"], "description": ["Армения", "Armenia"], "servings": [{"ml": 40, "rub": 1300}]},
  {"id": "menu-032", "category": "singlemalt", "name": ["Бушмилс Сингл Молт 10 лет", "Bushmills Single Malt Aged 10 Years"], "description": ["Ирландия", "Ireland"], "servings": [{"ml": 40, "rub": 1450}]},
  {"id": "menu-033", "category": "singlemalt", "name": ["Глен Море Каберне Каск Финиш", "Glen Moray Cabernet Cask Finish"], "description": ["Спейсайд", "Speyside"], "servings": [{"ml": 40, "rub": 1150}]},
  {"id": "menu-034", "category": "singlemalt", "name": ["Глен Море Сингл Молт 12 лет", "Glen Moray Single Malt 12 years"], "description": ["Спейсайд", "Speyside"], "servings": [{"ml": 40, "rub": 1250}]},
  {"id": "menu-035", "category": "whisky", "name": ["Хайлэнд Кэттл Блендед", "Highland Cattle Blended"], "description": ["Шотландия", "Scotland"], "servings": [{"ml": 40, "rub": 420}]},
  {"id": "menu-036", "category": "whisky", "name": ["Джемисон", "Jameson"], "description": ["Ирландия", "Ireland"], "servings": [{"ml": 40, "rub": 790}]},
  {"id": "menu-037", "category": "whisky", "name": ["Дюарс Уайт Лейбл", "Dewar's White Label"], "description": ["Шотландия", "Scotland"], "servings": [{"ml": 40, "rub": 650}]},
  {"id": "menu-038", "category": "whisky", "name": ["Дюарс 12 лет Специал Резерв", "Dewar's 12 Special Reserve"], "description": ["Шотландия", "Scotland"], "servings": [{"ml": 40, "rub": 980}]},
  {"id": "menu-039", "category": "whisky", "name": ["Мейкер’с Марк", "Maker's Mark"], "description": ["Бурбон · Кентукки", "Bourbon · Kentucky"], "servings": [{"ml": 40, "rub": 1190}]},
  {"id": "menu-040", "category": "whisky", "name": ["Тилинг Смол Бэтч", "Teeling Small Batch"], "description": ["Ирландия", "Ireland"], "servings": [{"ml": 40, "rub": 890}]},
  {"id": "menu-041", "category": "whisky", "name": ["Бушмилс Зе Ориджинал Бленд", "Bushmills The Original Blend"], "description": ["Ирландия", "Ireland"], "servings": [{"ml": 40, "rub": 790}]},
  {"id": "menu-042", "category": "whisky", "name": ["Джек Дениел’с Олд №7", "Jack Daniel's Old No. 7"], "description": ["Теннесси", "Tennessee"], "servings": [{"ml": 40, "rub": 750}]},
  {"id": "menu-043", "category": "whisky", "name": ["Джим Бим", "Jim Beam"], "description": ["Бурбон · Кентукки", "Bourbon · Kentucky"], "servings": [{"ml": 40, "rub": 550}]},
  {"id": "menu-044", "category": "whisky", "name": ["Вильям Лоусон’с", "William Lawson's"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 490}]},
  {"id": "menu-045", "category": "vodka", "name": ["Ладога", "Ladoga"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 250}]},
  {"id": "menu-046", "category": "vodka", "name": ["Царская Оригинальная", "Czar's Original"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 350}]},
  {"id": "menu-047", "category": "vodka", "name": ["Белуга Нобл", "Beluga Noble"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 590}]},
  {"id": "menu-048", "category": "vodka", "name": ["Белуга Золотая Линия", "Beluga Gold Line"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 1190}]},
  {"id": "menu-049", "category": "vodka", "name": ["Грей Гуз", "Grey Goose"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 890}]},
  {"id": "menu-050", "category": "vodka", "name": ["Онегин", "Onegin"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 550}]},
  {"id": "menu-051", "category": "vodka", "name": ["Чайковский", "Tchaikovsky"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 390}]},
  {"id": "menu-052", "category": "gin", "name": ["Хопперс Ориджинал Драй", "Hoppers Original Dry"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 420}]},
  {"id": "menu-053", "category": "gin", "name": ["Бомбей Сапфир", "Bombay Sapphire"], "description": ["Великобритания", "Great Britain"], "servings": [{"ml": 40, "rub": 890}]},
  {"id": "menu-054", "category": "gin", "name": ["Босфорд", "Bosford"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 350}]},
  {"id": "menu-055", "category": "rum", "name": ["Оакхарт Ориджинал", "Oakheart Original"], "description": ["Италия", "Italy"], "servings": [{"ml": 40, "rub": 490}]},
  {"id": "menu-056", "category": "rum", "name": ["Вьехо де Кальдас 3 года", "Viejo de Caldas Tradicional 3 years"], "description": ["Колумбия", "Colombia"], "servings": [{"ml": 40, "rub": 540}]},
  {"id": "menu-057", "category": "rum", "name": ["Кул Скелетон белый", "Cool Skeleton"], "description": ["Россия", "Russia"], "servings": [{"ml": 40, "rub": 320}]},
  {"id": "menu-058", "category": "tequila", "name": ["Ла Павеса Плата", "La Pavesa Plata"], "description": ["Категория и происхождение уточняются", "Category and origin pending confirmation"], "servings": [{"ml": 40, "rub": 490}]},
  {"id": "menu-059", "category": "tequila", "name": ["Ольмека Бланко", "Olmeca Blanco"], "description": ["Мексика", "Mexico"], "servings": [{"ml": 40, "rub": 650}]},
  {"id": "menu-060", "category": "tequila", "name": ["Ранчо Алегре Репосадо", "Rancho Alegre Reposado"], "description": ["Мексика · версия уточняется", "Mexico · version pending confirmation"], "servings": [{"ml": 40, "rub": 690}]},
  {"id": "menu-061", "category": "shot", "name": ["Егермайстер", "Jagermeister"], "description": ["Германия", "Germany"], "servings": [{"ml": 40, "rub": 690}]},
  {"id": "menu-062", "category": "liqueur", "name": ["Лимончелло", "Limoncello"], "description": ["", ""], "servings": [{"ml": 40, "rub": 590}]},
  {"id": "menu-063", "category": "liqueur", "name": ["Апероль", "Aperol"], "description": ["Италия", "Italy"], "servings": [{"ml": 40, "rub": 550}]},
  {"id": "menu-064", "category": "liqueur", "name": ["Амаретто", "Amaretto"], "description": ["Италия", "Italy"], "servings": [{"ml": 40, "rub": 650}]},
  {"id": "menu-065", "category": "liqueur", "name": ["Болс Кофе", "Bols Coffee"], "description": ["Голландия", "Holland"], "servings": [{"ml": 40, "rub": 500}]},
  {"id": "menu-066", "category": "liqueur", "name": ["Кампари Биттер", "Campari Bitter"], "description": ["Италия", "Italy"], "servings": [{"ml": 40, "rub": 590}]},
  {"id": "menu-067", "category": "liqueur", "name": ["Куантро", "Cointreau"], "description": ["Франция", "France"], "servings": [{"ml": 40, "rub": 690}]},
  {"id": "menu-068", "category": "liqueur", "name": ["Самбука", "Sambuca"], "description": ["Италия", "Italy"], "servings": [{"ml": 40, "rub": 590}]},
  {"id": "menu-069", "category": "vermouth", "name": ["Вермут Мартини в ассортименте", "Assortment of Martini vermouth"], "description": ["Бьянко / Россо / Розато / Экстра Драй / Фиеро", "Bianco / Rosso / Rosato / Extra Dry / Fiero"], "servings": [{"ml": 40, "rub": 390}]},
  {"id": "menu-070", "category": "draft", "name": ["Лагер", "Lager"], "description": ["Светлое нефильтрованное", "Light unfiltered"], "servings": [{"ml": 400, "rub": 410}, {"ml": 650, "rub": 650}]},
  {"id": "menu-071", "category": "draft", "name": ["Хефе-Вайсбир", "Weiss"], "description": ["Светлое пшеничное нефильтрованное", "Light wheat unfiltered"], "servings": [{"ml": 400, "rub": 410}, {"ml": 650, "rub": 650}]},
  {"id": "menu-072", "category": "draft", "name": ["Дункель", "Dunkel"], "description": ["Тёмное ячменное нефильтрованное", "Dark barley unfiltered"], "servings": [{"ml": 400, "rub": 410}, {"ml": 650, "rub": 650}]},
  {"id": "menu-073", "category": "draft", "name": ["Пивная башня", "Beer tower"], "description": ["Лагер / Вайсбир / Дункель", "Lager / Weiss / Dunkel"], "servings": [{"ml": 2500, "rub": 2290}]},
  {"id": "menu-074", "category": "beer", "name": ["Сибирская Корона", "Sibirskaya Corona"], "description": ["Светлое", "Light"], "servings": [{"ml": 450, "rub": 570}]},
  {"id": "menu-075", "category": "beer", "name": ["Хугарден", "Hoegaarden"], "description": ["Светлое нефильтрованное", "Light unfiltered"], "servings": [{"ml": 440, "rub": 520}]},
  {"id": "menu-076", "category": "beer", "name": ["Стелла Артуа", "Stella Artois"], "description": ["Светлое", "Light"], "servings": [{"ml": 450, "rub": 590}]},
  {"id": "menu-077", "category": "beer", "name": ["Аббе Брюн", "Abbe Brune"], "description": ["Тёмный эль", "Dark ale"], "servings": [{"ml": 330, "rub": 490}]},
  {"id": "menu-078", "category": "beer", "name": ["Бад безалкогольное", "Bud alcohol free"], "description": ["Светлое · по барной карте", "Light · as listed on menu"], "servings": [{"ml": 330, "rub": 430}]}
];
