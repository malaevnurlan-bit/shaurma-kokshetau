/* Меню и цены. Меняйте только этот файл, чтобы обновить меню. */
window.MENU = [
  {
    id: "shaurma",
    title: "Шаурма",
    emoji: "🌯",
    addons: [
      { id: "cheese", name: "Сыр", price: 100 },
      { id: "sauce", name: "Острый соус", price: 150 },
      { id: "double", name: "Двойное мясо", price: 500 },
      { id: "no-onion", name: "Без лука", price: 0 }
    ],
    items: [
      { id: "sh-chicken", name: "Шаурма с курицей", description: "Нежная курица и свежие овощи", price: 1500 },
      { id: "sh-beef", name: "Шаурма с говядиной", description: "Сочная говядина и свежие овощи", price: 1800 }
    ]
  },
  {
    id: "snacks",
    title: "Закуски",
    emoji: "🍔",
    items: [
      { id: "burger", name: "Бургер", description: "Сытный бургер с сочной котлетой", price: 1400 },
      { id: "shashlik", name: "Шашлык из баранины", description: "Ароматный шашлык на углях", price: 2500 },
      { id: "baursaki", name: "Бауырсаки", description: "Тёплые пышные лепёшки", price: 700 }
    ]
  },
  {
    id: "drinks",
    title: "Напитки",
    emoji: "🥤",
    items: [
      { id: "airan", name: "Айран", description: "Освежающий напиток", price: 400 },
      { id: "tea", name: "Чай", description: "Горячий и ароматный", price: 300 },
      { id: "kompot", name: "Компот", description: "Фруктовый, как дома", price: 350 }
    ]
  }
];
