// Guest-facing fields matched to the December menu. Prices and portions come from the PDF data.
const academyContent = {
  "greek-salad": {
    "academyId": 4,
    "image": "https://lh3.googleusercontent.com/d/1hPGu41spEeZym9F8L_XIzoDLdGvpJrnA",
    "ingredients": [
      "Помидор, огурец, перец болгарский красный, красный лук, сыр Фета, масло оливковое",
      "Tomato, cucumber, red bell pepper, red onion, feta cheese, olive oil"
    ],
    "story": [
      "Солнце Греции в вашей тарелке! Сочные томаты, хрустящие огурцы, сладкий перец и соленый сыр Фета — простая и гениальная классика, которая никогда не надоедает. Идеальный выбор для легкого обеда.",
      "A taste of Greece on your plate! Juicy tomatoes, crunchy cucumbers, sweet peppers and salty feta — a simple and brilliant classic that never gets old. Perfect for a light lunch."
    ]
  },
  "chicken-caesar": {
    "academyId": 5,
    "image": "https://lh3.googleusercontent.com/d/1ukIkSQYgArbfgRnxlfY_YLxycUkz5wPS",
    "ingredients": [
      "Листья салата Романо, куриное филе, сыр пармезан, томат черри, сухарики, соус Цезарь",
      "Romaine lettuce, chicken fillet, parmesan, cherry tomatoes, croutons, Caesar dressing"
    ],
    "story": [
      "Легендарный салат в его самом популярном исполнении. Сочное куриное филе, хрустящие листья романо, наш фирменный пикантный соус и стружка пармезана — безупречное сочетание, которое любят во всем мире.",
      "The legendary salad in its most popular version. Juicy chicken fillet, crisp romaine, our signature tangy dressing and parmesan shavings — a flawless combination loved worldwide."
    ]
  },
  "shrimp-caesar": {
    "academyId": 6,
    "image": "https://lh3.googleusercontent.com/d/1_4HsDG6k9dLkthq5cPPqpfvXujGB-KbO",
    "ingredients": [
      "Листья салата Романо, тигровые креветки, сыр пармезан, томаты черри, сухарики, соус Цезарь",
      "Romaine lettuce, tiger prawns, parmesan, cherry tomatoes, croutons, Caesar dressing"
    ],
    "story": [
      "Изысканная версия знаменитого салата для ценителей морепродуктов. Крупные, сочные креветки, обжаренные до золотистой корочки, придают этому блюду морскую свежесть и элегантность.",
      "An elegant version of the famous salad for seafood lovers. Large, juicy shrimp seared to a golden crust add a fresh sea note and a touch of sophistication."
    ]
  },
  "cheese-board": {
    "academyId": 7,
    "image": "https://lh3.googleusercontent.com/d/1GCgMMWRG_M2wtIQfl08mQfA2mKGI1g4_",
    "ingredients": [
      "Пармезан (выдержанный твердый сыр), Гауда (кремовый полутвердый сыр), Камамбер (мягкий сыр), Дорблю (сыр с голубой плесенью)",
      "Parmesan (aged hard cheese), Gouda (creamy semi-hard cheese), Camembert (soft cheese), Dorblu (blue cheese)"
    ]
  },
  "beef-tartare": {
    "academyId": 8,
    "image": "https://lh3.googleusercontent.com/d/1ejBfCSRnu6jC0oYbn1gvyRGi7FJmckhC",
    "ingredients": [
      "Вырезка говядины, корнишоны, каперсы, лук красный, соус Шрирача, баварская горчица, оливковое масло, соус Ворчестер, перепелиное яйцо, чмейбатта, микрозелень",
      "Beef tenderloin, gherkins, capers, red onion, sriracha, Bavarian mustard, olive oil, Worcestershire sauce, quail egg, ciabatta, microgreens"
    ],
    "story": [
      "Блюдо для истинных ценителей мяса. Нежнейшая говяжья вырезка, приправленная каперсами, корнишонами и пикантным соусом, подается с перепелиным желтком и хрустящей чиабаттой. Вкус в его первозданном виде.",
      "For true meat connoisseurs. Tender beef tartare seasoned with capers, gherkins and a tangy sauce, served with a quail egg yolk and crispy ciabatta. Pure flavor in its original form."
    ]
  },
  "chicken-broth": {
    "academyId": 14,
    "image": "https://lh3.googleusercontent.com/d/1sd3E7HvxHgDxA7hDL7Idz_DRkUMgTnRG",
    "ingredients": [
      "Бульон куриный, лук, морковь, домашняя лапша - шпецле (мука пшеничная, яйцо), петрушка",
      "Chicken broth, onion, carrot, homemade spaetzle noodles (wheat flour, egg), parsley"
    ],
    "story": [
      "Иногда хочется чего-то простого и по-настоящему домашнего. Наш золотистый куриный бульон с нежной баварской лапшой 'шпецле' — это именно то, что нужно. Вкус заботы в каждой ложке.",
      "Sometimes you just want something simple and truly homemade. Our golden chicken broth with tender Bavarian spaetzle is exactly that — a taste of care in every spoonful."
    ]
  },
  "stroganoff": {
    "academyId": 18,
    "image": "https://lh3.googleusercontent.com/d/1Md-VmxQx6Kp3NRgGtdfUmYxLVxhHcxGk",
    "story": [
      "Русская классика в безупречном исполнении. Тончайшие ломтики говяжьей вырезки в густом сливочно-грибном соусе, поданные с воздушным картофельным пюре. Блюдо с богатой историей и незабываемым вкусом.",
      "A Russian classic done right. Thin slices of beef tenderloin in a rich creamy mushroom sauce, served with fluffy mashed potatoes. A dish with history — and unforgettable taste."
    ]
  },
  "club-sandwich": {
    "academyId": 19,
    "image": "https://lh3.googleusercontent.com/d/1ebugqhtxFvKIXXlnBRJf36ZPxc7Tfgl6",
    "ingredients": [
      "Тостовый хлеб, курица, бекон, яйцо, томаты, майонез, сыр",
      "Toasted bread, chicken, bacon, egg, tomatoes, mayonnaise, cheese"
    ],
    "story": [
      "Наш клаб-сэндвич — это не просто перекус, а полноценное блюдо. Три слоя поджаристого тоста, сочная курица, хрустящий бекон, свежие овощи и наш фирменный соус. Подается с золотистым картофелем фри.",
      "Our club sandwich is more than a snack — it’s a full meal. Three layers of toasted bread, juicy chicken, crispy bacon, fresh vegetables and our signature sauce, served with golden fries."
    ]
  },
  "fish-chips": {
    "academyId": 22,
    "image": "https://lh3.googleusercontent.com/d/1x5ufzf5VeIe60uCsrnhyxqWHzHMKJ0q2",
    "ingredients": [
      "Филе судака, пшеничные сухари, яйцо, картофель фри, лимон, соус тар-тар",
      "Pike-perch fillet, breadcrumbs, egg, french fries, lemon, tartar sauce"
    ],
    "story": [
      "Британская классика в нашем исполнении! Сочные кусочки филе судака в воздушном, хрустящем кляре, поданные с золотистым картофелем фри и домашним соусом тар-тар. Просто и гениально.",
      "British classic, our way! Juicy pike-perch fillet in an airy, crispy batter, served with golden fries and homemade tartar sauce. Simple and brilliant."
    ]
  },
  "pork-ribs": {
    "academyId": 23,
    "image": "https://lh3.googleusercontent.com/d/1Qu_kf4-lWEmJBVu6HhKP8y4FPuvZRzfN",
    "ingredients": [
      "Свиные ребра, маринад в соус барбекю с чесноком, картофель, чеснок, сметана, луковые кольца, соус барбекю",
      "Pork ribs, BBQ marinade with garlic, potatoes, garlic, sour cream, onion rings, BBQ sauce"
    ],
    "story": [
      "Мягкие, сочные, буквально спадающие с кости свиные ребрышки в нашем фирменном сладко-копченом соусе барбекю. Подаются с печеным картофелем и сметаной. Осторожно, вызывает привыкание!",
      "Soft, juicy pork ribs that fall right off the bone, glazed with our signature sweet-smoky BBQ sauce. Served with baked potato and sour cream. Warning: highly addictive!"
    ]
  },
  "shrimp-fettuccine": {
    "academyId": 26,
    "image": "https://lh3.googleusercontent.com/d/1JSKxE5eXwxeXMRUM-K9dr_gB-Mb6qk1j",
    "ingredients": [
      "Паста феттучини, креветки, цукини, томатный соус, сливки 22%, чесночное масло, сливочное масло, пармезан, прованские травы, микрозелень",
      "Fettuccine, shrimps, zucchini, tomato sauce, 22% cream, garlic oil, butter, parmesan, Provençal herbs, microgreens"
    ],
    "story": [
      "Легкая и изысканная паста, которая перенесет вас на побережье Средиземного моря. Крупные креветки, нежные цукини и сливочно-томатный соус, приправленный ароматными травами — идеальный выбор для ужина.",
      "A light, elegant pasta that takes you to the Mediterranean coast. Large shrimp, tender zucchini and a creamy tomato sauce with fragrant herbs — a perfect dinner choice."
    ]
  },
  "cream-fusilli": {
    "academyId": 27,
    "image": "https://lh3.googleusercontent.com/d/1SOZ-yiSLTSGnKQjlNwd_h4re8Pir63jS",
    "ingredients": [
      "Фузилли с сочным куриное филе, ароматными шампиньонами в нежном сливочном соусе",
      "Fusilli pasta, chicken fillet, champignons, creamy sauce"
    ],
    "story": [
      "Классическое сочетание, которое любят все: нежное куриное филе и ароматные шампиньоны в густом сливочном соусе, который обволакивает каждую спиральку пасты фузилли. Уютно и очень вкусно.",
      "A beloved classic: tender chicken and aromatic mushrooms in a rich creamy sauce that coats every fusilli spiral. Cozy and truly delicious."
    ]
  },
  "carbonara": {
    "academyId": 28,
    "image": "https://lh3.googleusercontent.com/d/10W8jqVg35GLgeUT9gxfKcSxnrUvmWbxm",
    "ingredients": [
      "Паста спагетти, бекон, сливки 22%, соль, перец черный, пармезан, микрозелень",
      "Spaghetti, bacon, 22% cream, salt, black pepper, parmesan, microgreens"
    ]
  },
  "arrabbiata": {
    "academyId": 29,
    "image": "https://lh3.googleusercontent.com/d/1syOmJPzv6PUBDQeRv1qLdl1Wk6fpT3fh",
    "ingredients": [
      "Паста фузилли, перец чили, томаты черри, томатный соус, чесночное масло, микрозелень",
      "Fusilli pasta, chili pepper, cherry tomatoes, tomato sauce, garlic oil, microgreens"
    ],
    "story": [
      "'Сердитая' паста для тех, кто любит поострее! Яркий томатный соус с чесноком и жгучим перцем чили. Простой, но очень характерный вкус, который пробуждает эмоции и аппетит.",
      "A “fiery” pasta for those who like it hot! Bright tomato sauce with garlic and spicy chili. Simple, but full of character — it wakes up both appetite and emotions."
    ]
  },
  "four-cheeses": {
    "academyId": 30,
    "image": "https://lh3.googleusercontent.com/d/1Ls8NSciWxyl-U49pmrW7ClyCUQWQvSRU",
    "ingredients": [
      "Сыр гауда, дор блю, камамбер, пармезан, сливки 22%, томатный соус, прованские травы, основа - дрожжевое пшеничное тесто",
      "Gouda, blue cheese, camembert, parmesan, 22% cream, tomato sauce, Provençal herbs, wheat yeast dough base"
    ],
    "story": [
      "Настоящий праздник для любителей сыра! Идеальный баланс четырех благородных сыров: пикантного дор блю, нежного камамбера, твердого пармезана и сливочной гауды на тонком хрустящем тесте.",
      "A true celebration for cheese lovers! The perfect balance of four noble cheeses — tangy blue, delicate Camembert, firm Parmesan and creamy Gouda — on thin crispy crust."
    ]
  },
  "chicken-mushroom-pizza": {
    "academyId": 31,
    "image": "https://lh3.googleusercontent.com/d/11GbT9ihW6DAolUPTwuyYikpNlRWJ3PCn",
    "ingredients": [
      "Куриное филе, шампиньоны, сливки 22%, сыр гауда, пармезан, грибной соус, прованские травы, основа - дрожжевое пшеничное тесто",
      "Chicken fillet, champignons, 22% cream, Gouda cheese, parmesan, mushroom sauce, Provençal herbs, wheat yeast dough base"
    ],
    "story": [
      "Нежная и очень сытная пицца, которая нравится всем. Сочное куриное филе, ароматные шампиньоны и много сыра на сливочной основе. Вкус домашнего уюта и тепла.",
      "A tender, hearty pizza everyone loves: juicy chicken fillet, fragrant mushrooms and plenty of cheese on a creamy base. The taste of warmth and comfort."
    ]
  },
  "bavarian-pizza": {
    "academyId": 32,
    "image": "https://lh3.googleusercontent.com/d/1ztXhYPdpC-mgqjrG2JXwytSFytRMFT0h",
    "ingredients": [
      "Колбаски куриные, бекон, перец болгарский, лук красный, томаты черри, сыр гауда, пармезан, томатный соус, прованские травы, основа - дрожжевое пшеничное тесто",
      "Chicken sausages, bacon, bell pepper, red onion, cherry tomatoes, Gouda cheese, parmesan, tomato sauce, Provençal herbs, wheat yeast dough base"
    ],
    "story": [
      "Сытная и яркая пицца с настоящим баварским характером! Ароматный бекон, пикантные куриные колбаски, сладкий перец и много-много сыра. Идеальный выбор для большой и веселой компании.",
      "A hearty, bold pizza with real Bavarian character! Aromatic bacon, spicy chicken sausages, sweet peppers and lots of cheese. Perfect for a big, fun group."
    ]
  },
  "margherita": {
    "academyId": 33,
    "image": "https://lh3.googleusercontent.com/d/1X44r4_vM2AqesbchRu9-CAk0NsndYwL5"
  },
  "beer-platter-xl": {
    "academyId": 34,
    "image": "https://lh3.googleusercontent.com/d/12LOtm4Z2BitKGmBpG3-GzTG_Xn5lgW6U"
  },
  "squid-rings": {
    "academyId": 36,
    "image": "https://lh3.googleusercontent.com/d/1tQIW3LO1MAoNzdJ5sab5ljGVjgixRQ5t",
    "ingredients": [
      "Кальмар, яйцо, пшеничная мука, пшеничные сухари, майонез, чеснок",
      "Squid, egg, wheat flour, breadcrumbs, mayonnaise, garlic"
    ],
    "story": [
      "Нежные кольца кальмара в легком, хрустящем кляре, обжаренные до золотистого цвета. Подаются с нашим фирменным чесночным соусом. Идеальная закуска к светлому пиву или белому вину.",
      "Tender calamari rings in a light, crispy batter, fried to a golden color. Served with our signature garlic sauce. A perfect snack with light beer or white wine."
    ]
  },
  "croutons": {
    "academyId": 38,
    "image": "https://lh3.googleusercontent.com/d/1Yj9CAiBuoFdk9ch0HSN6S24Ydfe_-hgy",
    "ingredients": [
      "Ржано-пшеничный хлеб, растительное масло, чеснок, сыр гауда, чесночный соус айоли",
      "Rye-wheat bread, vegetable oil, garlic, Gouda cheese, aioli garlic sauce"
    ],
    "story": [
      "Хрустящие, ароматные, с ярким вкусом чеснока и ржаного хлеба. Наши гренки, посыпанные сыром и поданные с чесночным соусом, — это идеальная, проверенная временем закуска к пиву.",
      "Crispy, aromatic, with a bold garlic and rye bread flavor. Topped with cheese and served with garlic sauce — a time-tested perfect beer snack."
    ]
  },
  "fries": {
    "academyId": 39,
    "image": "https://lh3.googleusercontent.com/d/1WDB8W5UgSt0HnqqTjXbgGSQ9p7A9hr9I",
    "ingredients": [
      "Картофель фри, масло растительное, соль, фирменный соус",
      "French fries, vegetable oil, salt, house sauce"
    ],
    "story": [
      "Идеально прожаренный, золотистый и хрустящий картофель фри. Подается с нашим секретным фирменным соусом, который делает эту простую закуску незабываемой.",
      "Perfectly fried, golden and crispy French fries. Served with our secret signature sauce that turns a simple snack into something unforgettable."
    ]
  },
  "onion-rings": {
    "academyId": 40,
    "image": "https://lh3.googleusercontent.com/d/1miFs0Ku8d1hqBtRVKWsQ0k4Kp0nY7jYH",
    "ingredients": [
      "Лук, яйцо, пшеничная мука, пшеничные сухари, майонез, чеснок",
      "Onion, egg, wheat flour, breadcrumbs, mayonnaise, garlic"
    ],
    "story": [
      "Сладкие кольца сочного лука в тонком, хрустящем кляре. Эта простая, но очень популярная закуска идеально подходит для начала вечера в хорошей компании.",
      "Sweet rings of juicy onion in a thin, crispy batter. A simple but very popular starter — perfect to kick off the evening with good company."
    ]
  },
  "chicken-strips": {
    "academyId": 41,
    "image": "https://lh3.googleusercontent.com/d/14tDCUPZZSHSEhpMFTiK1U7TZtcP_Mksu",
    "ingredients": [
      "Куриное филе, мука, яйцо, масло растительное, соль, перец",
      "Chicken fillet, flour, egg, vegetable oil, salt, pepper"
    ],
    "story": [
      "Нежнейшее куриное филе, нарезанное полосками и обжаренное в хрустящем кляре до золотистой корочки. Просто, сытно и очень вкусно. Идеально для детей и взрослых.",
      "Tender chicken fillet cut into strips and fried in a crispy batter until golden. Simple, filling and delicious — for kids and adults alike."
    ]
  },
  "gelato-scoop": {
    "academyId": 48,
    "image": "https://lh3.googleusercontent.com/d/1Z0yAOcyprG-u2wRV2jrR491hqaeqOCjo"
  },
  "espresso": {
    "academyId": 101,
    "image": "https://lh3.googleusercontent.com/d/1S9PdjJlaZsZEpVofBm62JIplAI-cDLXd",
    "ingredients": [
      "Кофейные зерна 'Юлиус Майнл 1862 Вена' (100% арабика), вода",
      "coffee beans 'Julius Meinl 1862 Vienna' (100% arabica), water"
    ],
    "story": [
      "Позвольте себе мгновение чистого кофейного удовольствия с нашим блендом 'Юлиус Майнл 1862 Вена'. Наш эспрессо — это концентрированный взрыв вкуса, плотный и бархатистый, как итальянский бархат.",
      "Treat yourself to a moment of pure coffee pleasure with our 'Julius Meinl 1862 Vienna' blend. A concentrated burst of flavor — rich and velvety."
    ]
  },
  "americano": {
    "academyId": 111,
    "image": "https://lh3.googleusercontent.com/d/18SbF5Fsjvw5lA27FVpsyb3pHJsGIEHmN",
    "ingredients": [
      "Эспрессо из зерен 'Юлиус Майнл 1862 Вена' (100% арабика), горячая вода",
      "espresso made with coffee beans 'Julius Meinl 1862 Vienna' (100% arabica), hot water"
    ],
    "story": [
      "Если вы предпочитаете более долгое свидание с кофе, наш американо на основе бленда 'Юлиус Майнл 1862 Вена' раскроет те же богатые ноты, что и эспрессо, но в более мягком и деликатном исполнении. Идеально для неспешного наслаждения.",
      "For a longer coffee moment: our Americano, based on the 'Julius Meinl 1862 Vienna' blend, keeps the same rich espresso notes but in a gentler, more delicate style."
    ]
  },
  "double-espresso": {
    "academyId": 102,
    "image": "https://lh3.googleusercontent.com/d/1HjcedeiKqSeZouAJDko4sxscvtapaFQh",
    "ingredients": [
      "Двойная порция кофейных зерен 'Юлиус Майнл 1862 Вена' (100% арабика), вода",
      "double shot coffee beans 'Julius Meinl 1862 Vienna' (100% arabica), water"
    ],
    "story": [
      "Когда одного эспрессо недостаточно, чтобы пробудить все чувства. Двойная порция насыщенности и глубины вкуса с нашим блендом 'Юлиус Майнл 1862 Вена' для истинных ценителей кофе, которые не согласны на компромиссы.",
      "When one espresso isn't enough. A double dose of intensity and depth from our 'Julius Meinl 1862 Vienna' blend — no compromises."
    ]
  },
  "flat-white": {
    "academyId": 103,
    "image": "https://lh3.googleusercontent.com/d/1YDFLGtxgkM9hgIdLef2gLVtQf7sMx46B",
    "ingredients": [
      "Эспрессо из зерен 'Юлиус Майнл 1862 Вена', молоко, микропена",
      "espresso made with coffee beans 'Julius Meinl 1862 Vienna', milk, microfoam"
    ],
    "story": [
      "Откройте для себя бархатную нежность. Идеальный баланс крепкого эспрессо из бленда 'Юлиус Майнл 1862 Вена' и шелковистого молока, увенчанный изящным рисунком. Это напиток, который обнимает, где кофе играет первую скрипку.",
      "Discover velvety tenderness: the perfect balance of strong espresso from our 'Julius Meinl 1862 Vienna' blend and silky milk, finished with latte art. Coffee leads the way."
    ]
  },
  "iced-cappuccino": {
    "academyId": 104,
    "image": "https://lh3.googleusercontent.com/d/1aDLK6neRLmLNvqO2Tm8bznoCcDDQzFu_",
    "ingredients": [
      "Эспрессо из зерен 'Юлиус Майнл 1862 Вена', молоко, лед",
      "espresso made with coffee beans 'Julius Meinl 1862 Vienna', milk, ice"
    ],
    "story": [
      "Ваш любимый капучино в освежающей летней версии. Бодрящий эспрессо из бленда 'Юлиус Майнл 1862 Вена', прохладное молоко и кубики льда — идеальный способ охладиться и взбодриться в жаркий день, не отказывая себе в удовольствии.",
      "Your favorite cappuccino in a refreshing summer version: bold espresso from our 'Julius Meinl 1862 Vienna' blend, cool milk and ice. The perfect way to chill and recharge."
    ]
  },
  "matcha-latte": {
    "academyId": 105,
    "image": "https://lh3.googleusercontent.com/d/17n5WDelIZyrjk4Fs0tl2VRajJijSOld2",
    "ingredients": [
      "Порошок матча, молоко, мед или сироп по желанию",
      "matcha powder, milk, honey or syrup optional"
    ],
    "story": [
      "Погрузитесь в гармонию японских традиций. Яркий, терпкий вкус чая матча смягчается нежностью взбитого молока, создавая напиток для умиротворения и мягкой, продолжительной энергии. Это медитация в чашке.",
      "A sip of Japanese harmony. Bright, slightly tart matcha softened by whipped milk — calming, with a gentle, lasting energy. Meditation in a cup."
    ]
  },
  "hot-chocolate": {
    "academyId": 106,
    "image": "https://lh3.googleusercontent.com/d/1Ys03hWkwuF1UOon5ZWDhPBSOdIl5lRho",
    "ingredients": [
      "Бельгийский шоколад, молоко, взбитые сливки",
      "Belgian chocolate, milk, whipped cream"
    ],
    "story": [
      "Чашка чистого уюта и счастья. Густой бельгийский шоколад со взбитыми сливками — это идеальное лекарство от любой хандры и лучший способ побаловать себя.",
      "A cup of pure comfort. Thick Belgian chocolate with whipped cream — the best way to treat yourself."
    ]
  },
  "latte": {
    "academyId": 107,
    "image": "https://lh3.googleusercontent.com/d/1JVpIuybTexyRBFTb4Q6ijwjgTIGbhGt-",
    "ingredients": [
      "Эспрессо из зерен 'Юлиус Майнл 1862 Вена', молоко, молочная пена",
      "espresso made with coffee beans 'Julius Meinl 1862 Vienna', milk, milk foam"
    ],
    "story": [
      "Классика кофейного мира в её самом нежном проявлении. Мягкий, сливочный вкус, где эспрессо из бленда 'Юлиус Майнл 1862 Вена' деликатно сочетается с большим количеством теплого молока. Идеальный выбор для мягкого начала дня или уютной паузы.",
      "The gentlest classic. Creamy latte where espresso from our 'Julius Meinl 1862 Vienna' blend meets plenty of warm milk. Perfect for a soft start or a cozy pause."
    ]
  },
  "oriental-coffee": {
    "academyId": 108,
    "image": "https://lh3.googleusercontent.com/d/1TdFWGSDQtgptkim8YN_78ETdJ53lCvc6",
    "ingredients": [
      "Молотый кофе из зерен 'Юлиус Майнл 1862 Вена', кардамон, вода, сахар по желанию",
      "ground coffee from beans 'Julius Meinl 1862 Vienna', cardamom, water, sugar optional"
    ],
    "story": [
      "Путешествие на Восток в каждой капле. Кофе из бленда 'Юлиус Майнл 1862 Вена', сваренный в джезве с добавлением кардамона, раскрывает пряный, насыщенный аромат и вековые традиции гостеприимства. Он густой, тягучий и заставляет замедлиться.",
      "A journey to the East in every drop. Coffee brewed in a cezve with cardamom — spicy, rich and aromatic. Thick and velvety, made to slow you down."
    ]
  },
  "cappuccino": {
    "academyId": 109,
    "image": "https://lh3.googleusercontent.com/d/1Rf2ZVQcoO3819orhrKwLHcT6jeRmd55i",
    "ingredients": [
      "Эспрессо из зерен 'Юлиус Майнл 1862 Вена', молоко, плотная молочная пена",
      "espresso made with coffee beans 'Julius Meinl 1862 Vienna', milk, thick milk foam"
    ],
    "story": [
      "Совершенство в простоте. Равные части эспрессо из бленда 'Юлиус Майнл 1862 Вена', горячего молока и плотной, воздушной пенки создают гармоничный и всеми любимый вкус. Это как теплое одеяло в чашке.",
      "Perfection in simplicity. Espresso, hot milk and a dense, airy foam create the harmony everyone loves — like a warm blanket in a cup."
    ]
  },
  "cocoa": {
    "academyId": 110,
    "image": "https://lh3.googleusercontent.com/d/1BWnux92Uhh8OEYZ9NLkuUBsyg_tMm9Iu",
    "ingredients": [
      "Какао-порошок, молоко, взбитые сливки по желанию",
      "cocoa-powder, milk, whipped cream optional"
    ],
    "story": [
      "Нежное и согревающее какао со взбитыми сливками — это идеальное напоминание о детстве и способ побаловать себя в любой момент. Легкий и приятный вкус для истинного уюта.",
      "Soft, warming cocoa with whipped cream — a sweet reminder of childhood and instant comfort."
    ]
  },
  "menu-002": {
    "academyId": 402,
    "image": "https://lh3.googleusercontent.com/d/1jmigvaL7xxGtUbUE4KRLhesf17saA_s6",
    "story": [
      "Ощутите вкус итальянской 'дольче вита'! Легкое, ароматное просекко с тонами спелых груш, яблок и белых цветов. Создано для наслаждения каждым моментом и беззаботных разговоров.",
      "Taste the Italian dolce vita. Light, aromatic Prosecco with ripe pear, apple and white flowers — made for carefree moments."
    ]
  },
  "menu-005": {
    "academyId": 403,
    "image": "https://lh3.googleusercontent.com/d/1xvq8rDLas7Wrxuhi0qcXOE3QN8ZQJ7Cg",
    "story": [
      "Французская элегантность и утонченность. Этот креман обладает сложным ароматом с нотами бриоши, цитрусовых и миндаля, и тонкой, долгой игрой пузырьков. Шампанское качество по доступной цене.",
      "French elegance and finesse. Notes of brioche, citrus and almond with fine, long-lasting bubbles — champagne-like quality at a friendly price."
    ]
  },
  "menu-006": {
    "academyId": 404,
    "image": "https://lh3.googleusercontent.com/d/1n5DIiAJKUBip-k9xEtZhKcph2OvGPOa9",
    "story": [
      "Настоящее сокровище из Шампани. Вино высшей категории Гран Крю, которое поражает своей глубиной, минеральностью и изысканным вкусом с нотами выпечки, яблок и цитрусовых. Для самых особенных моментов.",
      "A true Champagne treasure. Grand Cru with depth, minerality and refined notes of pastry, apples and citrus — for the most special moments."
    ]
  },
  "menu-007": {
    "academyId": 501,
    "image": "https://lh3.googleusercontent.com/d/1liHpRtsDMizQENxU3OAE0tCdZMBIKT2D",
    "story": [
      "Солнечное Шардоне с юга России. В его аромате ноты спелых яблок, груши и легкие ванильные оттенки. Вкус — мягкий, сбалансированный и очень гастрономичный. Прекрасно сочетается с рыбой, птицей и сливочными соусами.",
      "Sunny Chardonnay from southern Russia: ripe apple and pear with a hint of vanilla. Soft, balanced and very food-friendly — great with fish, poultry and creamy sauces."
    ]
  },
  "menu-008": {
    "academyId": 505,
    "image": "https://lh3.googleusercontent.com/d/148_1MmIlZjBBL5zeEQG-xO58L6NZQ3uZ",
    "story": [
      "Легкое и освежающее, как итальянское утро. Это Пино Гриджо обладает деликатным ароматом груши, зеленых яблок и белых цветов. Отличный выбор для легких закусок, салатов и хорошей компании.",
      "Light and refreshing like an Italian morning. Delicate pear, green apple and white flowers — perfect for appetizers, salads and good company."
    ]
  },
  "menu-023": {
    "academyId": 701,
    "image": "https://lh3.googleusercontent.com/d/1pyEz1-xVho7wzUxDUeT-A10mWpw1JqbL",
    "story": [
      "Яркий и живой коньяк с ароматами весенних цветов и спелых фруктов. Прекрасный дижестив, который оставляет долгое, приятное и согревающее послевкусие. Почувствуйте себя императором!",
      "Bright and lively cognac with spring flowers and ripe fruit. A wonderful digestif with a long, warming finish — feel like an emperor."
    ]
  },
  "menu-024": {
    "academyId": 703,
    "image": "https://lh3.googleusercontent.com/d/18xD_lTyEiRsdo5nzH1ZQoG_9ktMF-Vg7",
    "story": [
      "Богатый и многогранный коньяк с тонами спелого персика, жареного миндаля и жасмина. Его шелковистый вкус и долгое послевкусие подарят вам незабываемые моменты наслаждения.",
      "Rich and multifaceted: ripe peach, toasted almond and jasmine. Silky taste and a long finish for memorable moments."
    ]
  },
  "menu-026": {
    "academyId": 706,
    "image": "https://lh3.googleusercontent.com/d/1puxZGBtrecakOguQNx1q2pn3dAUs6jH4",
    "story": [
      "Гладкий и фруктовый коньяк, который очень легко пьется. Его свежий вкус с оттенками сливы, абрикоса и лимона делает его отличным выбором для знакомства с миром коньяка или для легкого дижестива.",
      "Smooth, fruity and easy-drinking. Fresh plum, apricot and lemon notes — a great first step into cognac or a light digestif."
    ]
  },
  "menu-027": {
    "academyId": 704,
    "image": "https://lh3.googleusercontent.com/d/1Rcj0OURQHBxJLeUOqFETzhH_SS6ULDsq",
    "story": [
      "Мягкий и элегантный коньяк с золотистым оттенком. Во вкусе преобладают ноты сухофруктов, сливы и легкие оттенки ванили. Идеальный баланс традиций и современности.",
      "Smooth and elegant with notes of dried fruit, plum and a touch of vanilla. A perfect balance of tradition and modern style."
    ]
  },
  "menu-030": {
    "academyId": 708,
    "image": "https://lh3.googleusercontent.com/d/1vbe34t9UzI18Su078hzBjCX3FnwDmFQ7",
    "story": [
      "Душа Армении в каждом глотке. Пятилетний Арарат обладает теплым ароматом сливы, персика и тонким оттенком черной смородины. Мягкий, согревающий и очень душевный напиток.",
      "The soul of Armenia. Warm aromas of plum and peach with a subtle blackcurrant touch — smooth, warming and heartfelt."
    ]
  },
  "menu-036": {
    "academyId": 804,
    "image": "https://lh3.googleusercontent.com/d/1srRFnvaosI7m_hPI8HM4DwbGup1WJ9Ti",
    "story": [
      "Невероятно гладкий и мягкий ирландский виски. Тройная дистилляция придает ему легкий цветочный аромат с пряными и ореховыми нотками. Легко пьется и легко любит. Идеален в чистом виде или с яблочным соком.",
      "Incredibly smooth Irish whisky. Triple distillation brings a light floral aroma with spicy and nutty notes — great neat or with apple juice."
    ]
  },
  "menu-037": {
    "academyId": 805,
    "image": "https://lh3.googleusercontent.com/d/1xHtbKvCE7RNpK26m3k51bP-Id7Dkrd9R",
    "story": [
      "Сбалансированный и мягкий скотч с нотами меда, вереска и цветов. Послевкусие — легкое и дымное. Универсальный и очень питкий выбор на любой случай.",
      "Balanced Scotch with honey, heather and floral notes, plus a light smoky finish. Universal and very drinkable."
    ]
  },
  "menu-038": {
    "academyId": 807,
    "image": "https://lh3.googleusercontent.com/d/18OHmxpDD3W6K9yqkTz6XmgT-Jyrs6QRX",
    "story": [
      "Богатый и сложный виски с 12-летней выдержкой. В его вкусе переплетаются ноты меда, ирисок, сочных цитрусовых и легкой дымки. Долгое и согревающее послевкусие. Идеален для неспешной дегустации.",
      "Richer 12-year Scotch: honey, toffee, juicy citrus and a light smokiness. Long warming finish — best enjoyed slowly."
    ]
  },
  "menu-039": {
    "academyId": 803,
    "image": "https://lh3.googleusercontent.com/d/1dtTEelUVbAoKP3gvjqT2LbBUBixWWtU0",
    "story": [
      "Мягкий и сладкий бурбон ручной работы. Вместо ржи в нем используется озимая пшеница, что придает ему особую мягкость. Его отличают ноты карамели, ванили и меда. Каждый глоток — как теплое объятие.",
      "Handmade, smooth and sweet bourbon. Winter wheat gives extra softness; caramel, vanilla and honey — every sip feels like a warm hug."
    ]
  },
  "menu-042": {
    "academyId": 806,
    "image": "https://lh3.googleusercontent.com/d/1nxdR1Rjz-BK9ZuAkIKahZ9572x7vC89L",
    "story": [
      "Легенда из Теннесси. Его уникальный мягкий вкус с нотами карамели, ванили и легкой дымки знаком каждому. Настоящий американский дух в вашем стакане.",
      "A Tennessee legend. Signature smooth taste with caramel, vanilla and a hint of smoke — pure American spirit in your glass."
    ]
  },
  "menu-043": {
    "academyId": 809,
    "image": "https://lh3.googleusercontent.com/d/19SNfuG_fU7htzl6PvJAeiRLeddXwB_Ab",
    "story": [
      "Самый продаваемый бурбон в мире. Его мягкий, сладковатый вкус с нотами ванили и дуба знаком миллионам. Надежный, понятный и дружелюбный выбор для любого случая.",
      "The world’s best-selling bourbon. Smooth, slightly sweet with vanilla and oak — reliable and easy-going."
    ]
  },
  "menu-044": {
    "academyId": 810,
    "image": "https://lh3.googleusercontent.com/d/1foIfdwoKQCZFP2qRUdx4Hp0566eYc-zg",
    "story": [
      "Смелый и прямолинейный скотч с ярким фруктовым характером и нотками поджаренного зерна. Легко пьется и отлично подходит для шумной компании и веселых коктейлей, например, с колой.",
      "Bold, straightforward Scotch with a bright fruity character and toasted-grain notes. Great for a loud group and fun cocktails (try with cola)."
    ]
  },
  "menu-047": {
    "academyId": 903,
    "image": "https://lh3.googleusercontent.com/d/1TksyOH1YyRPrGVtz9rCrSMAfRysXpZ9D",
    "story": [
      "Благородная водка с безупречно мягким и гармоничным вкусом. Каждая бутылка украшена маленькой металлической рыбкой белугой, прикрепленной вручную. Символ роскоши и качества.",
      "Noble vodka with flawless softness and harmony. Each bottle is finished with a hand-attached beluga fish — a symbol of luxury and quality."
    ]
  },
  "menu-048": {
    "academyId": 902,
    "image": "https://lh3.googleusercontent.com/d/1RHFVZCvVc_U1P805uZCvke4ZsPBBa9vW",
    "story": [
      "Шедевр водочного искусства. Ограниченная серия с уникальным, невероятно гладким вкусом. Идеальный выбор для самых требовательных ценителей и особых случаев.",
      "A masterpiece of vodka craft. Limited edition with a uniquely smooth taste — for special occasions and demanding palates."
    ]
  },
  "menu-049": {
    "academyId": 906,
    "image": "https://lh3.googleusercontent.com/d/1yGMm9_EgrI3TSeKftwoxL8DdR_8mrNsy",
    "story": [
      "Французский шик и непревзойденное качество. Эта водка из отборной озимой пшеницы обладает невероятно гладким, округлым вкусом с легким миндальным послевкусием. Идеальна для коктейля 'Драй Мартини'.",
      "French chic and top quality. Made from winter wheat, with an incredibly smooth, rounded taste and a light almond finish — perfect for a Dry Martini."
    ]
  },
  "menu-050": {
    "academyId": 904,
    "image": "https://lh3.googleusercontent.com/d/1hP2QGXcLhOe5B1w4t8cOijneKQA4lWhi",
    "story": [
      "Поэзия в каждой капле. Эта водка отличается кристальной чистотой и легким, изящным вкусом с миндальными нотками. Современная классика для ценителей прекрасного.",
      "Poetry in every drop. Crystal-clear with a light elegant taste and almond notes — a modern classic for those who appreciate the finer things."
    ]
  },
  "menu-052": {
    "academyId": 1301,
    "image": "https://lh3.googleusercontent.com/d/1goT8yxyKTGqDHJ3pVMF5TXy3cfUSmxNe",
    "story": [
      "Классический сухой джин с ярким ароматом можжевельника, кориандра и цитрусовых. Отличная российская интерпретация лондонского стиля, идеальная для классического 'Джин-тоника'.",
      "Classic dry gin with bright juniper, coriander and citrus. A great Russian take on London style — perfect for a Gin & Tonic."
    ]
  },
  "menu-053": {
    "academyId": 1302,
    "image": "https://lh3.googleusercontent.com/d/1zf3FPtPsvP4q4Jh8wGDHC2VpYnFGE6Lv",
    "story": [
      "Изысканный джин в знаменитой голубой бутылке. Десять отобранных по всему миру растительных компонентов создают сложный, сбалансированный и очень мягкий вкус. Идеален для 'Джин-тоника' с долькой лайма.",
      "Refined gin in the famous blue bottle. Ten botanicals create a complex, balanced, very smooth taste — perfect with tonic and lime."
    ]
  },
  "menu-055": {
    "academyId": 1201,
    "image": "https://lh3.googleusercontent.com/d/1j80DsvVh6gRfqwwPdOrtyzaQZDF4bCVt",
    "story": [
      "Пряный и мягкий ромовый напиток с душой пирата. Выдержка в обожженных дубовых бочках придает ему ноты ванили, корицы и карамели. Отлично сочетается с колой и имбирным элем.",
      "Spiced, smooth rum drink with a pirate soul. Aged in charred oak brings vanilla, cinnamon and caramel — great with cola or ginger ale."
    ]
  },
  "menu-059": {
    "academyId": 1101,
    "image": "https://lh3.googleusercontent.com/d/1GMw0fyLueK0Ht4Rvu3VuWpy07A4HWE5V",
    "story": [
      "Чистый и свежий вкус голубой агавы с нотками цитрусовых и зеленого перца. Эта молодая, невыдержанная текила идеально подходит для шотов и классической 'Маргариты'.",
      "Clean, fresh blue-agave taste with citrus and green-pepper notes. Perfect for shots and the classic Margarita."
    ]
  },
  "menu-061": {
    "academyId": 1104,
    "image": "https://lh3.googleusercontent.com/d/1stMOmY4ubw8vwouufO1wMCm5Az1WezSV",
    "story": [
      "Легендарный немецкий ликер, настоянный на 56 травах, кореньях и фруктах. Его сложный, горьковато-сладкий вкус лучше всего раскрывается в ледяном шоте. Бодрит дух и тело.",
      "Legendary German herbal liqueur infused with 56 herbs, roots and fruits. Best enjoyed as an ice-cold shot — it wakes up body and spirit."
    ]
  },
  "menu-062": {
    "academyId": 1001,
    "image": "https://lh3.googleusercontent.com/d/1RAgFYJiuEIlkH1ryT0fe2feTPdwx47I1",
    "story": [
      "Солнечный поцелуй Италии! Яркий, сладкий и невероятно ароматный ликер, который подается ледяным после еды как дижестив. Прекрасно освежает и улучшает пищеварение.",
      "A sunny kiss from Italy! Bright, sweet and intensely aromatic, served ice-cold after a meal as a digestif. Refreshing and great for digestion."
    ]
  },
  "menu-063": {
    "academyId": 1002,
    "image": "https://lh3.googleusercontent.com/d/1npO3kthQklpKegK485gAtQ435KZO7COR",
    "story": [
      "Знаменитый итальянский аперитив с уникальным горьковато-сладким вкусом и ярким оранжевым цветом. Идеальный напиток для начала вечера, который пробуждает аппетит и создает легкое, солнечное настроение.",
      "The famous Italian aperitif with a bittersweet taste and vibrant orange color. The perfect start to the evening — light, sunny and appetite-awakening."
    ]
  },
  "menu-064": {
    "academyId": 1006,
    "image": "https://lh3.googleusercontent.com/d/1kWonr0Rv573y3T-i-atsyanXRUkz9GHX",
    "story": [
      "Сладкий итальянский ликер с характерным ароматом горького миндаля и марципана. Прекрасно сочетается с кофе, десертами и создает уютную, согревающую атмосферу.",
      "Sweet Italian liqueur with bitter almond and marzipan aroma. Lovely with coffee and desserts, creating a cozy, warming mood."
    ]
  },
  "menu-065": {
    "academyId": 1003,
    "image": "https://lh3.googleusercontent.com/d/1HfpKLnuqVwEupIb2KVx7Gze-9lTa3pl_",
    "story": [
      "Глубокий и насыщенный вкус свежеобжаренных кофейных зерен с легкой сладостью. Этот ликер — идеальное дополнение к десертам или основа для кофейных коктейлей, таких как 'Эспрессо Мартини'.",
      "Deep, rich taste of freshly roasted coffee beans with gentle sweetness. Perfect with desserts or in coffee cocktails like an Espresso Martini."
    ]
  },
  "menu-066": {
    "academyId": 1004,
    "image": "https://lh3.googleusercontent.com/d/1zdmbms9N2Nhu5vQ9RYimpb3kNrGhKvC7",
    "story": [
      "Икона итальянского стиля. Ярко-красный биттер с неповторимым горьким вкусом трав и цитрусовых. Ключевой ингредиент культовых коктейлей 'Негрони' и 'Американо'. Для тех, кто не боится горечи.",
      "An icon of Italian style. Bright red bitter with unmistakable herbal-citrus bitterness — the heart of Negroni and Americano."
    ]
  },
  "menu-067": {
    "academyId": 1007,
    "image": "https://lh3.googleusercontent.com/d/1RZHSXznRnys9bMLQEchBBOq5y-MFPtjF",
    "story": [
      "Кристально чистый апельсиновый ликер из Франции. Идеальный баланс сладких и горьких апельсиновых корок придает ему богатый и сложный вкус. Сердце многих знаменитых коктейлей, таких как 'Маргарита' и 'Космополитен'.",
      "Crystal-clear orange liqueur from France. Perfect balance of sweet and bitter orange peels — the heart of Margaritas and Cosmopolitans."
    ]
  },
  "menu-068": {
    "academyId": 1008,
    "image": "https://lh3.googleusercontent.com/d/1n8gyGen4HfotJxAEE_Zcd3NFEB0BcAe-",
    "story": [
      "Итальянский ликер с ярким и сладким анисовым вкусом. Его часто поджигают перед употреблением, чтобы раскрыть аромат. Напиток с характером и ритуалом.",
      "Italian liqueur with a bright, sweet anise flavor. Often served flaming to open the aroma — a drink with character and ritual."
    ]
  },
  "menu-070": {
    "academyId": 1601,
    "image": "https://lh3.googleusercontent.com/d/1daN-tDjQ0uKjxpJNgl05TyTbmzE8pt1x",
    "story": [
      "Безупречно сваренное светлое пиво, элегантное и насыщенное пузырьками, играющими в вашем бокале. Легкое, игристое и немного хмельное, изготовленное из лучшего сорта хмеля «Халлертау Перле». Натуральное и нефильтрованное, оно представляет собой неповторимую классику пивоварни «Brauplatz».",
      "Perfectly brewed light beer, elegant and lively with bubbles in your glass. Light, sparkling and slightly hoppy, made with Hallertau Perle hops. Natural and unfiltered — a Brauplatz classic."
    ]
  },
  "menu-071": {
    "academyId": 1602,
    "image": "https://lh3.googleusercontent.com/d/1HHj5VjctIV2tEO1YQ1PxgO9hFC-6LmLY",
    "story": [
      "Душа этого освежающего Баварского напитка в дрожжах верхового брожения, что формирует его непревзойденный вкус: острый, легкий и немного фруктовый. Отсутствие фильтрации позволяет сохранить в пиве натуральный вкус наряду с витаминами, минералами и микроэлементами.",
      "The soul of this refreshing Bavarian beer is top-fermenting yeast, giving it a tangy, light, slightly fruity character. Unfiltered brewing keeps its natural taste and microelements."
    ]
  },
  "menu-072": {
    "academyId": 1603,
    "image": "https://lh3.googleusercontent.com/d/1bDI3sPKuSRdxLCEUkkT1DNAS3OZuY14I",
    "story": [
      "Мюнхенский деликатес. Насыщенное пиво с темно-коричневым оттенком, отчетливым вкусом солода, легкой горчинкой и тонкими нотами карамели, орехов и цуката.",
      "A Munich delicacy: rich dark-brown beer with pronounced malt flavor, gentle bitterness and subtle notes of caramel, nuts and candied fruit."
    ]
  },
  "menu-074": {
    "academyId": 1606,
    "image": "https://lh3.googleusercontent.com/d/1WpUsGFe7VyD9AzPSOggfbXpUjZpvGlin",
    "story": [
      "Классический российский лагер с чистым, сбалансированным вкусом и легкой хмелевой горчинкой. Отличный выбор для любителей традиционного светлого пива.",
      "Classic Russian lager with a clean, balanced taste and light hop bitterness — a great pick for traditional light beer lovers."
    ]
  },
  "menu-075": {
    "academyId": 1607,
    "image": "https://lh3.googleusercontent.com/d/15cQyNrT4JvYDxaR-RIvZUGLIZJe2ta6v",
    "story": [
      "Освежающее бельгийское пшеничное пиво с нотками кориандра и апельсиновой цедры. Его легкий, пряный и слегка мутный вид идеально утоляет жажду и переносит в уютное бельгийское кафе.",
      "Refreshing Belgian wheat beer with notes of coriander and orange zest. Light, spicy and hazy — like a cozy Belgian café in a glass."
    ]
  },
  "menu-076": {
    "academyId": 1605,
    "image": "https://lh3.googleusercontent.com/d/1CjpeNbUDD7YdaLfnriuKGIXltMGhF4MX",
    "story": [
      "Элегантный бельгийский лагер с богатой историей. Его освежающий вкус с легкой горчинкой и солодовыми нотками узнаваем во всем мире. Классика, которая никогда не подводит.",
      "Elegant Belgian lager with a rich history. Refreshing malt notes and a light bitterness — a worldwide classic that never lets you down."
    ]
  },
  "menu-077": {
    "academyId": 1608,
    "image": "https://lh3.googleusercontent.com/d/1FzYonBtaQcdtBUGXfTkjrZHy_z36ULkG",
    "story": [
      "Богатый и согревающий темный эль в бельгийском стиле. В его вкусе вы найдете ноты карамели, изюма, инжира и специй. Пиво для неспешного наслаждения и глубоких размышлений.",
      "Rich and warming dark Belgian-style ale. Caramel, raisin, fig and spice notes — for slow sipping and deep thoughts."
    ]
  },
  "menu-078": {
    "academyId": 1609,
    "image": "https://lh3.googleusercontent.com/d/1DupDSHlzhl0JraJAXPl7UIFK8gNXBDI9",
    "story": [
      "Полный вкус классического американского лагера без алкоголя. Легкое, освежающее и чистое — для тех, кто хочет наслаждаться пивом в любой ситуации.",
      "Full flavor of a classic American lager — without alcohol. Light, refreshing and clean for any situation."
    ]
  },
  "milkshake": {
    "academyId": 302,
    "image": "https://lh3.googleusercontent.com/d/1Ewx_rK8EhwR-q3kQBZLcChwu56nSX1G_",
    "example": true
  },
  "fresh-juice": {
    "academyId": 305,
    "image": "https://lh3.googleusercontent.com/d/1MrmoGom8mpd8xL5BPQuDhTG-mcmlBH11",
    "example": true
  },
  "leaf-tea": {
    "academyId": 202,
    "image": "https://lh3.googleusercontent.com/d/1O2jp84QB_DBynA-Ug4WoC6cSrICS8rxI",
    "example": true
  }
};
