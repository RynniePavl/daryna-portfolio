// Each pair contains the English and Ukrainian copy for the same project.
const projects = [
  {
    slug: "kennersoft",
    name: "KennerSoft",
    type: ["Web design & brand systems", "Вебдизайн та айдентика"],
    lead: [
      "One identity for two ways of working with a software company.",
      "Два сценарії співпраці з IT-компанією в одному стилі.",
    ],
    context: [
      "A retailer looking for e-commerce advice and a team hiring developers arrive with different questions. I gave each service its own landing page and a distinct visual cue.",
      "Ритейлер, який шукає консультацію з e-commerce, і команда, якій потрібні розробники, мають різні запити. Кожній послузі я присвятила окрему сторінку зі своїм візуальним акцентом.",
    ],
    solution: [
      "On the consulting page, a diagram connects KennerSoft to the shops it supports. On the hiring page, a code editor takes its place. The same navigation, type and raspberry buttons tie the pages together.",
      "На сторінці консалтингу схема показує зв’язок KennerSoft з інтернет-магазинами. На сторінці найму її місце займає редактор коду. Сторінки об’єднують навігація, типографіка й малинові кнопки.",
    ],
    detail: ["Two landing pages, one brand", "Дві сторінки одного бренду"],
  },
  {
    slug: "memorial",
    name: "Stella & Memorial",
    type: ["Web & touchscreen UI", "Вебсайт і сенсорний інтерфейс"],
    lead: [
      "A digital book of remembrance for the people of Zhytomyr.",
      "Цифрова книга пам’яті Житомирської громади.",
    ],
    context: [
      "For someone visiting the memorial, a year or a surname may be the starting point. I designed the touchscreen and web experience around that first step, with a clear path to a personal biography.",
      "Іноді людина, яка підходить до стели, пам’ятає рік. Іноді шукає конкретне прізвище. В обох інтерфейсах я побудувала шлях від першої підказки до життєпису.",
    ],
    solution: [
      "The year selector and search lead to a list of portraits. The personal page brings the biography, photographs and reading controls together. A QR code on the touchscreen lets visitors continue reading on their phone.",
      "Вибір року та пошук ведуть до списку з портретами. На персональній сторінці зібрано біографію, світлини й налаштування розміру тексту. QR-код на стелі дає змогу продовжити читання на телефоні.",
    ],
    detail: ["From a year to a life story", "Від року до історії людини"],
  },
  {
    slug: "frozen-power",
    name: "Frozen Power",
    type: ["UX audit & redesign", "UX-аудит і редизайн"],
    lead: [
      "A closer look at how people discover a frozen snack.",
      "Як познайомити покупця із замороженим снеком.",
    ],
    context: [
      "I mapped the existing storefront screen by screen. For each section I paired the issue I saw with a possible change, so the reasoning behind each design decision stayed visible.",
      "Я розібрала магазин екран за екраном. Поруч із кожною проблемою записала можливе рішення, щоб було видно, на чому ґрунтується редизайн.",
    ],
    solution: [
      "The new opening screen puts the snack in someone’s hand. A short headline and one bright button give the photograph room to tell the rest of the story.",
      "На оновленій обкладинці снек уже в руках покупця. Короткий заголовок і одна яскрава кнопка залишають простір для головного фото.",
    ],
    detail: [
      "From audit notes to the first screen",
      "Від нотаток аудиту до першого екрана",
    ],
  },
  {
    slug: "expivi",
    name: "Expivi",
    type: ["3D product configurator", "3D-конфігуратор продукту"],
    lead: [
      "Making the shape of a custom product easier to understand.",
      "Як показати форму виробу, який збираєш під себе.",
    ],
    context: [
      "With a product like a dog muzzle, the relationship between the straps, frame and openings is difficult to describe in a list of options. A three-dimensional view makes those details visible together.",
      "Для такого виробу, як намордник, складно передати взаємне розташування ремінців і каркаса через перелік параметрів. Тривимірний вигляд допомагає бачити всі деталі разом.",
    ],
    solution: [
      "I kept the product at the centre of the composition. The warm backdrop separates the dark straps from the empty spaces, making the silhouette easy to follow.",
      "У центрі композиції я залишила сам виріб. На теплому тлі добре видно темні ремінці, проміжки між ними та силует каркаса.",
    ],
    detail: ["A study in silhouette", "Силует і конструкція"],
  },
  {
    slug: "ai",
    name: "AI Visuals",
    type: ["Art direction & motion", "Артдирекція та моушн"],
    lead: [
      "Two portraits at the intersection of fashion and fantasy.",
      "Два портрети на перетині моди й фентезі.",
    ],
    context: [
      "I explored how scale changes the mood of an AI-generated fashion image. In the close-up, the eye follows the silver shapes from the model’s ear into her hair.",
      "Я досліджувала, як масштаб змінює настрій створеного за допомогою ШІ фешн-кадру. На крупному плані погляд рухається за срібними лініями прикраси від вуха до волосся.",
    ],
    solution: [
      "In the wider frame, the metallic details echo the swords in the landscape. I paired the two compositions so that a small piece of jewellery becomes the starting point for an entire setting.",
      "У загальному плані металеві деталі перегукуються з мечами в пейзажі. Я поставила ці кадри поруч, щоб маленька прикраса стала відправною точкою для цілого світу.",
    ],
    detail: ["Silver, skin and steel", "Срібло, шкіра і сталь"],
  },
  {
    slug: "darynas-design",
    name: "Daryna’s Design",
    type: [
      "Interactive pricing & Telegram orders",
      "Інтерактивний прайс і заявки в Telegram",
    ],
    lead: [
      "A design brief that starts with a price list.",
      "Бриф на дизайн, який починається з прайсу.",
    ],
    context: [
      "A client may need a banner, a set of social posts or both. I organised services by format so people can assemble a request and see the estimated total before getting in touch.",
      "Комусь потрібен банер, комусь серія дописів, а комусь обидва формати. Я згрупувала послуги за форматами, щоб клієнт міг скласти замовлення й побачити орієнтовну суму до розмови.",
    ],
    solution: [
      "The checkout panel keeps the selected services in view while the client adds project details and references. The last step takes the brief into Telegram.",
      "У бічній панелі залишаються обрані послуги, поки клієнт додає деталі проєкту й референси. Останній крок переносить заявку в Telegram.",
    ],
    detail: ["From selection to checkout", "Від вибору до заявки"],
  },
  {
    slug: "yoru-sushi",
    name: "Yoru Sushi",
    type: ["Restaurant website concept", "Концепція сайту ресторану"],
    lead: [
      "An evening at a sushi bar, translated into a storefront.",
      "Атмосфера вечірнього суші-бару на першому екрані сайту.",
    ],
    context: [
      "For Yoru, I wanted the opening screen to feel like a seat at the counter. The photograph brings the preparation of the food into focus before the visitor opens the menu.",
      "Для Yoru я хотіла передати відчуття, ніби ти сидиш за стійкою. За приготуванням суші можна спостерігати ще до того, як відкриєш меню.",
    ],
    solution: [
      "Warm tones in the salmon guide the palette. A dark header gives the menu, delivery information and the gold cart button a clear place above the image.",
      "Теплі відтінки лосося задали палітру. На темній панелі над фото я розмістила меню, інформацію про доставку й золотисту кнопку кошика.",
    ],
    detail: ["The first impression", "Перше знайомство"],
  },
];
projects.forEach((p, i) => {
  p.num = String(i + 1).padStart(2, "0");
  p.src = "images/" + p.num + "-" + p.slug + ".jpg";
});
// Display the design inside its cover. Coordinates are relative to an 800 × 600 cover.
const artwork = {
  kennersoft: [141, 219, 470, 220, 6],
  "frozen-power": [349, 201, 356, 170, -5],
  expivi: [178, 11, 578, 467, 0],
  ai: [164, 66, 330, 399, 6],
  "darynas-design": [570, 119, 209, 334, -7],
  "yoru-sushi": [152, 110, 590, 345, 6],
};
