const projects = [
  {
    slug: "kennersoft",
    title: {
      en: "KennerSoft",
      uk: "KennerSoft",
      pl: "KennerSoft",
    },
    subtitle: {
      en: "Web design & brand systems",
      uk: "Вебдизайн та айдентика",
      pl: "Strony internetowe i identyfikacja",
    },
    role: {
      en: "Digital designer, design support",
      uk: "Digital-дизайнерка, дизайн-підтримка",
      pl: "Projektantka cyfrowa, wsparcie projektowe",
    },
    tools: ["figma", "html", "css"],
    copy: {
      en: {
        overview:
          "Ongoing design support for KennerSoft, a software and e-commerce company whose website runs in German and English. The work moved from single requests, such as banners, illustrations and icons, towards a shared visual guideline, so that new materials no longer have to be designed from scratch each time.",
        challenge:
          "Visuals on the website and in LinkedIn posts looked disconnected. Stock images, icons with different stroke weights and inconsistent typography made pages feel assembled rather than designed. Hero images also had to leave room for headlines placed over them through the CMS, and layouts had to cope with long German words.",
        role: "I started with an audit of the website, the Figma files and the LinkedIn visuals, then moved into hands-on production: hero banners, illustrations, icon sets, before and after fixes and, finally, a guideline with patterns. Each step was reviewed with the KennerSoft team before the next one started.",
        process: [
          {
            title: "Audit",
            text: "Reviewed both website versions, the Figma prototypes and the current LinkedIn visuals. Prepared a document with proposals: what to replace, where style is missing and which images and icons to improve.",
          },
          {
            title: "Banners and illustrations",
            text: "Hero banners at 1920×1080 and square illustrations at 1080×1080 for pages such as Shopware Bronze Partner, KennerPIM, KennerPIM API and the product configurator, usually in several variants. For the KennerPIM pages I worked through the German source texts first, so the visuals explain the topic instead of only decorating the page.",
          },
          {
            title: "Icons",
            text: "A first set of ten icons recoloured to the brand colour #FF3467 and brought to one size, delivered as PNG and SVG. The API page icons were then reworked to be less alike, so the page blocks are easier to tell apart.",
          },
          {
            title: "Guideline and patterns",
            text: "A moodboard, base rules, usage examples for colour, logos and icons, and background patterns for square, mobile and wide formats.",
          },
          {
            title: "HTML prototypes",
            text: "Three HTML prototypes for presenting long configurator screenshots next to text (sticky scroll, lightbox, accordion), followed by a service page template in three compositions for desktop and mobile.",
          },
        ],
        decisions: [
          {
            title: "One stroke weight for every icon",
            text: "Icons with mixed line weights read as several stock sets. Redrawn on a 64×64 grid with a 3 px line, they become one family.",
          },
          {
            title: "One typeface in the navigation",
            text: "The dropdown menus mixed fonts and sizes. Aligning typeface, size and spacing makes long German menu items easier to scan.",
          },
          {
            title: "Safe zones in hero images",
            text: "Headlines are placed over the banners through the CMS, so each hero image keeps a clear zone for text and the logo.",
          },
          {
            title: "Visuals that explain the article",
            text: "The Shopware Bronze Partner banner shows KennerSoft as a Shopware partner instead of serving as a decorative background.",
          },
          {
            title: "HTML where behaviour matters",
            text: "For long screenshots and page templates, HTML prototypes let the team judge the interaction, not only a static picture.",
          },
        ],
        outcome:
          "A consistent base for KennerSoft visuals: approved banners and illustrations, one approach to icons in the brand colour, and an HTML guideline with patterns for square, mobile and wide formats. Next steps agreed with the team include blog and case study page templates, a LinkedIn template with a fixed logo area and gradually replacing stock icons with the unified set.",
      },
      uk: {
        overview:
          "Постійна дизайн-підтримка KennerSoft, компанії у сфері розробки програмного забезпечення та e-commerce, сайт якої працює німецькою та англійською. Робота поступово перейшла від окремих запитів, як-от банери, ілюстрації та іконки, до спільного візуального гайдлайну, щоб нові матеріали більше не доводилося створювати з нуля.",
        challenge:
          "Візуали на сайті та в LinkedIn-постах виглядали розрізнено. Стокові зображення, іконки з різною товщиною ліній і непослідовна типографіка робили сторінки зібраними, а не спроєктованими. Крім того, hero-зображення мали залишати місце для заголовків, які накладаються через адмінку, а макети мали витримувати довгі німецькі слова.",
        role: "Я почала з аудиту сайту, Figma-файлів і LinkedIn-візуалів, а потім перейшла до практичної роботи: hero-банери, ілюстрації, набори іконок, виправлення «до і після» і зрештою гайдлайн із патернами. Кожен етап узгоджувався з командою KennerSoft перед початком наступного.",
        process: [
          {
            title: "Аудит",
            text: "Переглянула обидві версії сайту, прототипи у Figma та поточні візуали в LinkedIn. Підготувала документ із пропозиціями: що замінити, де бракує стилю, які зображення та іконки варто покращити.",
          },
          {
            title: "Банери та ілюстрації",
            text: "Hero-банери 1920×1080 і квадратні ілюстрації 1080×1080 для сторінок Shopware Bronze Partner, KennerPIM, KennerPIM API та продуктового конфігуратора, зазвичай у кількох варіантах. Для сторінок KennerPIM я спершу розбирала зміст німецьких текстів, щоб візуал пояснював тему, а не лише прикрашав сторінку.",
          },
          {
            title: "Іконки",
            text: "Перший набір із десяти іконок перефарбувала в бренд-колір #FF3467 і привела до одного розміру, з експортом у PNG і SVG. Іконки для API-сторінки потім переробила так, щоб вони менше нагадували одна одну, а блоки краще розрізнялися.",
          },
          {
            title: "Гайдлайн і патерни",
            text: "Мудборд, базові правила, приклади використання кольорів, логотипів та іконок, а також фонові патерни для квадратного, мобільного та широкого форматів.",
          },
          {
            title: "HTML-прототипи",
            text: "Три HTML-прототипи для подачі довгих скриншотів конфігуратора поруч із текстом (sticky scroll, lightbox, accordion), а згодом шаблон сервісної сторінки у трьох композиціях для desktop і mobile.",
          },
        ],
        decisions: [
          {
            title: "Одна товщина ліній для всіх іконок",
            text: "Іконки з різною товщиною виглядають як кілька стокових наборів. Перемальовані на сітці 64×64 з лінією 3 px, вони стають однією родиною.",
          },
          {
            title: "Один шрифт у навігації",
            text: "Випадні меню поєднували різні шрифти та розміри. Єдиний шрифт, розмір і відступи роблять довгі німецькі пункти меню легшими для сприйняття.",
          },
          {
            title: "Безпечні зони в hero-зображеннях",
            text: "Заголовки накладаються на банери через адмінку, тому кожне hero-зображення має вільну зону для тексту та логотипа.",
          },
          {
            title: "Візуал, що пояснює статтю",
            text: "Банер Shopware Bronze Partner показує KennerSoft як партнера Shopware, а не слугує декоративним фоном.",
          },
          {
            title: "HTML там, де важлива взаємодія",
            text: "Для довгих скриншотів і шаблонів сторінок HTML-прототипи дають змогу оцінити поведінку інтерфейсу, а не лише статичну картинку.",
          },
        ],
        outcome:
          "Послідовна основа для візуалів KennerSoft: погоджені банери та ілюстрації, єдиний підхід до іконок у бренд-кольорі та HTML-гайдлайн із патернами для квадратного, мобільного та широкого форматів. Наступні кроки, узгоджені з командою: шаблони сторінок блогу та кейсу, шаблон для LinkedIn із фіксованим місцем під логотип і поступова заміна стокових іконок єдиним набором.",
      },
      pl: {
        overview:
          "Stałe wsparcie projektowe dla KennerSoft, firmy z branży oprogramowania i e-commerce, której strona działa po niemiecku i po angielsku. Praca przeszła od pojedynczych zleceń, takich jak banery, ilustracje i ikony, do wspólnych wytycznych wizualnych, dzięki którym nowe materiały nie muszą za każdym razem powstawać od zera.",
        challenge:
          "Grafiki na stronie i w postach na LinkedIn wyglądały niespójnie. Zdjęcia stockowe, ikony o różnej grubości linii i niekonsekwentna typografia sprawiały, że strony wyglądały na poskładane, a nie zaprojektowane. Obrazy hero musiały też zostawiać miejsce na nagłówki nakładane przez CMS, a układy musiały radzić sobie z długimi niemieckimi słowami.",
        role: "Zaczęłam od audytu strony, plików w Figmie i grafik na LinkedIn, a potem przeszłam do pracy produkcyjnej: banery hero, ilustracje, zestawy ikon, poprawki przed i po, a na końcu wytyczne z patternami. Każdy etap był omawiany z zespołem KennerSoft, zanim zaczął się kolejny.",
        process: [
          {
            title: "Audyt",
            text: "Przejrzałam obie wersje strony, prototypy w Figmie i aktualne grafiki na LinkedIn. Przygotowałam dokument z propozycjami: co wymienić, gdzie brakuje stylu i które zdjęcia oraz ikony warto poprawić.",
          },
          {
            title: "Banery i ilustracje",
            text: "Banery hero 1920×1080 i kwadratowe ilustracje 1080×1080 dla stron Shopware Bronze Partner, KennerPIM, KennerPIM API i konfiguratora produktów, zwykle w kilku wariantach. Przy stronach KennerPIM najpierw analizowałam niemieckie teksty źródłowe, żeby grafika wyjaśniała temat, a nie tylko zdobiła stronę.",
          },
          {
            title: "Ikony",
            text: "Pierwszy zestaw dziesięciu ikon przekolorowany na kolor marki #FF3467 i ujednolicony rozmiarem, w formatach PNG i SVG. Ikony dla strony API zostały potem przerobione tak, by mniej się do siebie upodabniały, a bloki łatwiej się rozróżniały.",
          },
          {
            title: "Wytyczne i patterny",
            text: "Moodboard, podstawowe zasady, przykłady użycia kolorów, logotypów i ikon oraz patterny tła dla formatów kwadratowego, mobilnego i panoramicznego.",
          },
          {
            title: "Prototypy HTML",
            text: "Trzy prototypy HTML do prezentacji długich zrzutów ekranu konfiguratora obok tekstu (sticky scroll, lightbox, akordeon), a następnie szablon strony usługowej w trzech kompozycjach na desktop i mobile.",
          },
        ],
        decisions: [
          {
            title: "Jedna grubość linii dla wszystkich ikon",
            text: "Ikony o różnej grubości linii wyglądają jak kilka zestawów stockowych. Przerysowane na siatce 64×64 z linią 3 px tworzą jedną rodzinę.",
          },
          {
            title: "Jeden krój pisma w nawigacji",
            text: "Rozwijane menu łączyły różne kroje i rozmiary. Jeden krój, rozmiar i odstępy sprawiają, że długie niemieckie pozycje menu łatwiej przejrzeć.",
          },
          {
            title: "Strefy bezpieczeństwa w obrazach hero",
            text: "Nagłówki są nakładane na banery przez CMS, dlatego każdy obraz hero ma wolną strefę na tekst i logo.",
          },
          {
            title: "Grafika, która wyjaśnia artykuł",
            text: "Baner Shopware Bronze Partner pokazuje KennerSoft jako partnera Shopware, a nie jest tylko dekoracyjnym tłem.",
          },
          {
            title: "HTML tam, gdzie liczy się interakcja",
            text: "Przy długich zrzutach ekranu i szablonach stron prototypy HTML pozwalają ocenić zachowanie interfejsu, a nie tylko statyczny obraz.",
          },
        ],
        outcome:
          "Spójna baza dla grafik KennerSoft: zaakceptowane banery i ilustracje, jednolite podejście do ikon w kolorze marki oraz wytyczne w HTML z patternami dla formatów kwadratowego, mobilnego i panoramicznego. Kolejne kroki ustalone z zespołem to szablony strony bloga i case study, szablon na LinkedIn ze stałym miejscem na logo oraz stopniowe zastępowanie ikon stockowych jednolitym zestawem.",
      },
    },
    scope: {
      en: [
        "Visual audit",
        "Website banners & illustrations",
        "LinkedIn creatives",
        "Icon system",
        "Typography cleanup",
        "Guideline & patterns",
        "HTML prototypes",
      ],
      uk: [
        "Візуальний аудит",
        "Банери та ілюстрації для сайту",
        "Креативи для LinkedIn",
        "Система іконок",
        "Впорядкування типографіки",
        "Гайдлайн і патерни",
        "HTML-прототипи",
      ],
      pl: [
        "Audyt wizualny",
        "Banery i ilustracje na stronę",
        "Grafiki na LinkedIn",
        "System ikon",
        "Porządkowanie typografii",
        "Wytyczne i patterny",
        "Prototypy HTML",
      ],
    },
    media: [
      {
        kind: "image",
        src: "media/projects/kennersoft/01-cover-web-context.jpg",
        alt: {
          en: "KennerSoft website page with a new hero banner about hiring a dedicated team of software developers.",
          uk: "Сторінка сайту KennerSoft з новим hero-банером про найм виділеної команди розробників.",
          pl: "Strona KennerSoft z nowym banerem hero o zatrudnieniu dedykowanego zespołu programistów.",
        },
        caption: {
          en: "Hero banner for the dedicated development team page.",
          uk: "Hero-банер для сторінки про виділену команду розробників.",
          pl: "Baner hero dla strony o dedykowanym zespole programistów.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/12-website-banner-02.jpg",
        alt: {
          en: "KennerSoft e-commerce consulting page with a new hero banner showing connected systems.",
          uk: "Сторінка KennerSoft про e-commerce консалтинг з новим hero-банером, що показує зв’язок систем.",
          pl: "Strona KennerSoft o doradztwie e-commerce z nowym banerem hero pokazującym połączone systemy.",
        },
        caption: {
          en: "Hero banner for the e-commerce consulting page.",
          uk: "Hero-банер для сторінки e-commerce консалтингу.",
          pl: "Baner hero dla strony doradztwa e-commerce.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/10-linkedin-creative.jpg",
        alt: {
          en: "LinkedIn creative presenting KennerSoft as a Shopware Bronze Partner, with both logos and the partner badge.",
          uk: "Креатив для LinkedIn: KennerSoft як Shopware Bronze Partner, з обома логотипами та партнерським бейджем.",
          pl: "Grafika na LinkedIn przedstawiająca KennerSoft jako Shopware Bronze Partner, z oboma logotypami i odznaką partnera.",
        },
        caption: {
          en: "LinkedIn creative on the Shopware Bronze Partner topic.",
          uk: "Креатив для LinkedIn на тему Shopware Bronze Partner.",
          pl: "Grafika na LinkedIn na temat Shopware Bronze Partner.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/03-icon-system-grid.svg",
        alt: {
          en: "Icon rule from the guideline: 64×64 px canvas, 3 px line, colour #FF3467, minimum 4 px safe area, rounded corners.",
          uk: "Правило іконок із гайдлайну: полотно 64×64 px, лінія 3 px, колір #FF3467, безпечна зона від 4 px, заокруглені кути.",
          pl: "Zasada ikon z wytycznych: obszar 64×64 px, linia 3 px, kolor #FF3467, margines bezpieczeństwa min. 4 px, zaokrąglone narożniki.",
        },
        caption: {
          en: "Guideline: icon rule.",
          uk: "Гайдлайн: правило іконок.",
          pl: "Wytyczne: zasada ikon.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/04-layout-system-grid.svg",
        alt: {
          en: "Layout grid from the guideline: 12 columns, 24 px gap, maximum width 1180 px.",
          uk: "Сітка макета з гайдлайну: 12 колонок, відступ 24 px, максимальна ширина 1180 px.",
          pl: "Siatka układu z wytycznych: 12 kolumn, odstęp 24 px, maksymalna szerokość 1180 px.",
        },
        caption: {
          en: "Guideline: layout grid.",
          uk: "Гайдлайн: сітка макета.",
          pl: "Wytyczne: siatka układu.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/09-ui-before-after-comparison.jpg",
        alt: {
          en: "Services section compared side by side: the redesigned version on the left, the previous version on the right.",
          uk: "Порівняння блоку послуг: оновлена версія ліворуч, попередня праворуч.",
          pl: "Porównanie sekcji usług: nowa wersja po lewej, poprzednia po prawej.",
        },
      },
    ],
    pairs: [
      {
        before: {
          kind: "image",
          src: "media/projects/kennersoft/05-before-typography.jpg",
          alt: {
            en: "Before: navigation menu with mixed fonts and uneven text sizes.",
            uk: "До: навігаційне меню з різними шрифтами та нерівними розмірами тексту.",
            pl: "Przed: menu nawigacji z różnymi krojami pisma i nierównymi rozmiarami tekstu.",
          },
        },
        after: {
          kind: "image",
          src: "media/projects/kennersoft/06-after-typography.jpg",
          alt: {
            en: "After: the same menu with one typeface and aligned sizes and spacing.",
            uk: "Після: те саме меню з одним шрифтом, вирівняними розмірами та відступами.",
            pl: "Po: to samo menu z jednym krojem pisma oraz wyrównanymi rozmiarami i odstępami.",
          },
        },
        caption: {
          en: "Navigation typography: mixed fonts and sizes, then one typeface with aligned sizes and spacing.",
          uk: "Типографіка навігації: різні шрифти та розміри, потім один шрифт із вирівняними розмірами й відступами.",
          pl: "Typografia nawigacji: różne kroje i rozmiary, a potem jeden krój z wyrównanymi rozmiarami i odstępami.",
        },
      },
      {
        before: {
          kind: "image",
          src: "media/projects/kennersoft/07-before-icon-strokes.jpg",
          alt: {
            en: "Before: three icons drawn with different stroke weights.",
            uk: "До: три іконки з різною товщиною ліній.",
            pl: "Przed: trzy ikony o różnej grubości linii.",
          },
        },
        after: {
          kind: "image",
          src: "media/projects/kennersoft/08-after-icon-strokes.jpg",
          alt: {
            en: "After: the same three icons with one consistent stroke weight.",
            uk: "Після: ті самі три іконки з однаковою товщиною ліній.",
            pl: "Po: te same trzy ikony z jednakową grubością linii.",
          },
        },
        caption: {
          en: "Icon strokes: three different line weights, then one consistent weight.",
          uk: "Лінії іконок: три різні товщини, потім одна однакова.",
          pl: "Linie ikon: trzy różne grubości, a potem jedna spójna.",
        },
      },
    ],
    icons: [
      {
        kind: "image",
        src: "media/projects/kennersoft/13-icon-analytics.svg",
        alt: {
          en: "Analytics icon from the KennerSoft set.",
          uk: "Іконка «Аналітика» з набору KennerSoft.",
          pl: "Ikona analityki z zestawu KennerSoft.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/14-icon-database.svg",
        alt: {
          en: "Database icon from the KennerSoft set.",
          uk: "Іконка «База даних» з набору KennerSoft.",
          pl: "Ikona bazy danych z zestawu KennerSoft.",
        },
      },
      {
        kind: "image",
        src: "media/projects/kennersoft/15-icon-integration.svg",
        alt: {
          en: "Integration icon from the KennerSoft set.",
          uk: "Іконка «Інтеграція» з набору KennerSoft.",
          pl: "Ikona integracji z zestawu KennerSoft.",
        },
      },
    ],
    cover: "media/covers/01-kennersoft.jpg",
  },
  {
    slug: "memorial",
    title: {
      en: "Stella & Memorial",
      uk: "Стела та меморіал",
      pl: "Stella i księga pamięci",
    },
    subtitle: {
      en: "Zhytomyr’s digital book of remembrance",
      uk: "Цифрова книга пам’яті Житомира",
      pl: "Cyfrowa księga pamięci Żytomierza",
    },
    role: {
      en: "UX/UI designer",
      uk: "UX/UI-дизайнерка",
      pl: "Projektantka UX/UI",
    },
    tools: ["figma", "html"],
    copy: {
      en: {
        overview:
          "Design of a digital memorial to Ukraine’s fallen defenders for the official website of Zhytomyr City Council, with a second version for a touchscreen information stela in public space.",
        challenge:
          "The references were supplied as phone photos, so there was no clean source layout to build on. The memorial had to be restrained and easy to search, and it had to work in two very different contexts: a city website on desktop and mobile, and a 4K touchscreen stela installed outdoors.",
        role: "UX/UI design: page structure and interaction logic, responsive layouts, the kiosk adaptation and interactive prototypes, through several rounds of revisions requested by the client.",
        process: [
          {
            title: "From photos to layout",
            text: "Rebuilt the photographed references as a digital layout, then refined the visual design: a banner background, a photo slider, improved colours, tabs and interface elements.",
          },
          {
            title: "Two key pages",
            text: "The memorial home page with the list of heroes and search, and a personal page with a biography, photos and details about each person.",
          },
          {
            title: "Responsive versions",
            text: "Desktop layouts at 1440 px and mobile layouts at 390 px.",
          },
          {
            title: "Touchscreen stela",
            text: "Both pages adapted for a touchscreen kiosk at 4K resolution, 3840×2160 px.",
          },
          {
            title: "Prototypes and handoff",
            text: "Figma layouts plus interactive Figma and HTML prototypes, so the client could judge both the look and the interaction. Several rounds of revisions, then handoff to developers.",
          },
        ],
        decisions: [
          {
            title: "Finding a person quickly",
            text: "Search by full name, filtering by dates and sorting by year.",
          },
          {
            title: "Pages made to be shared",
            text: "QR codes and sharing on personal pages, with clear transitions between the list and each person.",
          },
          {
            title: "One structure, two scales",
            text: "The same two pages carried from the website to a 4K touchscreen, keeping one structure across both platforms.",
          },
        ],
        outcome:
          "A complete set of design layouts for two platforms, the city council website and the touchscreen information stela, including responsive versions and interactive prototypes. The final materials were handed over to developers.",
      },
      uk: {
        overview:
          "Дизайн цифрового меморіалу загиблим захисникам України для офіційного сайту Житомирської міської ради та окрема версія для сенсорної інформаційної стели в міському просторі.",
        challenge:
          "Референси надали у вигляді фото з камери телефону, тож чистого вихідного макета не було. Меморіал мав бути стриманим і зручним для пошуку, а також працювати у двох дуже різних контекстах: на сайті міської ради на desktop і mobile та на сенсорній стелі 4K, встановленій просто неба.",
        role: "UX/UI-дизайн: структура сторінок і логіка взаємодії, адаптивні макети, версія для кіоску та інтерактивні прототипи, з кількома ітераціями правок за побажаннями замовника.",
        process: [
          {
            title: "Від фото до макета",
            text: "Відтворила сфотографовані референси як електронний макет, а потім оновила візуальне оформлення: банерний фон, слайдер фотографій, покращені кольори, таби та елементи інтерфейсу.",
          },
          {
            title: "Дві ключові сторінки",
            text: "Головна сторінка меморіалу зі списком героїв і пошуком та персональна сторінка героя з біографією, фотографіями й інформацією про нього.",
          },
          {
            title: "Адаптивні версії",
            text: "Desktop-макети 1440 px і mobile-макети 390 px.",
          },
          {
            title: "Сенсорна стела",
            text: "Обидві сторінки адаптовано під сенсорний кіоск із роздільною здатністю 4K, 3840×2160 px.",
          },
          {
            title: "Прототипи та передача",
            text: "Макети у Figma та інтерактивні прототипи у Figma й HTML, щоб замовник міг оцінити і вигляд, і взаємодію. Кілька ітерацій правок, після чого матеріали передано розробникам.",
          },
        ],
        decisions: [
          {
            title: "Швидко знайти людину",
            text: "Пошук за ПІБ, фільтрація за датами та сортування за роками.",
          },
          {
            title: "Сторінки, якими можна поділитися",
            text: "QR-коди та поширення персональних сторінок, зрозумілі переходи між списком і сторінкою кожної людини.",
          },
          {
            title: "Одна структура, два масштаби",
            text: "Ті самі дві сторінки перенесено із сайту на сенсорний екран 4K зі збереженням однієї структури на обох платформах.",
          },
        ],
        outcome:
          "Повний комплект дизайн-макетів для двох платформ, офіційного сайту міської ради та сенсорної інформаційної стели, з адаптивними версіями та інтерактивними прототипами. Готові матеріали передано розробникам.",
      },
      pl: {
        overview:
          "Projekt cyfrowego memoriału poległych obrońców Ukrainy dla oficjalnej strony Rady Miasta Żytomierza, wraz z osobną wersją dla dotykowej steli informacyjnej w przestrzeni miejskiej.",
        challenge:
          "Materiały referencyjne były zdjęciami zrobionymi telefonem, więc nie było czystego projektu wyjściowego. Memoriał miał być stonowany i łatwy do przeszukiwania, a przy tym działać w dwóch bardzo różnych kontekstach: na stronie miasta na desktopie i telefonie oraz na dotykowej steli 4K ustawionej na zewnątrz.",
        role: "Projektowanie UX/UI: struktura stron i logika interakcji, układy responsywne, wersja na kiosk i interaktywne prototypy, z kilkoma rundami poprawek zgodnie z uwagami klienta.",
        process: [
          {
            title: "Od zdjęć do makiety",
            text: "Odtworzyłam sfotografowane referencje jako cyfrową makietę, a następnie dopracowałam warstwę wizualną: tło banerowe, slider zdjęć, lepsze kolory, zakładki i elementy interfejsu.",
          },
          {
            title: "Dwie kluczowe strony",
            text: "Strona główna memoriału z listą bohaterów i wyszukiwarką oraz strona osobista z biografią, zdjęciami i informacjami o danej osobie.",
          },
          {
            title: "Wersje responsywne",
            text: "Makiety desktopowe 1440 px i mobilne 390 px.",
          },
          {
            title: "Dotykowa stela",
            text: "Obie strony dostosowane do kiosku dotykowego w rozdzielczości 4K, 3840×2160 px.",
          },
          {
            title: "Prototypy i przekazanie",
            text: "Makiety w Figmie oraz interaktywne prototypy w Figmie i HTML, aby klient mógł ocenić zarówno wygląd, jak i interakcję. Kilka rund poprawek, a potem przekazanie materiałów programistom.",
          },
        ],
        decisions: [
          {
            title: "Szybkie odnalezienie osoby",
            text: "Wyszukiwanie po imieniu i nazwisku, filtrowanie po datach i sortowanie według lat.",
          },
          {
            title: "Strony do udostępniania",
            text: "Kody QR i udostępnianie stron osobistych oraz czytelne przejścia między listą a stroną każdej osoby.",
          },
          {
            title: "Jedna struktura, dwie skale",
            text: "Te same dwie strony przeniesione ze strony www na ekran dotykowy 4K, z zachowaniem jednej struktury na obu platformach.",
          },
        ],
        outcome:
          "Kompletny zestaw makiet dla dwóch platform, oficjalnej strony rady miasta i dotykowej steli informacyjnej, z wersjami responsywnymi i interaktywnymi prototypami. Gotowe materiały zostały przekazane programistom.",
      },
    },
    scope: {
      en: [
        "UX/UI design",
        "Responsive web, 1440 / 390 px",
        "Touchscreen kiosk, 3840×2160 px",
        "Figma and HTML prototypes",
      ],
      uk: [
        "UX/UI-дизайн",
        "Адаптивний веб, 1440 / 390 px",
        "Сенсорний кіоск, 3840×2160 px",
        "Прототипи у Figma та HTML",
      ],
      pl: [
        "Projektowanie UX/UI",
        "Responsywny web, 1440 / 390 px",
        "Kiosk dotykowy, 3840×2160 px",
        "Prototypy w Figmie i HTML",
      ],
    },
    media: [
      {
        kind: "image",
        src: "media/projects/memorial/01-context-physical-stella.jpg",
        alt: {
          en: "Reference photo supplied by the client: the touchscreen information stela outdoors, showing a memorial page with a portrait.",
          uk: "Референс від замовника: фото сенсорної інформаційної стели на вулиці з меморіальною сторінкою та портретом.",
          pl: "Zdjęcie referencyjne od klienta: dotykowa stela informacyjna na zewnątrz, z pamiątkową stroną i portretem.",
        },
        caption: {
          en: "Reference: phone photo of the stela supplied by the client.",
          uk: "Референс: фото стели з телефону, надане замовником.",
          pl: "Referencja: zdjęcie steli z telefonu przekazane przez klienta.",
        },
      },
      {
        kind: "image",
        src: "media/projects/memorial/02-context-stella-video-poster.jpg",
        alt: {
          en: "Still from the client’s reference video: a hand using the navigation on the stela’s touchscreen.",
          uk: "Кадр із референсного відео замовника: рука користується навігацією на сенсорному екрані стели.",
          pl: "Kadr z wideo referencyjnego klienta: dłoń korzystająca z nawigacji na ekranie dotykowym steli.",
        },
        caption: {
          en: "Reference: still from the client’s video of the touchscreen in use.",
          uk: "Референс: кадр із відео замовника, де користуються сенсорним екраном.",
          pl: "Referencja: kadr z wideo klienta pokazującego użycie ekranu dotykowego.",
        },
      },
    ],
    cover: "media/covers/02-memorial.jpg",
  },
  {
    slug: "frozen-power",
    title: {
      en: "Frozen Power",
      uk: "Frozen Power",
      pl: "Frozen Power",
    },
    subtitle: {
      en: "UX audit & redesign",
      uk: "UX-аудит і редизайн",
      pl: "Audyt UX i nowy projekt strony",
    },
    role: {
      en: "UX/UI designer",
      uk: "UX/UI-дизайнерка",
      pl: "Projektantka UX/UI",
    },
    tools: ["html", "css", "javascript"],
    copy: {
      en: {
        overview:
          "Frozen Power is a product website whose home page needed a visual and structural update. In cooperation with Kenner Soft, I audited the existing page and proposed changes that could be presented to the client as a basis for a redesign.",
        challenge:
          "The page carried too much text, the information was overloaded and the visual elements were weak. The client wanted more than written recommendations: they needed first visual examples of how the changes could look on the site.",
        role: "UX/UI analysis, the website audit, a UI concept and an interactive HTML prototype, plus a handoff package for the developer.",
        process: [
          {
            title: "Audit",
            text: "Analysed the structure of the blocks, the amount and placement of text, the visual hierarchy, readability and the overall presentation of content.",
          },
          {
            title: "Recommendations",
            text: "Documented the main problems in a table: the current view, what is wrong, and options for improvement.",
          },
          {
            title: "Interactive prototype",
            text: "Built an HTML prototype of the updated page that keeps the brand’s content, colours, logos, imagery and mood, while making the page more readable and less overloaded.",
          },
          {
            title: "Handoff",
            text: "Prepared a separate package for the developer: the technical part of the prototype and a preview version that opens directly in a browser.",
          },
        ],
        decisions: [
          {
            title: "Product cards that work on first use",
            text: "In the existing cards the price did not stand out and the add-to-cart button appeared only on hover. The prototype shows cards where a product can be added to the cart directly.",
          },
          {
            title: "Images sized for their slot",
            text: "A key image was scaled far beyond its source and looked pixelated. The audit offers three options: a reference at the right size, a different block size, or resizing the existing asset.",
          },
          {
            title: "Promotions that do not block content",
            text: "A discount pop-up sometimes covered information on the page. The recommendation is to move it to another section, for example before the footer.",
          },
          {
            title: "Interaction, not just a picture",
            text: "The prototype adds page navigation, an opening menu, product cards, add to cart, quick view, language switching, interactive product blocks and a SPAR / BILLA store finder.",
          },
        ],
        outcome:
          "Two deliverables: a UX/UI audit with findings and recommendations, and an HTML prototype that shows how those recommendations could work in a real implementation. Tasks for the next stage were defined separately: refining the mobile version after testing on different screens, the map with real SPAR / BILLA addresses and the cart logic.",
      },
      uk: {
        overview:
          "Сайт продукту Frozen Power потребував візуального та структурного оновлення головної сторінки. У співпраці з Kenner Soft я провела аудит поточної сторінки та запропонувала зміни, які можна було презентувати клієнту як основу для редизайну.",
        challenge:
          "На сторінці було забагато тексту, інформація подавалася перевантажено, а візуальні елементи були слабкими. Замовнику були потрібні не лише текстові рекомендації, а й перші наочні приклади того, як зміни можуть виглядати на сайті.",
        role: "UX/UI-аналіз, аудит сайту, UI-концепт та інтерактивний HTML-прототип, а також пакет файлів для передачі розробнику.",
        process: [
          {
            title: "Аудит",
            text: "Проаналізувала структуру блоків, кількість і розташування тексту, візуальну ієрархію, зручність сприйняття інформації та загальну подачу контенту.",
          },
          {
            title: "Рекомендації",
            text: "Зібрала основні проблеми в таблицю: теперішній вигляд, що не так і варіанти покращень.",
          },
          {
            title: "Інтерактивний прототип",
            text: "Створила HTML-прототип оновленої сторінки, який зберігає контент, кольори, логотипи, зображення та настрій бренду, але робить сторінку читабельнішою й менш перевантаженою.",
          },
          {
            title: "Передача",
            text: "Підготувала окремий пакет для розробника: технічну частину прототипу та preview-версію, яку можна одразу відкрити в браузері.",
          },
        ],
        decisions: [
          {
            title: "Картки товару, зрозумілі з першого разу",
            text: "У поточних картках ціна не виділялася, а кнопка додавання в кошик з’являлася лише при наведенні. У прототипі товар можна додати в кошик безпосередньо з картки.",
          },
          {
            title: "Зображення під розмір блоку",
            text: "Одне з ключових зображень було сильно збільшене відносно оригіналу й пікселізувалося. Аудит пропонує три варіанти: референс потрібного розміру, інший розмір блоку або ресайз наявного зображення.",
          },
          {
            title: "Акції, що не перекривають контент",
            text: "Вікно зі знижкою іноді перекривало інформацію на сторінці. Рекомендація: перенести його в інший розділ, наприклад перед футером.",
          },
          {
            title: "Взаємодія, а не лише картинка",
            text: "У прототипі є навігація сторінкою, відкриття меню, картки товарів, додавання в кошик, швидкий перегляд, перемикання мови, інтерактивні блоки з продукцією та пошук магазинів SPAR / BILLA.",
          },
        ],
        outcome:
          "Два основні матеріали: UX/UI-аудит із виявленими проблемами та рекомендаціями і HTML-прототип, який показує, як ці рекомендації можуть працювати в реальній реалізації. Задачі наступного етапу визначено окремо: доопрацювання мобільної версії після тестування на різних екранах, карта з реальними адресами SPAR / BILLA та логіка кошика.",
      },
      pl: {
        overview:
          "Frozen Power to strona produktu, której strona główna wymagała odświeżenia wizualnego i strukturalnego. We współpracy z Kenner Soft przeprowadziłam audyt istniejącej strony i zaproponowałam zmiany, które można było przedstawić klientowi jako punkt wyjścia do redesignu.",
        challenge:
          "Strona zawierała za dużo tekstu, informacje były przeładowane, a elementy wizualne słabe. Klient potrzebował nie tylko pisemnych rekomendacji, ale też pierwszych wizualnych przykładów tego, jak zmiany mogłyby wyglądać na stronie.",
        role: "Analiza UX/UI, audyt strony, koncepcja UI i interaktywny prototyp HTML, a także paczka plików do przekazania programiście.",
        process: [
          {
            title: "Audyt",
            text: "Przeanalizowałam strukturę bloków, ilość i rozmieszczenie tekstu, hierarchię wizualną, czytelność oraz ogólny sposób prezentacji treści.",
          },
          {
            title: "Rekomendacje",
            text: "Zebrałam główne problemy w tabeli: obecny wygląd, co jest nie tak i możliwe usprawnienia.",
          },
          {
            title: "Interaktywny prototyp",
            text: "Zbudowałam prototyp HTML odświeżonej strony, który zachowuje treści, kolory, logotypy, zdjęcia i charakter marki, a jednocześnie jest czytelniejszy i mniej przeładowany.",
          },
          {
            title: "Przekazanie",
            text: "Przygotowałam osobną paczkę dla programisty: techniczną część prototypu i wersję podglądową, którą można od razu otworzyć w przeglądarce.",
          },
        ],
        decisions: [
          {
            title: "Karty produktów zrozumiałe od pierwszego użycia",
            text: "W obecnych kartach cena się nie wyróżniała, a przycisk dodania do koszyka pojawiał się dopiero po najechaniu kursorem. W prototypie produkt można dodać do koszyka bezpośrednio z karty.",
          },
          {
            title: "Zdjęcia dopasowane do miejsca",
            text: "Jedno z kluczowych zdjęć było mocno powiększone względem źródła i się pikselizowało. Audyt proponuje trzy opcje: materiał w odpowiednim rozmiarze, inny rozmiar bloku albo przeskalowanie obecnej grafiki.",
          },
          {
            title: "Promocje, które nie zasłaniają treści",
            text: "Okno z rabatem czasem zasłaniało informacje na stronie. Rekomendacja: przenieść je do innej sekcji, na przykład przed stopkę.",
          },
          {
            title: "Interakcja, a nie tylko obraz",
            text: "Prototyp ma nawigację po stronie, otwierane menu, karty produktów, dodawanie do koszyka, szybki podgląd, przełączanie języka, interaktywne bloki produktowe i wyszukiwarkę sklepów SPAR / BILLA.",
          },
        ],
        outcome:
          "Dwa główne materiały: audyt UX/UI z wnioskami i rekomendacjami oraz prototyp HTML pokazujący, jak te rekomendacje mogłyby działać w rzeczywistej realizacji. Zadania na kolejny etap zostały określone osobno: dopracowanie wersji mobilnej po testach na różnych ekranach, mapa z prawdziwymi adresami SPAR / BILLA oraz logika koszyka.",
      },
    },
    scope: {
      en: [
        "UX/UI audit",
        "Recommendations",
        "UI concept",
        "HTML prototype",
        "Developer handoff",
      ],
      uk: [
        "UX/UI-аудит",
        "Рекомендації",
        "UI-концепт",
        "HTML-прототип",
        "Передача розробнику",
      ],
      pl: [
        "Audyt UX/UI",
        "Rekomendacje",
        "Koncepcja UI",
        "Prototyp HTML",
        "Przekazanie programiście",
      ],
    },
    media: [
      {
        kind: "image",
        src: "media/projects/frozen-power/audit-page-01.jpg",
        alt: {
          en: "Audit document, page 1: a table with the current view, what is wrong and improvement options, starting with image quality and product cards.",
          uk: "Аудит, сторінка 1: таблиця «теперішній вигляд, що не так, варіанти покращень», починаючи з якості зображень і карток товару.",
          pl: "Audyt, strona 1: tabela z obecnym wyglądem, problemami i propozycjami poprawek, zaczynając od jakości zdjęć i kart produktu.",
        },
        caption: {
          en: "Audit, page 1.",
          uk: "Аудит, сторінка 1.",
          pl: "Audyt, strona 1.",
        },
      },
      {
        kind: "image",
        src: "media/projects/frozen-power/audit-page-02.jpg",
        alt: {
          en: "Audit document, page 2: further findings with screenshots of the existing page and proposed changes.",
          uk: "Аудит, сторінка 2: наступні зауваження зі скриншотами поточної сторінки та запропонованими змінами.",
          pl: "Audyt, strona 2: kolejne uwagi ze zrzutami obecnej strony i proponowanymi zmianami.",
        },
        caption: {
          en: "Audit, page 2.",
          uk: "Аудит, сторінка 2.",
          pl: "Audyt, strona 2.",
        },
      },
      {
        kind: "image",
        src: "media/projects/frozen-power/audit-page-03.jpg",
        alt: {
          en: "Audit document, page 3: notes on the HTML prototype, its interactive elements and what remains for the final build.",
          uk: "Аудит, сторінка 3: опис HTML-прототипу, його інтерактивних елементів і того, що потрібно доопрацювати у фінальній версії.",
          pl: "Audyt, strona 3: opis prototypu HTML, jego elementów interaktywnych i tego, co zostaje do dopracowania w wersji finalnej.",
        },
        caption: {
          en: "Audit, page 3: notes on the prototype.",
          uk: "Аудит, сторінка 3: опис прототипу.",
          pl: "Audyt, strona 3: opis prototypu.",
        },
      },
    ],
    cover: "media/covers/03-frozen-power.jpg",
  },
  {
    slug: "expivi-3d-configurator",
    title: {
      en: "Expivi",
      uk: "Expivi",
      pl: "Expivi",
    },
    subtitle: {
      en: "3D product configurator",
      uk: "3D-конфігуратор товару",
      pl: "Konfigurator produktu 3D",
    },
    role: {
      en: "3D configurator setup and demo",
      uk: "Налаштування 3D-конфігуратора та демо",
      pl: "Konfiguracja produktu 3D i demo",
    },
    tools: ["expivi"],
    copy: {
      en: {
        overview:
          "A demo 3D product configurator built on Expivi for a commercial proposal to a potential client. The demo product was a customised BUMAS dog muzzle.",
        challenge:
          "The client already used another product configuration solution, so the goal was to quickly show Expivi as an alternative before the presentation. The platform was new to me, and the demo had to be ready in about one day.",
        role: "3D configurator setup in Expivi, product customisation, rapid prototyping, 3D product visualisation and demo preparation.",
        process: [
          {
            title: "Inputs",
            text: "Access to Expivi, the 3D model in .babylon format and the existing BUMAS configurator as a reference.",
          },
          {
            title: "Learning the platform",
            text: "Worked out the interface, the admin panel and the logic of building a configurator in Expivi on my own.",
          },
          {
            title: "Building the demo",
            text: "Integrated the supplied model and set up a demo configurator for the product.",
          },
          {
            title: "Presentation materials",
            text: "Prepared a working preview, a series of screenshots and a video of the interaction, ready to use in the client presentation without extra preparation.",
          },
        ],
        decisions: [
          {
            title: "Concept over completeness",
            text: "The focus was rapid prototyping of the concept: showing how the product can be presented and configured in 3D, not building a full e-commerce solution.",
          },
          {
            title: "Ready to present as is",
            text: "Screenshots and video were prepared so they could go straight into the presentation.",
          },
        ],
        outcome:
          "A working demo of a 3D configurator in Expivi, created in one day and used as part of the presentation to the potential client, to show that moving to a different online configuration solution is possible. It was also a practical step for me: from basic 3D experience to setting up a product directly in a specialised platform for 3D product customisation and e-commerce.",
      },
      uk: {
        overview:
          "Демо 3D-конфігуратора товару на платформі Expivi, створене для комерційної пропозиції потенційному клієнту. Продуктом для демонстрації став кастомізований намордник для собак BUMAS.",
        challenge:
          "Клієнт уже використовував інше рішення для конфігурації продукції, тому потрібно було швидко показати Expivi як альтернативу ще до презентації. Платформа була для мене новою, а демо треба було підготувати приблизно за один день.",
        role: "Налаштування 3D-конфігуратора в Expivi, кастомізація продукту, швидке прототипування, 3D-візуалізація товару та підготовка демо.",
        process: [
          {
            title: "Вихідні дані",
            text: "Доступ до Expivi, 3D-модель у форматі .babylon та наявний конфігуратор BUMAS як орієнтир.",
          },
          {
            title: "Опанування платформи",
            text: "Самостійно розібралася з інтерфейсом, адміністративною панеллю та логікою створення конфігуратора в Expivi.",
          },
          {
            title: "Створення демо",
            text: "Інтегрувала надану модель і налаштувала демо-конфігуратор товару.",
          },
          {
            title: "Матеріали для презентації",
            text: "Підготувала робочий preview, серію скриншотів і відеодемонстрацію взаємодії, які можна було використати на презентації без додаткової підготовки.",
          },
        ],
        decisions: [
          {
            title: "Концепт важливіший за повноту",
            text: "Акцент на швидкому прототипуванні концепції: показати, як продукт може бути представлений і конфігурований у 3D, а не створити повноцінне e-commerce рішення.",
          },
          {
            title: "Готово до показу",
            text: "Скриншоти та відео підготовлено так, щоб їх можна було одразу використати в презентації.",
          },
        ],
        outcome:
          "Робоча демо-версія 3D-конфігуратора в Expivi, створена за один день і використана в презентації для потенційного замовника, щоб показати можливість переходу на інше рішення для онлайн-конфігурації продукції. Для мене це також практичний крок від базового досвіду з 3D до самостійного налаштування продукту в спеціалізованій платформі для 3D product customization та e-commerce.",
      },
      pl: {
        overview:
          "Demo konfiguratora produktu 3D na platformie Expivi, przygotowane na potrzeby oferty handlowej dla potencjalnego klienta. Produktem demonstracyjnym był spersonalizowany kaganiec dla psa BUMAS.",
        challenge:
          "Klient korzystał już z innego rozwiązania do konfiguracji produktów, więc trzeba było szybko pokazać Expivi jako alternatywę jeszcze przed prezentacją. Platforma była dla mnie nowa, a demo musiało być gotowe w mniej więcej jeden dzień.",
        role: "Przygotowanie konfiguratora 3D w Expivi, personalizacja produktu, szybkie prototypowanie, wizualizacja produktu 3D i przygotowanie demo.",
        process: [
          {
            title: "Materiały wejściowe",
            text: "Dostęp do Expivi, model 3D w formacie .babylon i istniejący konfigurator BUMAS jako punkt odniesienia.",
          },
          {
            title: "Poznanie platformy",
            text: "Samodzielnie poznałam interfejs, panel administracyjny i logikę budowania konfiguratora w Expivi.",
          },
          {
            title: "Budowa demo",
            text: "Zintegrowałam dostarczony model i przygotowałam demonstracyjny konfigurator produktu.",
          },
          {
            title: "Materiały na prezentację",
            text: "Przygotowałam działający podgląd, serię zrzutów ekranu i wideo z interakcją, gotowe do użycia na prezentacji bez dodatkowych przygotowań.",
          },
        ],
        decisions: [
          {
            title: "Koncepcja ponad kompletność",
            text: "Nacisk na szybkie prototypowanie koncepcji: pokazanie, jak produkt może być prezentowany i konfigurowany w 3D, a nie budowa pełnego rozwiązania e-commerce.",
          },
          {
            title: "Gotowe do pokazania",
            text: "Zrzuty ekranu i wideo przygotowane tak, aby od razu trafiły do prezentacji.",
          },
        ],
        outcome:
          "Działająca wersja demonstracyjna konfiguratora 3D w Expivi, przygotowana w jeden dzień i wykorzystana w prezentacji dla potencjalnego klienta, aby pokazać możliwość przejścia na inne rozwiązanie do konfiguracji produktów online. Dla mnie był to też praktyczny krok od podstawowego doświadczenia z 3D do samodzielnej konfiguracji produktu w wyspecjalizowanej platformie do personalizacji produktów 3D i e-commerce.",
      },
    },
    scope: {
      en: [
        "3D configurator setup",
        "Product customisation",
        "Rapid prototyping",
        "Demo preparation",
      ],
      uk: [
        "Налаштування 3D-конфігуратора",
        "Кастомізація продукту",
        "Швидке прототипування",
        "Підготовка демо",
      ],
      pl: [
        "Konfigurator 3D",
        "Personalizacja produktu",
        "Szybkie prototypowanie",
        "Przygotowanie demo",
      ],
    },
    media: [
      {
        kind: "video",
        src: "media/projects/expivi/01-configurator-demo.mp4",
        alt: {
          en: "Screen recording of the Expivi demo: the muzzle model is rotated and inspected from different angles.",
          uk: "Запис екрана демо в Expivi: модель намордника обертають і роздивляються з різних ракурсів.",
          pl: "Nagranie ekranu demo w Expivi: model kagańca jest obracany i oglądany z różnych stron.",
        },
        poster: "media/projects/expivi/02-cover-configurator.jpg",
        caption: {
          en: "Demo video of the configurator.",
          uk: "Відеодемонстрація конфігуратора.",
          pl: "Wideo demonstracyjne konfiguratora.",
        },
      },
      {
        kind: "image",
        src: "media/projects/expivi/03-configurator-state-01.jpg",
        alt: {
          en: "Configurator state: side view of the muzzle.",
          uk: "Стан конфігуратора: вигляд намордника збоку.",
          pl: "Stan konfiguratora: kaganiec z boku.",
        },
        caption: {
          en: "Side view.",
          uk: "Вигляд збоку.",
          pl: "Widok z boku.",
        },
      },
      {
        kind: "image",
        src: "media/projects/expivi/04-configurator-state-02.jpg",
        alt: {
          en: "Configurator state: three-quarter view from the front.",
          uk: "Стан конфігуратора: ракурс три чверті спереду.",
          pl: "Stan konfiguratora: widok w trzech czwartych od przodu.",
        },
        caption: {
          en: "Three-quarter view.",
          uk: "Ракурс три чверті.",
          pl: "Widok w trzech czwartych.",
        },
      },
      {
        kind: "image",
        src: "media/projects/expivi/05-configurator-state-03.jpg",
        alt: {
          en: "Configurator state: view from the opposite side.",
          uk: "Стан конфігуратора: вигляд з протилежного боку.",
          pl: "Stan konfiguratora: widok z przeciwnej strony.",
        },
        caption: {
          en: "Opposite side.",
          uk: "Протилежний бік.",
          pl: "Przeciwna strona.",
        },
      },
    ],
    cover: "media/covers/04-expivi.jpg",
  },
  {
    slug: "fashion",
    title: {
      en: "AI Visuals",
      uk: "AI Visuals",
      pl: "AI Visuals",
    },
    subtitle: {
      en: "Art direction & motion",
      uk: "Артдирекція та відео",
      pl: "Kierunek artystyczny i wideo",
    },
    role: {
      en: "Art direction and visual production",
      uk: "Арт-дирекшн і візуальний продакшн",
      pl: "Art direction i produkcja wizualna",
    },
    tools: ["modelling"],
    copy: {
      en: {
        overview:
          "A silver ear cuff, a lace dress and a handbag. I built a series of fashion images around these three pieces, using digital models and short loops.",
        challenge:
          "Getting from a product reference to a finished visual: placing an accessory photographed on a mannequin onto a believable model, and developing still visuals into short motion sequences that keep the same style and the same digital model.",
        role: "Art direction, digital imagery and motion.",
        process: [
          {
            title: "Reference",
            text: "The starting point for the accessory visual was a product photo on a mannequin.",
          },
          {
            title: "Stills",
            text: "The accessory and a dress placed on digital models, in an editorial fashion setting.",
          },
          {
            title: "Motion",
            text: "Three short sequences: a piece styled as photoshoot backstage, a bag creative made as a base for further advertising, and a dress creative developed from earlier visuals with the same digital model.",
          },
        ],
        decisions: [
          {
            title: "Drawing attention to the product",
            text: "In the close-up, the curve of the silver cuff follows the ear. In the wider shot, the dark dress stands out against the pale sky.",
          },
          {
            title: "Continuity across formats",
            text: "The motion pieces extend earlier stills, so the model and the look stay consistent between image and video.",
          },
        ],
        outcome:
          "A small body of product stills and motion creatives that shows the path from a reference image to finished visuals and short videos.",
      },
      uk: {
        overview:
          "Срібний каф, мереживна сукня та сумка. Для цих трьох речей я створила серію кадрів і коротких відео з цифровими моделями.",
        challenge:
          "Пройти шлях від референсу продукту до готового візуалу: перенести аксесуар, сфотографований на манекені, на правдоподібну модель, а статичні візуали розгорнути в короткі відеосеквенції з тим самим стилем і тією самою цифровою моделлю.",
        role: "Артдирекція, створення зображень та відео.",
        process: [
          {
            title: "Референс",
            text: "Відправною точкою для візуалу з аксесуаром було фото продукту на манекені.",
          },
          {
            title: "Статичні візуали",
            text: "Аксесуар і сукня на цифрових моделях у редакційній fashion-естетиці.",
          },
          {
            title: "Motion",
            text: "Три короткі секвенції: відео в стилі бекстейджу фотосесії, креатив сумки як основа для подальшої реклами та креатив сукні, розгорнутий із попередніх візуалів із тією самою цифровою моделлю.",
          },
        ],
        decisions: [
          {
            title: "Акцент на виробі",
            text: "На крупному плані срібний каф повторює вигин вуха. На загальному темний силует сукні вирізняється на тлі світлого неба.",
          },
          {
            title: "Цілісність між форматами",
            text: "Відео розгортають попередні статичні візуали, тож модель і стилістика лишаються єдиними в зображенні та відео.",
          },
        ],
        outcome:
          "Невелика добірка продуктових візуалів і відеокреативів, яка показує шлях від референсу до готових зображень і коротких відео.",
      },
      pl: {
        overview:
          "Srebrna nausznica, koronkowa suknia i torebka. Dla tych trzech produktów stworzyłam serię kadrów i krótkich filmów z cyfrowymi modelkami.",
        challenge:
          "Przejść od referencji produktu do gotowego wizualu: przenieść akcesorium sfotografowane na manekinie na wiarygodną modelkę, a statyczne wizuale rozwinąć w krótkie sekwencje wideo z tym samym stylem i tą samą cyfrową modelką.",
        role: "Kierunek artystyczny, obrazy cyfrowe i animacja.",
        process: [
          {
            title: "Referencja",
            text: "Punktem wyjścia dla wizualu z akcesorium było zdjęcie produktu na manekinie.",
          },
          {
            title: "Wizuale statyczne",
            text: "Akcesorium i suknia na cyfrowych modelkach, w edytorialowej estetyce modowej.",
          },
          {
            title: "Motion",
            text: "Trzy krótkie sekwencje: materiał w stylu backstage z sesji zdjęciowej, kreacja torebki jako baza do dalszej reklamy oraz kreacja sukni rozwinięta z wcześniejszych wizualów z tą samą cyfrową modelką.",
          },
        ],
        decisions: [
          {
            title: "Produkt w centrum kadru",
            text: "W zbliżeniu srebrna nausznica powtarza linię ucha. W szerokim kadrze ciemna suknia odcina się od jasnego nieba.",
          },
          {
            title: "Spójność między formatami",
            text: "Wideo rozwijają wcześniejsze wizuale, dzięki czemu modelka i stylistyka pozostają spójne w obrazie i w ruchu.",
          },
        ],
        outcome:
          "Niewielki zbiór wizualizacji produktowych i kreacji wideo, który pokazuje drogę od referencji do gotowych obrazów i krótkich filmów.",
      },
    },
    scope: {
      en: ["Art direction", "Product visuals", "Motion", "Editorial styling"],
      uk: ["Арт-дирекшн", "Продуктові візуали", "Motion", "Стилізація"],
      pl: ["Art direction", "Wizualizacje produktów", "Motion", "Stylizacja"],
    },
    media: [
      {
        kind: "image",
        src: "media/projects/fashion/01-product-accessory-final.jpg",
        alt: {
          en: "Concept product visual: a silver ear cuff on a digital model with light silver hair.",
          uk: "Концепт продукту: срібний каф на вусі цифрової моделі зі світлим сріблястим волоссям.",
          pl: "Wizual produktu: srebrny ear cuff na cyfrowej modelce o jasnosrebrnych włosach.",
        },
        caption: {
          en: "Accessory visual: ear cuff on a digital model.",
          uk: "Візуал аксесуара: каф на цифровій моделі.",
          pl: "Wizual akcesorium: ear cuff na cyfrowej modelce.",
        },
      },
      {
        kind: "image",
        src: "media/projects/fashion/02-fashion-dress-final-01.jpg",
        alt: {
          en: "Concept fashion visual: a black and white lace dress on a digital model among giant swords on a hillside.",
          uk: "Концепт: чорно-біла мереживна сукня на цифровій моделі серед велетенських мечів на схилі.",
          pl: "Wizual modowy: czarno-biała koronkowa suknia na cyfrowej modelce wśród ogromnych mieczy na zboczu.",
        },
        caption: {
          en: "Dress visual, frame 1.",
          uk: "Візуал сукні, кадр 1.",
          pl: "Wizual sukni, kadr 1.",
        },
      },
      {
        kind: "image",
        src: "media/projects/fashion/03-fashion-dress-final-02.jpg",
        alt: {
          en: "Second dress visual: the digital model leans against a giant sword.",
          uk: "Другий візуал сукні: цифрова модель спирається на величезний меч.",
          pl: "Drugi wizual sukni: cyfrowa modelka opiera się o ogromny miecz.",
        },
        caption: {
          en: "Dress visual, frame 2.",
          uk: "Візуал сукні, кадр 2.",
          pl: "Wizual sukni, kadr 2.",
        },
      },
      {
        kind: "video",
        src: "media/projects/fashion/04-motion-backstage.mp4",
        alt: {
          en: "Short Concept motion piece styled as photoshoot backstage.",
          uk: "Коротке відео в стилі бекстейджу фотосесії.",
          pl: "Krótki materiał wideo, w stylu backstage z sesji zdjęciowej.",
        },
        poster: "media/projects/fashion/07-poster-backstage.jpg",
        caption: {
          en: "Motion: backstage-style piece.",
          uk: "Motion: відео в стилі бекстейджу.",
          pl: "Motion: materiał w stylu backstage.",
        },
      },
      {
        kind: "video",
        src: "media/projects/fashion/05-motion-bag-campaign.mp4",
        alt: {
          en: "Short motion creative for a leather bag, made as a base for future advertising.",
          uk: "Короткий відеокреатив для шкіряної сумки як основа для подальшої реклами.",
          pl: "Krótka kreacja wideo dla skórzanej torebki, przygotowana jako baza do dalszej reklamy.",
        },
        poster: "media/projects/fashion/08-poster-bag-campaign.jpg",
        caption: {
          en: "Motion: bag creative.",
          uk: "Motion: креатив сумки.",
          pl: "Motion: kreacja torebki.",
        },
      },
      {
        kind: "video",
        src: "media/projects/fashion/06-motion-dress-campaign.mp4",
        alt: {
          en: "Motion creative with a red dress fabric moving around a digital model.",
          uk: "Відеокреатив: червона тканина сукні рухається навколо цифрової моделі.",
          pl: "Kreacja wideo: czerwona tkanina sukni porusza się wokół cyfrowej modelki.",
        },
        poster: "media/projects/fashion/09-poster-dress-campaign.jpg",
        caption: {
          en: "Motion: dress creative.",
          uk: "Motion: креатив сукні.",
          pl: "Motion: kreacja sukni.",
        },
      },
    ],
    cover: "media/covers/05-fashion.jpg",
  },
  {
    slug: "darynas-design",
    title: {
      en: "Daryna’s Design",
      uk: "Daryna’s Design",
      pl: "Daryna’s Design",
    },
    summary: {
      en: "A price list that doubles as a design brief. Clients choose services, see the estimated total and send their request via Telegram.",
      uk: "Прайс, у якому можна одразу скласти бриф. Клієнт обирає послуги, бачить орієнтовну суму й надсилає заявку через Telegram.",
      pl: "Cennik, który pozwala od razu przygotować brief. Klient wybiera usługi, widzi szacunkowy koszt i przesyła zapytanie przez Telegram.",
    },
    subtitle: {
      en: "Interactive pricing",
      uk: "Інтерактивний прайс",
      pl: "Interaktywny cennik",
    },
    media: [
      {
        kind: "video",
        src: "media/more-work/service-price-site/01-demo-full.mp4",
        alt: {
          en: "Screen recording of the price site: choosing services, filling in the order and sending it to Telegram.",
          uk: "Запис екрана сайту з прайсом: вибір послуг, оформлення замовлення та надсилання в Telegram.",
          pl: "Nagranie ekranu strony z cennikiem: wybór usług, wypełnienie zamówienia i wysłanie do Telegramu.",
        },
        poster: "media/more-work/service-price-site/02-cover-services.jpg",
      },
      {
        kind: "image",
        src: "media/more-work/service-price-site/02-cover-services.jpg",
        alt: {
          en: "Price list page of the service site with service categories and price ranges.",
          uk: "Сторінка прайс-листа з категоріями послуг і діапазонами цін.",
          pl: "Strona cennika z kategoriami usług i przedziałami cen.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/service-price-site/03-checkout-flow.jpg",
        alt: {
          en: "Checkout panel with the selected services, order details and estimated total.",
          uk: "Панель оформлення з обраними послугами, деталями замовлення та орієнтовною сумою.",
          pl: "Panel zamówienia z wybranymi usługami, szczegółami i szacunkową sumą.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/service-price-site/04-telegram-flow.jpg",
        alt: {
          en: "Telegram message generated from the selection, listing the chosen services and the estimated total.",
          uk: "Повідомлення в Telegram, сформоване з вибору: обрані послуги та орієнтовна сума.",
          pl: "Wiadomość w Telegramie utworzona z wyboru: wybrane usługi i szacunkowa suma.",
        },
      },
    ],
    url: "https://darynas-design.netlify.app/",
    detail: {
      en: "In the order panel, the service list stays visible while you add project details and references. You can change quantities and check the new estimate before you send anything.",
      uk: "Поки додаєш опис і референси, перелік послуг залишається в бічній панелі. Тут можна змінити кількість і перевірити оновлену суму ще до надсилання заявки.",
      pl: "Podczas dodawania opisu i inspiracji lista usług jest cały czas widoczna w panelu bocznym. Przed wysłaniem zapytania można zmienić liczbę pozycji i sprawdzić nową wycenę.",
    },
    cover: "media/covers/06-darynas-design.jpg",
  },
  {
    slug: "yoru-sushi",
    title: {
      en: "Yoru Sushi",
      uk: "Yoru Sushi",
      pl: "Yoru Sushi",
    },
    summary: {
      en: "A late-night sushi bar in Kyiv. I designed the experience from the first look at the menu to a simulated order.",
      uk: "Концепт нічного суші-бару в Києві. Я спроєктувала шлях від першого перегляду меню до тестового замовлення.",
      pl: "Koncepcja nocnego sushi baru w Kijowie. Zaprojektowałam ścieżkę od pierwszego spojrzenia na menu po symulację zamówienia.",
    },
    subtitle: {
      en: "Concept website",
      uk: "Концепт-сайт",
      pl: "Strona koncepcyjna",
    },
    media: [
      {
        kind: "image",
        src: "media/more-work/yoru-sushi/dish.jpg",
        alt: {
          en: "Dish details and price",
          uk: "Склад і ціна страви",
          pl: "Skład i cena dania",
        },
      },
      {
        kind: "image",
        src: "media/more-work/yoru-sushi/basket.jpg",
        alt: {
          en: "Cart with a Philadelphia roll",
          uk: "Кошик із ролом «Філадельфія»",
          pl: "Koszyk z rolką Philadelphia",
        },
      },
    ],
    url: "https://yoru-sushi.netlify.app/",
    detail: {
      en: "I used the gold of the Yoru sign to guide the eye from price to action. Open a dish for its ingredients, add it to the cart, then adjust the quantity without losing your place in the menu.",
      uk: "Золотий акцент із вивіски Yoru веде погляд від ціни до кнопки замовлення. Можна відкрити страву, прочитати склад, додати її в кошик і змінити кількість, не втрачаючи місця в меню.",
      pl: "Złoty akcent z szyldu Yoru prowadzi wzrok od ceny do przycisku zamówienia. Można sprawdzić skład dania, dodać je do koszyka i zmienić liczbę porcji bez utraty miejsca w menu.",
    },
    cover: "media/covers/07-yoru-sushi.jpg",
  },
  {
    slug: "trainova",
    title: {
      en: "Trainova",
      uk: "Trainova",
      pl: "Trainova",
    },
    summary: {
      en: "Identity concept for Trainova: logo, colour system, business cards, signage and branded packaging.",
      uk: "Концепт айдентики для Trainova: логотип, кольорова система, візитки, вивіска та фірмове пакування.",
      pl: "Koncepcja identyfikacji wizualnej Trainova: logo, system kolorów, wizytówki, szyld i opakowania firmowe.",
    },
    subtitle: {
      en: "Brand identity",
      uk: "Айдентика",
      pl: "Identyfikacja wizualna",
    },
    media: [
      {
        kind: "image",
        src: "media/more-work/trainova/04-signage.png",
        alt: {
          en: "Illuminated Trainova sign on a dark facade.",
          uk: "Світлова вивіска Trainova на темному фасаді.",
          pl: "Podświetlany szyld Trainova na ciemnej fasadzie.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/trainova/01-logo-final.png",
        alt: {
          en: "Trainova logo: wordmark with a figure in motion, on black.",
          uk: "Логотип Trainova: шрифтовий знак із фігурою в русі на чорному тлі.",
          pl: "Logo Trainova: logotyp z postacią w ruchu, na czarnym tle.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/trainova/02-color-system.png",
        alt: {
          en: "Trainova colour system: eight swatches with HEX, RGB and CMYK values.",
          uk: "Кольорова система Trainova: вісім кольорів зі значеннями HEX, RGB і CMYK.",
          pl: "System kolorów Trainova: osiem próbek z wartościami HEX, RGB i CMYK.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/trainova/03-business-cards.jpg",
        alt: {
          en: "Trainova business cards, front and back.",
          uk: "Візитки Trainova, лицьовий і зворотний бік.",
          pl: "Wizytówki Trainova, awers i rewers.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/trainova/05-packaging.png",
        alt: {
          en: "Trainova branded packaging: paper bag, tote bag and box.",
          uk: "Фірмове пакування Trainova: паперовий пакет, шопер і коробка.",
          pl: "Opakowania marki Trainova: torba papierowa, torba bawełniana i pudełko.",
        },
      },
    ],
  },
  {
    slug: "retouching",
    title: {
      en: "Retouching",
      uk: "Ретуш",
      pl: "Retusz",
    },
    summary: {
      en: "Portrait retouching and compositing in Photoshop: skin cleanup on a portrait, and a source photo turned into an Instagram ad creative.",
      uk: "Ретуш і композитинг у Photoshop: очищення шкіри на портреті та вихідне фото, перетворене на рекламний креатив для Instagram.",
      pl: "Retusz i kompozycje w Photoshopie: oczyszczenie skóry na portrecie oraz zdjęcie źródłowe przekształcone w kreację reklamową na Instagram.",
    },
    subtitle: {
      en: "Image",
      uk: "Зображення",
      pl: "Obraz",
    },
    media: [
      {
        kind: "image",
        src: "media/more-work/retouching/02-retouch-after.jpg",
        alt: {
          en: "The same portrait after retouching, with cleaned skin and a film-style frame.",
          uk: "Той самий портрет після ретуші: очищена шкіра та рамка в стилі плівки.",
          pl: "Ten sam portret po retuszu: oczyszczona skóra i ramka w stylu kliszy.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/retouching/04-compositing-final.jpg",
        alt: {
          en: "Final Instagram ad creative built from the portrait, with large “Foto Edit” lettering and a price badge.",
          uk: "Фінальний рекламний креатив для Instagram на основі портрета з великим написом «Foto Edit» і ціновим бейджем.",
          pl: "Finalna kreacja reklamowa na Instagram oparta na portrecie, z dużym napisem „Foto Edit” i plakietką z ceną.",
        },
      },
    ],
    pairs: [
      {
        before: {
          kind: "image",
          src: "media/more-work/retouching/01-retouch-before.jpg",
          alt: {
            en: "Portrait before retouching, with visible skin texture and blemishes.",
            uk: "Портрет до ретуші з помітною текстурою шкіри та висипаннями.",
            pl: "Portret przed retuszem, z widoczną teksturą skóry i niedoskonałościami.",
          },
        },
        after: {
          kind: "image",
          src: "media/more-work/retouching/02-retouch-after.jpg",
          alt: {
            en: "The same portrait after retouching, with cleaned skin and a film-style frame.",
            uk: "Той самий портрет після ретуші: очищена шкіра та рамка в стилі плівки.",
            pl: "Ten sam portret po retuszu: oczyszczona skóra i ramka w stylu kliszy.",
          },
        },
        caption: {
          en: "Portrait retouching",
          uk: "Ретуш портрета",
          pl: "Retusz portretu",
        },
      },
      {
        before: {
          kind: "image",
          src: "media/more-work/retouching/03-compositing-input.png",
          alt: {
            en: "Source portrait for compositing: a smiling woman against a yellow background.",
            uk: "Вихідний портрет для композитингу: усміхнена жінка на жовтому тлі.",
            pl: "Portret źródłowy do kompozycji: uśmiechnięta kobieta na żółtym tle.",
          },
        },
        after: {
          kind: "image",
          src: "media/more-work/retouching/04-compositing-final.jpg",
          alt: {
            en: "Final Instagram ad creative built from the portrait, with large “Foto Edit” lettering and a price badge.",
            uk: "Фінальний рекламний креатив для Instagram на основі портрета з великим написом «Foto Edit» і ціновим бейджем.",
            pl: "Finalna kreacja reklamowa na Instagram oparta na portrecie, z dużym napisem „Foto Edit” i plakietką z ceną.",
          },
        },
        caption: {
          en: "From a photograph to an ad",
          uk: "Від фотографії до реклами",
          pl: "Od zdjęcia do reklamy",
        },
      },
    ],
  },
  {
    slug: "photography",
    title: {
      en: "Photography",
      uk: "Фотографія",
      pl: "Fotografia",
    },
    summary: {
      en: "Portrait photography: shooting and processing.",
      uk: "Портретна фотографія: зйомка та обробка.",
      pl: "Fotografia portretowa: zdjęcia i obróbka.",
    },
    subtitle: {
      en: "Photo",
      uk: "Фото",
      pl: "Zdjęcia",
    },
    media: [
      {
        kind: "image",
        src: "media/more-work/photography/01-photo.jpg",
        alt: {
          en: "Portrait of a man in sunglasses and a dark coat beside a sheer curtain.",
          uk: "Портрет чоловіка в сонцезахисних окулярах і темному пальті біля прозорої штори.",
          pl: "Portret mężczyzny w okularach przeciwsłonecznych i ciemnym płaszczu przy zwiewnej firanie.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/photography/02-photo.jpg",
        alt: {
          en: "Portrait of a woman in glasses and a light suit, with motion blur.",
          uk: "Портрет жінки в окулярах і світлому костюмі з ефектом руху.",
          pl: "Portret kobiety w okularach i jasnym garniturze, z rozmyciem ruchu.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/photography/03-photo.jpg",
        alt: {
          en: "Portrait of a man holding a folding fan.",
          uk: "Портрет чоловіка з віялом.",
          pl: "Portret mężczyzny z wachlarzem.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/photography/04-photo.jpg",
        alt: {
          en: "Low-light portrait of a man in sunglasses.",
          uk: "Портрет чоловіка в сонцезахисних окулярах при слабкому світлі.",
          pl: "Portret mężczyzny w okularach przeciwsłonecznych w słabym świetle.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/photography/05-photo.jpg",
        alt: {
          en: "Full-length portrait of a man with a folding fan in front of a bright window.",
          uk: "Портрет чоловіка на повний зріст з віялом на тлі світлого вікна.",
          pl: "Portret mężczyzny w całej postaci z wachlarzem na tle jasnego okna.",
        },
      },
      {
        kind: "image",
        src: "media/more-work/photography/06-photo.jpg",
        alt: {
          en: "Outdoor portrait of a woman at sunset with one arm raised.",
          uk: "Портрет жінки надворі на заході сонця з піднятою рукою.",
          pl: "Portret kobiety na zewnątrz o zachodzie słońca, z uniesioną ręką.",
        },
      },
    ],
  },
];
const labels = {
  en: {
    a11y: {
      skip: "Skip to content",
      mainNav: "Main navigation",
      footerNav: "Footer navigation",
      language: "Language",
      currentLanguage: "current language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      home: "Daryna Pavlenko, back to the top of the home page",
      opensNewTab: "opens in a new tab",
    },
    nav: {
      work: "Work",
      about: "About",
      capabilities: "Capabilities",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
    },
    tools: {
      figma: "Figma",
      photoshop: "Photoshop",
      html: "HTML",
      css: "CSS",
      javascript: "JavaScript",
      expivi: "Expivi",
      modelling: "Digital modelling",
    },
    case: {
      case: "Case",
      close: "Close",
      allWork: "All work",
      dialogLabel: "Case study: {title}",
      role: "Role",
      scope: "Scope",
      tools: "Tools",
      disciplines: "Disciplines",
      overview: "Overview",
      challenge: "Challenge",
      myRole: "My role",
      process: "Process",
      decisions: "Key design decisions",
      beforeAfter: "Before / After",
      before: "Before",
      after: "After",
      selectedMedia: "Final design / Selected media",
      demo: "Live prototype",
      outcome: "Outcome",
      nextProject: "Next project",
      livePrototype: "Live prototype",
      liveSite: "Live site",
      conceptDemo: "Concept demo",
      compare: "Drag to compare before and after",
      atAGlance: "At a glance",
      coverKicker: "Case",
      shiftTitle: "Before → After",
      shiftBefore: "Before",
      shiftAfter: "After",
      shiftScale: "Scale from before to after",
      shiftHint: "Drag the scale or use the arrow keys",
      compareTitle: "Side by side",
      stepOf: "Step {n} of {total}",
      prevStep: "Previous step",
      nextStep: "Next step",
      readProgress: "Reading progress",
    },
    capabilities: {
      title: "Capabilities",
      intro: "Six areas of work, from interface to image.",
      groups: [
        {
          title: "Web & UI Design",
          text: "Responsive interfaces, websites and interactive prototypes.",
        },
        {
          title: "Visual Systems",
          text: "Typography, icon systems, patterns and visual consistency.",
        },
        {
          title: "Digital Content",
          text: "Campaign visuals, social assets and web graphics.",
        },
        {
          title: "Retouching",
          text: "Photo correction, cleanup and visual enhancement.",
        },
        {
          title: "Art Direction & Motion",
          text: "Product stills, fashion editorials and short films.",
        },
        {
          title: "Rapid Prototyping",
          text: "Working prototypes in HTML, CSS and JavaScript.",
        },
      ],
      toolsLabel: "Tools",
    },
  },
  uk: {
    a11y: {
      skip: "Перейти до змісту",
      mainNav: "Основна навігація",
      footerNav: "Навігація у футері",
      language: "Мова",
      currentLanguage: "поточна мова",
      openMenu: "Відкрити меню",
      closeMenu: "Закрити меню",
      home: "Дарина Павленко, на початок головної сторінки",
      opensNewTab: "відкривається в новій вкладці",
    },
    nav: {
      work: "Роботи",
      about: "Про Дарину",
      capabilities: "Компетенції",
      contact: "Контакти",
      menu: "Меню",
      close: "Закрити",
    },
    tools: {
      figma: "Figma",
      photoshop: "Photoshop",
      html: "HTML",
      css: "CSS",
      javascript: "JavaScript",
      expivi: "Expivi",
      modelling: "Цифрове моделювання",
    },
    case: {
      case: "Кейс",
      close: "Закрити",
      allWork: "Усі роботи",
      dialogLabel: "Кейс: {title}",
      role: "Роль",
      scope: "Обсяг робіт",
      tools: "Інструменти",
      disciplines: "Напрями",
      overview: "Огляд",
      challenge: "Задача",
      myRole: "Моя роль",
      process: "Процес",
      decisions: "Ключові дизайн-рішення",
      beforeAfter: "До / Після",
      before: "До",
      after: "Після",
      selectedMedia: "Фінальний дизайн / Вибрані матеріали",
      demo: "Інтерактивний прототип",
      outcome: "Результат",
      nextProject: "Наступний проєкт",
      livePrototype: "Відкрити прототип",
      liveSite: "Відкрити сайт",
      conceptDemo: "Концепт-демо",
      compare: "Перетягніть, щоб порівняти до і після",
      atAGlance: "Коротко",
      coverKicker: "Кейс",
      shiftTitle: "Було → Стало",
      shiftBefore: "Було",
      shiftAfter: "Стало",
      shiftScale: "Шкала від «було» до «стало»",
      shiftHint: "Потягни шкалу або натисни стрілки",
      compareTitle: "Порівняння",
      stepOf: "Крок {n} з {total}",
      prevStep: "Попередній крок",
      nextStep: "Наступний крок",
      readProgress: "Прогрес читання",
    },
    capabilities: {
      title: "Компетенції",
      intro: "Шість напрямів роботи: від інтерфейсу до зображення.",
      groups: [
        {
          title: "Web & UI дизайн",
          text: "Адаптивні інтерфейси, сайти та інтерактивні прототипи.",
        },
        {
          title: "Візуальні системи",
          text: "Типографіка, системи іконок, патерни та візуальна цілісність.",
        },
        {
          title: "Digital-контент",
          text: "Візуали для кампаній, матеріали для соцмереж і вебграфіка.",
        },
        {
          title: "Ретуш",
          text: "Корекція фото, чистка та покращення зображень.",
        },
        {
          title: "Артдирекція та відео",
          text: "Предметні композиції, модні серії та короткі відео.",
        },
        {
          title: "Швидке прототипування",
          text: "Інтерактивні концепти, HTML/CSS/JS і швидке освоєння нових цифрових інструментів.",
        },
      ],
      toolsLabel: "Інструменти",
    },
  },
  pl: {
    a11y: {
      skip: "Przejdź do treści",
      mainNav: "Nawigacja główna",
      footerNav: "Nawigacja w stopce",
      language: "Język",
      currentLanguage: "bieżący język",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
      home: "Daryna Pavlenko, powrót na początek strony głównej",
      opensNewTab: "otwiera się w nowej karcie",
    },
    nav: {
      work: "Projekty",
      about: "O Darynie",
      capabilities: "Kompetencje",
      contact: "Kontakt",
      menu: "Menu",
      close: "Zamknij",
    },
    tools: {
      figma: "Figma",
      photoshop: "Photoshop",
      html: "HTML",
      css: "CSS",
      javascript: "JavaScript",
      expivi: "Expivi",
      modelling: "Modelowanie cyfrowe",
    },
    case: {
      case: "Case study",
      close: "Zamknij",
      allWork: "Wszystkie projekty",
      dialogLabel: "Case study: {title}",
      role: "Rola",
      scope: "Zakres",
      tools: "Narzędzia",
      disciplines: "Obszary",
      overview: "Opis",
      challenge: "Wyzwanie",
      myRole: "Moja rola",
      process: "Proces",
      decisions: "Kluczowe decyzje projektowe",
      beforeAfter: "Przed / Po",
      before: "Przed",
      after: "Po",
      selectedMedia: "Finalny projekt / Wybrane materiały",
      demo: "Prototyp na żywo",
      outcome: "Rezultat",
      nextProject: "Następny projekt",
      livePrototype: "Otwórz prototyp",
      liveSite: "Otwórz stronę",
      conceptDemo: "Demo koncepcji",
      compare: "Przeciągnij, aby porównać przed i po",
      atAGlance: "W skrócie",
      coverKicker: "Projekt",
      shiftTitle: "Przed → Po",
      shiftBefore: "Przed",
      shiftAfter: "Po",
      shiftScale: "Skala od „przed” do „po”",
      shiftHint: "Przeciągnij skalę albo użyj strzałek",
      compareTitle: "Porównanie",
      stepOf: "Krok {n} z {total}",
      prevStep: "Poprzedni krok",
      nextStep: "Następny krok",
      readProgress: "Postęp czytania",
    },
    capabilities: {
      title: "Kompetencje",
      intro: "Sześć obszarów pracy, od interfejsu po obraz.",
      groups: [
        {
          title: "Projektowanie Web & UI",
          text: "Responsywne interfejsy, strony internetowe i interaktywne prototypy.",
        },
        {
          title: "Systemy wizualne",
          text: "Typografia, systemy ikon, patterny i spójność wizualna.",
        },
        {
          title: "Treści digital",
          text: "Grafiki kampanijne, materiały do social mediów i grafika na strony.",
        },
        {
          title: "Retusz",
          text: "Korekta zdjęć, czyszczenie i poprawa jakości obrazu.",
        },
        {
          title: "Kierunek artystyczny i wideo",
          text: "Kadry produktowe, sesje modowe i krótkie filmy.",
        },
        {
          title: "Szybkie prototypowanie",
          text: "Interaktywne koncepcje, HTML/CSS/JS i szybkie opanowywanie nowych narzędzi.",
        },
      ],
      toolsLabel: "Narzędzia",
    },
  },
};
