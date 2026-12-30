// Icons, display name and descriptions in EN, UK and PL.
const toolkitItems = [
  [
    "figma",
    "Figma",
    "I design interfaces and test the flow between screens.",
    "Проєктую інтерфейси й перевіряю переходи між екранами.",
    "Projektuję interfejsy i sprawdzam przejścia między ekranami.",
  ],
  [
    "adobe-photoshop",
    "Adobe Photoshop",
    "Basic proficiency. I retouch photos and make simple edits.",
    "Базовий рівень. Ретушую фото й коригую зображення.",
    "Poziom podstawowy. Retuszuję zdjęcia i poprawiam obrazy.",
  ],
  [
    "canva",
    "Canva",
    "I adapt campaign visuals for different social formats.",
    "Адаптую візуали кампаній для різних форматів соцмереж.",
    "Dopasowuję grafiki do różnych formatów w mediach społecznościowych.",
  ],
  [
    "adobe-lightroom",
    "Lightroom",
    "I balance light and colour across a photo series.",
    "Вирівнюю світло й колір у серії фотографій.",
    "Wyrównuję światło i kolory w serii zdjęć.",
  ],
  [
    "picsart",
    "Picsart",
    "I combine photos, textures and cutouts into collages.",
    "Поєдную фото, текстури й вирізані фрагменти в колажах.",
    "Łączę zdjęcia, tekstury i wycinki w kolaże.",
  ],
  [
    "capcut.ico",
    "CapCut",
    "I cut short videos and time the transitions.",
    "Монтую короткі відео й підбираю ритм переходів.",
    "Montuję krótkie filmy i dopasowuję rytm przejść.",
  ],
  [
    "flow.png",
    "Google Flow",
    "I turn visual ideas into short video scenes.",
    "Перетворюю візуальні ідеї на короткі відеосцени.",
    "Zamieniam pomysły wizualne w krótkie sceny filmowe.",
  ],
  [
    "kling",
    "Kling AI",
    "I animate still images and explore camera movement.",
    "Оживляю статичні кадри й експериментую з рухом камери.",
    "Ożywiam statyczne kadry i eksperymentuję z ruchem kamery.",
  ],
  [
    "gemini",
    "Gemini",
    "I explore different directions for a creative brief.",
    "Шукаю різні підходи до творчого брифу.",
    "Szukam różnych sposobów na realizację briefu.",
  ],
  [
    "nanobanana",
    "Nano Banana",
    "I try new lighting, backgrounds and compositions.",
    "Пробую різне освітлення, тло й композицію кадру.",
    "Testuję oświetlenie, tło i kompozycję kadru.",
  ],
  [
    "ideogram",
    "Ideogram",
    "I explore how lettering fits into an image.",
    "Експериментую з написами всередині зображень.",
    "Sprawdzam, jak wkomponować napisy w obraz.",
  ],
  [
    "openai",
    "ChatGPT",
    "I organise research and refine interface copy.",
    "Структурую матеріали й редагую тексти інтерфейсів.",
    "Porządkuję materiały i dopracowuję teksty interfejsów.",
  ],
  [
    "claude",
    "Claude",
    "I explore page structure and prototype interactions.",
    "Продумую структуру сторінок і перевіряю ідеї в прототипах.",
    "Planuję strukturę stron i testuję pomysły w prototypach.",
  ],
  [
    "html-5 css-3 javascript",
    "HTML · CSS · JavaScript",
    "I build interactive HTML prototypes for desktop and mobile.",
    "Створюю інтерактивні HTML-прототипи для комп’ютерів і телефонів.",
    "Tworzę interaktywne prototypy HTML na komputer i telefon.",
  ],
  [
    "codex",
    "Codex",
    "I describe an interaction, then test and refine the code.",
    "Описую бажану взаємодію, тестую результат і допрацьовую код.",
    "Opisuję interakcję, testuję efekt i dopracowuję kod.",
  ],
  [
    "netlify-icon",
    "Netlify",
    "I publish websites and share working demos.",
    "Публікую сайти й ділюся робочими демоверсіями.",
    "Publikuję strony i udostępniam działające wersje demo.",
  ],
];

let currentTool = 0;
let toolkitPaused = matchMedia("(prefers-reduced-motion: reduce)").matches;
function toolkit() {
  const label = t(
    "My <em>toolkit</em>",
    "Мої <em>інструменти</em>",
    "Moje <em>narzędzia</em>",
  );
  const icon = (key) =>
    '<img draggable="false" loading="lazy" alt="" src="assets/tools/' +
    key +
    (key.includes(".") ? "" : ".svg") +
    '">';
  const group = toolkitItems
    .map(
      ([key, name], i) =>
        `<button class="tool" data-index="${i}" aria-label="${name}" tabindex="-1"><span>${key.split(" ").map(icon).join("")}</span></button>`,
    )
    .join("");
  return `<section id="toolkit" aria-labelledby="toolTitle">
 <div class="kitHead"><h2 id="toolTitle">${label}</h2><div class="kitControls">
 <button class="prevTool" aria-label="${L.prevStep}">${arrow}</button>
 <button class="kitPlay"></button>
 <button class="nextTool" aria-label="${L.nextStep}">${arrow}</button></div></div>
 <div class="toolStrip" role="group" aria-label="${t("Explore tools", "Переглянути інструменти", "Przeglądaj narzędzia")}">${group.repeat(3)}</div>
 <div class="toolInfo" aria-live="off" aria-atomic="true"><h3></h3><p></p></div></section>`;
}
let disposeKit = () => {};
function mountToolkit() {
  const kit = $("#toolkit"),
    strip = $(".toolStrip"),
    buttons = [...strip.children],
    n = toolkitItems.length;
  const info = $(".toolInfo"),
    play = $(".kitPlay"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let timer,
    idle,
    visible = false,
    over = false,
    drag = null,
    block = false,
    focus = false,
    previous = -1;
  const width = () => buttons[0].offsetWidth;
  const center = (i) =>
    buttons[i].offsetLeft + width() / 2 - strip.clientWidth / 2;
  const nearest = () => Math.round((strip.scrollLeft - center(0)) / width());
  function display(i) {
    if (previous === i || !buttons[i]) return;
    const anchor = nearest();
    previous = i;
    currentTool = i % n;
    const [, name, en, uk, pl] = toolkitItems[currentTool];
    buttons.forEach((b, k) => {
      b.tabIndex = k === i ? 0 : -1;
      b.setAttribute("aria-pressed", k === i);
      if (
        b !== document.activeElement &&
        Math.abs(k - anchor) > Math.floor(strip.clientWidth / width() / 2)
      )
        b.setAttribute("aria-hidden", "true");
      else b.removeAttribute("aria-hidden");
    });
    info.querySelector("h3").textContent = name;
    info.querySelector("p").textContent = t(en, uk, pl);
    if (!reduce.matches)
      info.animate(
        [
          { opacity: 0.55, transform: "translateY(3px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 240 },
      );
  }
  function schedule() {
    clearTimeout(timer);
    if (
      visible &&
      !over &&
      !focus &&
      !toolkitPaused &&
      !drag &&
      !document.hidden
    )
      timer = setTimeout(() => move(1), 4100);
  }
  function go(i, instant = false) {
    strip.scrollTo({
      left: center(i),
      behavior: instant || reduce.matches ? "instant" : "smooth",
    });
    if (instant || reduce.matches) display(i);
    schedule();
  }
  function move(dir) {
    go(nearest() + dir);
  }
  function settle() {
    if (drag) return;
    const i = nearest();
    if (i < n || i >= 2 * n) go(n + (i % n), true);
    if (strip.contains(document.activeElement))
      buttons[previous].focus({ preventScroll: true });
    schedule();
  }
  strip.onscroll = () => {
    clearTimeout(idle);
    clearTimeout(timer);
    display(nearest());
    idle = setTimeout(settle, 170);
  };
  function updatePlay() {
    const label = toolkitPaused
      ? t("Play", "Відтворити", "Odtwórz")
      : t("Pause", "Пауза", "Pauza");
    play.setAttribute("aria-label", label);
    play.title = label;
    play.classList.toggle("stopped", toolkitPaused);
    info.setAttribute("aria-live", toolkitPaused || focus ? "polite" : "off");
    schedule();
  }
  function manual() {
    toolkitPaused = true;
    updatePlay();
  }
  play.onclick = () => {
    toolkitPaused = !toolkitPaused;
    focus = false;
    updatePlay();
  };
  $(".prevTool").onclick = () => {
    manual();
    move(-1);
  };
  $(".nextTool").onclick = () => {
    manual();
    move(1);
  };
  strip.onpointerenter = (e) => {
    if (e.pointerType === "mouse") {
      over = true;
      schedule();
    }
  };
  strip.onpointerleave = () => {
    over = false;
    if (!drag) display(nearest());
    schedule();
  };
  strip.onpointerover = (e) => {
    const button = e.target.closest(".tool");
    if (
      !button ||
      drag ||
      e.pointerType !== "mouse" ||
      strip.contains(document.activeElement)
    )
      return;
    display(+button.dataset.index);
  };
  strip.onpointerdown = (e) => {
    block = false;
    if (e.pointerType === "touch") {
      manual();
      return;
    }
    if (e.button === 0) drag = { x: e.clientX, left: strip.scrollLeft };
  };
  strip.onpointermove = (e) => {
    if (!drag) return;
    if (!e.buttons) {
      drag = null;
      return;
    }
    const delta = drag.x - e.clientX;
    if (Math.abs(delta) > 6 && !block) {
      block = true;
      manual();
      strip.setPointerCapture(e.pointerId);
      strip.classList.add("pulling");
    }
    if (block) strip.scrollLeft = drag.left + delta;
  };
  strip.onpointerup = strip.onpointercancel = () => {
    drag = null;
    strip.classList.remove("pulling");
    if (block) go(nearest());
  };
  strip.onclick = (e) => {
    const b = e.target.closest(".tool");
    if (!block && b) {
      manual();
      go(+b.dataset.index);
    }
  };
  kit.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      manual();
      move(e.key === "ArrowLeft" ? -1 : 1);
    }
  };
  kit.onfocusin = () => {
    focus = true;
    schedule();
  };
  kit.onfocusout = (e) => {
    if (!kit.contains(e.relatedTarget)) {
      focus = false;
      schedule();
    }
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    },
    { threshold: 0.25 },
  );
  observer.observe(strip);
  const resize = new ResizeObserver(() => go(n + currentTool, true));
  resize.observe(strip);
  document.addEventListener("visibilitychange", schedule);
  disposeKit = () => {
    clearTimeout(timer);
    clearTimeout(idle);
    observer.disconnect();
    resize.disconnect();
    document.removeEventListener("visibilitychange", schedule);
  };
  go(n + currentTool, true);
  updatePlay();
}
