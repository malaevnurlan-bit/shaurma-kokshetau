/* Меню и цены. Меняйте только этот файл, чтобы обновить меню. */
window.MENU = [
  {
    id: "shaurma",
    title: "Шаурма",
    titleKk: "Шаурма",
    emoji: "🌯",
    addonsTitle: "Добавки к шаурме",
    addonsTitleKk: "Шаурмаға қосымшалар",
    addons: [
      { id: "cheese", name: "Сыр", nameKk: "Ірімшік", price: 100 },
      { id: "sauce", name: "Острый соус", nameKk: "Ащы тұздық", price: 150 },
      { id: "double", name: "Двойное мясо", nameKk: "Қос ет", price: 500 },
      { id: "no-onion", name: "Без лука", nameKk: "Пиязсыз", price: 0 }
    ],
    items: [
      { id: "sh-chicken", name: "Шаурма с курицей", nameKk: "Тауық еті бар шаурма", description: "Нежная курица и свежие овощи", descriptionKk: "Нәзік тауық еті мен жаңа көкөністер", price: 1500, photo: "images/sh-chicken.jpg" },
      { id: "sh-beef", name: "Шаурма с говядиной", nameKk: "Сиыр еті бар шаурма", description: "Сочная говядина и свежие овощи", descriptionKk: "Шырынды сиыр еті мен жаңа көкөністер", price: 1800, photo: "images/sh-beef.jpg" }
    ]
  },
  {
    id: "snacks",
    title: "Закуски",
    titleKk: "Тіскебасарлар",
    emoji: "🍔",
    items: [
      { id: "burger", name: "Бургер", nameKk: "Бургер", description: "Сытный бургер с сочной котлетой", descriptionKk: "Шырынды котлеті бар тойымды бургер", price: 1400, photo: "images/burger.jpg" },
      { id: "shashlik", name: "Шашлык из баранины", nameKk: "Қой етінен кәуап", description: "Ароматный шашлык на углях", descriptionKk: "Көмірде пісірілген хош иісті кәуап", price: 2500, photo: "images/shashlik.jpg" },
      { id: "baursaki", name: "Бауырсаки", nameKk: "Бауырсақ", description: "Тёплые пышные лепёшки", descriptionKk: "Жылы, жұмсақ бауырсақтар", price: 700, photo: "images/baursaki.jpg" }
    ]
  },
  {
    id: "drinks",
    title: "Напитки",
    titleKk: "Сусындар",
    emoji: "🥤",
    items: [
      { id: "airan", name: "Айран", nameKk: "Айран", description: "Освежающий напиток", descriptionKk: "Сергітетін сусын", price: 400, photo: "images/airan.jpg" },
      { id: "tea", name: "Чай", nameKk: "Шай", description: "Горячий и ароматный", descriptionKk: "Ыстық әрі хош иісті", price: 300, photo: "images/tea.jpg" },
      { id: "kompot", name: "Компот", nameKk: "Компот", description: "Фруктовый, как дома", descriptionKk: "Үйдегідей жеміс компоты", price: 350, photo: "images/kompot.jpg" }
    ]
  }
];
