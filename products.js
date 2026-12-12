/* ==========================================================================
   food.asi — каталог товаров
   --------------------------------------------------------------------------
   Как редактировать:
   • Цена/единица: правьте поле options у нужного товара.
   • Фото: впишите в поле image прямую ссылку на картинку (https://...)
     или имя файла из папки assets/images/. Если фото нет (пустая строка) —
     рамка с фото у товара не показывается.
   • Цена "уточнить": o(0, "кг", "", false, true) — вместо цены кнопка WhatsApp.
   • Новый товар: скопируйте любую строку p(...) и измените значения.
   • from: true — цена показывается как «от ...».
   Единицы: "кг" (шаг 0,5), "шт", "порция", "200 г", "банка" (шаг 1).
   ========================================================================== */

window.WHATSAPP_NUMBER = "77471892548";

window.CATEGORIES = [
  { id: "sety",     name: "Сеты",                     emoji: "🎁", tone: ["#F7E6C4", "#E8C98A"] },
  { id: "manty",    name: "Манты и хошаны",           emoji: "🥟", tone: ["#F6E7CC", "#E8CFA4"] },
  { id: "pelmeni",  name: "Пельмени",                 emoji: "🍥", tone: ["#F1E6D6", "#DCC7A8"] },
  { id: "samsy",    name: "Самсы и выпечка",          emoji: "🥐", tone: ["#F4E1BF", "#E2BF88"] },
  { id: "vareniki", name: "Вареники",                 emoji: "🥟", tone: ["#EFE6D2", "#D8CCA6"] },
  { id: "nacional", name: "Национальная кухня",       emoji: "🍲", tone: ["#F2DFC6", "#DDB98F"] },
  { id: "bliny",    name: "Блины и тесто",            emoji: "🥞", tone: ["#F7EAD3", "#EBCF9F"] },
  { id: "myaso",    name: "Мясные полуфабрикаты",     emoji: "🍖", tone: ["#EFDAC8", "#D6AF92"] },
  { id: "ovoshi",   name: "Овощные котлеты",          emoji: "🥦", tone: ["#E9EBD3", "#C9CF9E"] },
  { id: "salaty",   name: "Салаты",                   emoji: "🥗", tone: ["#E7EBD6", "#BFC995"] },
  { id: "pirogi",   name: "Выпечка и пироги",         emoji: "🥧", tone: ["#F5E3C8", "#E3BD8A"] },
  { id: "goryachee", name: "Горячие блюда",            emoji: "🍗", tone: ["#F2DDC4", "#DDB48A"] },
  { id: "zakuski",  name: "Закуски",                  emoji: "🥪", tone: ["#F4E8D2", "#E2C99B"] },
  { id: "sousy",    name: "Соусы и молочные продукты", emoji: "🥛", tone: ["#F5EFE2", "#E1D5BC"] }
];

/* o(цена, единица, [подпись], [от]) — вариант покупки */
function o(price, unit, label, from, ask) {
  return { price: price, unit: unit, label: label || "", from: !!from, ask: !!ask };
}
/* p(id, категория, название, описание, фото, варианты) */
function p(id, cat, name, desc, image, options) {
  return { id: id, cat: cat, name: name, desc: desc, image: image || "", options: options };
}


window.PRODUCTS = [

  /* ---------- СЕТЫ ---------- */
  p("set-plov", "sety", "Сет: плов, голень, баурсаки, самсы, лепёшки, мясной салат, сметанник", "", "set-plov.jpg",
    [o(24000, "сет", "на 6 человек"), o(32000, "сет", "на 8 человек")]),
  p("set-manty", "sety", "Сет: манты, чебуреки, баурсаки, самсы, лепёшки, фунчоза, сметанник", "", "set-manty.jpg",
    [o(24000, "сет", "на 6 человек"), o(32000, "сет", "на 8 человек")]),
  p("set-10", "sety", "Сет на 10 человек", "", "set-10.jpg",
    [o(40000, "сет")]),

  /* ---------- МАНТЫ И ХОШАНЫ ---------- */
  p("manty-myaso-luk", "manty", "Манты мясо + лук", "", "manty-myaso-luk.jpg",
    [o(5000, "кг"), o(350, "шт")]),
  p("manty-myaso-tykva", "manty", "Манты мясо + тыква", "", "manty-myaso-tykva.jpg",
    [o(4000, "кг"), o(350, "шт")]),
  p("manty-drozh-luk", "manty", "Манты дрожжевые мясо + лук", "", "",
    [o(4000, "кг")]),
  p("manty-drozh-dzhusai", "manty", "Манты дрожжевые джусай + мясо", "", "manty-drozh.jpg",
    [o(4000, "кг")]),
  p("hoshan", "manty", "Хошан", "", "hoshan.jpg",
    [o(350, "шт")]),
  p("manty-frozen", "manty", "Замороженные манты с мясом", "", "manty-frozen.jpg",
    [o(5000, "кг")]),

  /* ---------- ПЕЛЬМЕНИ ---------- */
  p("pelmeni-melkie", "pelmeni", "Пельмени мелкие", "", "",
    [o(3500, "кг")]),
  p("pelmeni-srednie", "pelmeni", "Пельмени средние", "", "",
    [o(3700, "кг")]),
  p("pelmeni-krupnye", "pelmeni", "Пельмени крупные", "", "",
    [o(3800, "кг")]),
  p("pelmeni-rublenye", "pelmeni", "Пельмени из рубленого мяса", "", "",
    [o(4500, "кг")]),
  p("pelmeni-klever", "pelmeni", "Пельмени с клевером", "", "",
    [o(3000, "кг")]),
  p("zhuvava", "pelmeni", "Жувава", "", "",
    [o(3600, "кг"), o(3800, "кг")]),

  /* ---------- САМСЫ И ВЫПЕЧКА ---------- */
  p("samsy", "samsy", "Самсы", "", "samsy.jpg",
    [o(300, "шт"), o(330, "шт"), o(350, "шт"), o(400, "шт")]),
  p("sanza", "samsy", "Санза", "", "sanza.jpg",
    [o(600, "шт")]),
  p("goshnan", "samsy", "Гошнан", "", "goshnan.jpg",
    [o(1000, "шт"), o(2000, "шт")]),
  p("chebureki", "samsy", "Чебуреки", "", "chebureki.jpg",
    [o(350, "шт"), o(450, "шт"), o(3000, "кг")]),
  p("baursaki", "samsy", "Баурсаки", "", "",
    [o(2200, "кг")]),
  p("katlama", "samsy", "Катлама", "", "",
    [o(1000, "шт"), o(1200, "шт")]),
  p("zhuta", "samsy", "Жута", "", "zhuta.jpg",
    [o(800, "шт"), o(1000, "шт")]),
  p("samsy-frozen", "samsy", "Замороженные самсы", "", "samsy-frozen.jpg",
    [o(350, "шт")]),
  p("bulochki", "samsy", "Булочки (шоколадные, сгущёнка)", "", "bulochki.jpg",
    [o(350, "шт")]),
  p("pizza", "samsy", "Пицца", "", "pizza.jpg",
    [o(3000, "шт", "", true)]),

  /* ---------- ВАРЕНИКИ ---------- */
  p("vareniki-tvorog", "vareniki", "Вареники с творогом", "", "vareniki.jpg",
    [o(2600, "кг")]),
  p("vareniki-brynza", "vareniki", "Вареники с брынзой", "", "",
    [o(2800, "кг")]),
  p("vareniki-kartoshka", "vareniki", "Вареники с картошкой", "", "",
    [o(2200, "кг")]),

  /* ---------- НАЦИОНАЛЬНАЯ КУХНЯ ---------- */
  p("hinkali", "nacional", "Хинкали", "", "",
    [o(3700, "кг")]),
  p("lagman", "nacional", "Лагман", "", "",
    [o(1400, "порция")]),
  p("lazhzhan", "nacional", "Лазжан", "", "",
    [o(1000, "200 г")]),
  p("dolma", "nacional", "Долма", "", "",
    [o(5500, "кг")]),
  p("pachak-sai", "nacional", "Пачак сай", "", "",
    [o(4000, "кг")]),
  p("kerin-sai", "nacional", "Керин сай", "", "",
    [o(3500, "кг")]),
  p("ashlyanfu", "nacional", "Ашлянфу", "", "ashlyanfu.jpg",
    [o(5000, "порция")]),

  /* ---------- БЛИНЫ И ТЕСТО ---------- */
  p("bliny", "bliny", "Блины", "", "bliny.jpg",
    [o(2200, "кг", "", true)]),
  p("testo-lyuboe", "bliny", "Тесто любое", "", "",
    [o(1400, "0,5 кг")]),
  p("testo-sloenoe", "bliny", "Слоёное тесто", "", "",
    [o(1800, "0,5 кг", "0,5 кг"), o(2500, "1 кг", "1 кг")]),

  /* ---------- МЯСНЫЕ ПОЛУФАБРИКАТЫ ---------- */
  p("kotlety", "myaso", "Котлеты", "", "",
    [o(4800, "кг")]),
  p("frikadelki", "myaso", "Фрикадельки", "", "",
    [o(5000, "кг")]),
  p("tefteli", "myaso", "Тефтели", "", "",
    [o(4800, "кг")]),
  p("perchiki", "myaso", "Перчики", "", "",
    [o(4800, "кг")]),

  /* ---------- ОВОЩНЫЕ КОТЛЕТЫ ---------- */
  p("ovoshnye-kotlety", "ovoshi", "Овощные котлеты", "", "",
    [o(4000, "кг")]),
  p("brokkoli-syr", "ovoshi", "Брокколи с сыром", "", "",
    [o(3500, "кг")]),
  p("kabachok", "ovoshi", "Кабачковые котлеты", "", "",
    [o(3500, "кг")]),
  p("cvetnaya-kapusta", "ovoshi", "Котлеты из цветной капусты", "", "",
    [o(3500, "кг")]),

  /* ---------- САЛАТЫ ---------- */
  p("salaty", "salaty", "Салаты", "", "",
    [o(4500, "кг", "", true)]),
  p("opkya-esip", "salaty", "Опкя есип", "", "opkya.jpg",
    [o(4000, "кг"), o(17000, "кг")]),
  p("sal-goryachij", "salaty", "Горячий салат с крылышками", "", "goryachij-salat.jpg",
    [o(5000, "кг")]),
  p("sal-ananas", "salaty", "Салат с ананасами", "", "ananas.jpg",
    [o(6500, "кг")]),
  p("sal-grecheskij", "salaty", "Греческий салат", "", "grecheskij.jpg",
    [o(5000, "кг")]),
  p("sal-cezar", "salaty", "Цезарь с курицей", "", "cezar.jpg",
    [o(5000, "кг")]),
  p("sal-pekinskij", "salaty", "Пекинский салат", "", "pekinskij.jpg",
    [o(5000, "кг")]),
  p("sal-nezhnost", "salaty", "Салат «Нежность»", "", "nezhnost.jpg",
    [o(5000, "кг")]),
  p("sal-malibu", "salaty", "Салат «Малибу»", "", "malibu.jpg",
    [o(5000, "кг")]),
  p("sal-selyodka", "salaty", "Селёдка под шубой", "", "selyodka.jpg",
    [o(5000, "кг")]),
  p("sal-gnezdo", "salaty", "Гнездо глухаря", "", "gnezdo.jpg",
    [o(5000, "кг")]),

  /* ---------- ВЫПЕЧКА И ПИРОГИ ---------- */
  p("pirog-tvorozhnyj", "pirogi", "Творожный пирог", "", "pirog-tvorog.jpg",
    [o(4000, "шт")]),
  p("pirog-vostochnyj", "pirogi", "Восточный пирог", "", "",
    [o(5000, "шт")]),
  p("pirog-fistashkovyj", "pirogi", "Фисташковый пирог", "", "",
    [o(4500, "шт")]),
  p("smetannik", "pirogi", "Сметанник", "", "smetannik.jpg",
    [o(3500, "шт")]),
  p("sharlotka", "pirogi", "Шарлотка", "", "",
    [o(3500, "шт")]),
  p("cheesecake", "pirogi", "Чизкейки", "", "",
    [o(5000, "шт", "", true)]),
  p("pirog-myaso-kurica", "pirogi", "Пирог с мясом и курицей", "", "pirog-myaso-kurica.jpg",
    [o(5000, "шт", "с мясом"), o(4000, "шт", "с курицей")]),
  p("pirog-pechenochnyj", "pirogi", "Печёночный пирог", "", "pirog-pechenochnyj.jpg",
    [o(4000, "шт")]),
  p("pirog-4-vkusa", "pirogi", "Пирог 4 разных вкуса (творожный)", "", "pirog-4-vkusa.jpg",
    [o(4000, "шт")]),
  p("pirog-miks", "pirogi", "Микс пирог (сникерс + сметанник)", "", "pirog-miks.jpg",
    [o(3000, "шт")]),
  p("pirog-shokolad", "pirogi", "Шоколадный пирог", "", "pirog-shokolad.jpg",
    [o(5000, "шт")]),

  /* ---------- ГОРЯЧИЕ БЛЮДА ---------- */
  p("dapandzhi", "goryachee", "Дапанджи", "", "dapandzhi.jpg",
    [o(12000, "порция", "на 6 человек")]),

  /* ---------- ЗАКУСКИ ---------- */
  p("kanape", "zakuski", "Канапе", "", "kanape.jpg",
    [o(350, "шт", "", true)]),
  p("sendvichi", "zakuski", "Сендвичи", "", "sendvichi.jpg",
    [o(350, "шт", "", true)]),

  /* ---------- СОУСЫ И МОЛОЧНЫЕ ПРОДУКТЫ ---------- */
  p("kajmak", "sousy", "Каймак", "", "",
    [o(2300, "0,5 кг", "0,5 кг"), o(4500, "1 кг", "1 кг")])
];
