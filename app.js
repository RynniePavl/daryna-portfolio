const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const t = (en, uk) => (lang === "en" ? en : uk),
  copy = (pair) => t(...pair);
const icon = (id, cls = "") =>
  '<svg aria-hidden="true" class="icon ' +
  cls +
  '"><use href="#' +
  id +
  '"/></svg>';
const cards = $(".cards"),
  detail = $("#detail"),
  viewer = $("#viewer"),
  demo = $("#demo");
let lang = "en",
  current = 4,
  grid = false,
  pointer = null;
try {
  if (localStorage.getItem("language") === "uk") lang = "uk";
} catch {}
const n = projects.length,
  wrap = (i) => ((i % n) + n) % n;
const offset = (i) => wrap(i - current + 3) - 3;
const email = "daryna.pavlenkoo@gmail.com";
const cover = (p) =>
  '<img src="' +
  p.src +
  '" width="1920" height="1440" draggable="false" alt="' +
  p.name +
  " — " +
  copy(p.type) +
  '">';
function makeCards() {
  cards.innerHTML = projects
    .map(
      (p) =>
        '<button class="card">' +
        cover(p) +
        '<span class="open">' +
        icon("out") +
        "</span></button>",
    )
    .join("");
  [...cards.children].forEach(
    (el, i) =>
      (el.onclick = (e) => {
        if (e.detail && performance.now() < suppressClickUntil) return;
        if (grid || current === i) location.hash = projects[i].slug;
        else select(i);
      }),
  );
  const end = document.createElement("a");
  end.href = "#contact";
  end.className = "endContact";
  end.innerHTML =
    '<svg class="flower"><use href="#burst"/></svg><span>' +
    t("Let’s <em>talk</em>", "На зв’язку") +
    "</span>" +
    icon("out");
  cards.append(end);
  select(current);
}
function select(i) {
  current = wrap(i);
  $$(".card").forEach((card, j) => {
    const step = offset(j),
      d = Math.abs(step);
    card.classList.toggle("current", !d && !grid);
    card.tabIndex = grid || !d ? 0 : -1;
    card.setAttribute(
      "aria-label",
      (grid || !d ? t("Open ", "Відкрити ") : t("Select ", "Обрати ")) +
        projects[j].name,
    );
    card.style.zIndex = 4 - d;
    card.style.setProperty("--x", "calc(var(--gap) * " + step + ")");
    card.style.setProperty(
      "--y",
      "calc(var(--rise) * " + [0, 1.06, 2.77, 5][d] + ")",
    );
    card.style.setProperty("--r", step * 7.5 + "deg");
    card.style.setProperty("--scale", 1 - d * 0.078);
    card.style.opacity = grid || d < 3 ? 1 : 0;
    card.style.visibility = !grid && d > 2 ? "hidden" : "visible";
  });
  $(".count b").textContent = projects[current].num;
  $("#announcement").textContent =
    projects[current].num + " " + projects[current].name;
}
function mode(isGrid) {
  grid = isGrid;
  $(".home").classList.toggle("grid", grid);
  $("#gridMode").setAttribute("aria-pressed", grid);
  $("#deckMode").setAttribute("aria-pressed", !grid);
  cards.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  select(current);
  cards.animate(
    [
      { opacity: 0.42, transform: "translateY(12px)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: reduce() ? 0 : 330 },
  );
}
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#deckMode").onclick = () => mode(false);
$("#gridMode").onclick = () => mode(true);
$(".prev").onclick = () => select(current - 1);
$(".next").onclick = () => select(current + 1);
$(".shuffle").onclick = () => {
  if (grid) {
    mode(false);
    window.scrollTo(0, 0);
  }
  const i = wrap(current + 1 + Math.floor(Math.random() * (n - 1)));
  select(i);
  if (!reduce())
    cards.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(.94) rotate(-2deg)" },
        { transform: "scale(1)" },
      ],
      { duration: 470, easing: "ease-in-out" },
    );
};
let suppressClickUntil = 0;
cards.onpointerdown = (e) => {
  if (grid || !e.isPrimary || e.button !== 0) return;
  pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
};
cards.onpointermove = (e) => {
  if (!pointer || pointer.id !== e.pointerId) return;
  const dx = e.clientX - pointer.x;
  if (!pointer.drag) {
    if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - pointer.y))
      return;
    cards.setPointerCapture(e.pointerId);
    pointer.drag = true;
    cards.classList.add("dragging");
  }
  const move = Math.min(innerWidth * 0.36, Math.max(-innerWidth * 0.36, dx));
  cards.children[current].style.translate = move + "px 0";
  cards.children[current].style.setProperty("--tilt", move * 0.032 + "deg");
};
function release(e) {
  if (!pointer || pointer.id !== e.pointerId) return;
  if (pointer.drag) {
    suppressClickUntil = performance.now() + 240;
    const dx = e.clientX - pointer.x;
    cards.classList.remove("dragging");
    cards.children[current].style.translate = "";
    cards.children[current].style.removeProperty("--tilt");
    if (
      e.type === "pointerup" &&
      Math.abs(dx) > Math.min(50, innerWidth * 0.09)
    )
      select(current - Math.sign(dx));
  }
  pointer = null;
}
window.addEventListener("pointerup", release);
window.addEventListener("pointercancel", release);
document.addEventListener("keydown", (e) => {
  if (detail.open || grid || e.altKey || e.ctrlKey || e.metaKey) return;
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    const focus = cards.contains(document.activeElement);
    select(current + (e.key === "ArrowRight" ? 1 : -1));
    if (focus) cards.children[current].focus({ preventScroll: true });
  }
});
function language(l) {
  lang = l;
  document.documentElement.lang = l;
  $$("[data-en]").forEach((e) => (e.textContent = e.dataset[l]));
  $$("[data-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.lang === l),
  );
  $(".prev").ariaLabel = t("Previous project", "Попередній проєкт");
  $(".next").ariaLabel = t("Next project", "Наступний проєкт");
  $(".showcase").ariaLabel = t("Selected work", "Вибрані роботи");
  $(".shuffle").ariaLabel = t("Shuffle projects", "Перемішати роботи");
  makeCards();
}
$$("[data-lang]").forEach(
  (b) =>
    (b.onclick = () => {
      language(b.dataset.lang);
      try {
        localStorage.setItem("language", lang);
      } catch {}
    }),
);
language(lang);
const contactMarkup =
  () => `<div class="reach"><a href="mailto:${email}">${email} ${icon("out")}</a>
<button id="copy">${t("Copy email", "Копіювати адресу")}</button></div>`;
const closeButton = (label) =>
  `<button class="round close" aria-label="${label}">${icon("cross")}</button>`;
function closePanel() {
  detail.close();
  history.replaceState(null, "", location.pathname + location.search);
  document.title = "Daryna Pavlenko — UI/UX & Visual Designer";
}
function display() {
  const slug = location.hash.slice(1);
  const i = projects.findIndex((p) => p.slug === slug),
    p = projects[i];
  if (viewer.open) viewer.close();
  if (demo.open) demo.close();
  if (!p && !["contact", "about"].includes(slug)) {
    if (detail.open) closePanel();
    return;
  }
  const about = slug === "about",
    next = projects[wrap(i + 1)];
  if (p) select(i);
  document.title =
    (p ? p.name : about ? t("About", "Про мене") : t("Contact", "Контакти")) +
    " — Daryna Pavlenko";
  detail.className = p ? "project" : "info";
  detail.innerHTML =
    `<div class="bar"><button class="return">${icon("arrow", "back")}${t("All work", "Усі роботи")}</button>
 <span>${p ? t("Case ", "Кейс ") + p.num + " / 07" : "Daryna Pavlenko"}</span>${closeButton(t("Close", "Закрити"))}</div>` +
    (p
      ? `<article><div class="split">
 <div class="summary"><span class="label">${copy(p.type)}</span>
 <h2 id="heading">${p.name}</h2><p>${copy(p.lead)}</p>
 ${
   i === 1
     ? `<div class="links"><button class="pill start">${t("Try the demo", "Спробувати демо")} ${icon("arrow")}</button>
 <a href="https://www.figma.com/proto/A5rHbCHs1OFT1x4I7QdVKg/STELLA-SITE?node-id=64-3280&amp;t=avLzBJk3fFPdyGVU-1" target="_blank" rel="noopener noreferrer">Figma ${icon("out")}</a></div>`
     : ""
 }</div>
 <button class="picture" aria-label="${t("Enlarge", "Збільшити")} ${p.name}">${projectArt(p)}<span class="open">${icon("out")}</span></button></div>
 <div class="notes"><h3>${copy(p.detail)}</h3><div><p>${copy(p.context)}</p><p>${copy(p.solution)}</p></div></div>
 ${i === 1 ? stellaGallery() : ""}
 <a class="following" href="#${next.slug}"><span>${t("Next project", "Далі")} <em>${next.num}</em></span><strong>${next.name}</strong>${icon("arrow")}</a></article>`
      : `<article><svg class="flower"><use href="#burst"/></svg><h2 id="heading">${about ? t("Hi, I’m <em>Daryna</em>", "Привіт, я Дарина") : t("Let’s <em>talk</em>", "На зв’язку")}</h2>
 <p>${about ? t("I’m a UI/UX and visual designer. I design websites, touchscreen interfaces and visual identities. My projects range from a digital memorial in Zhytomyr to a configurator for custom products.", "Я UI/UX та візуальна дизайнерка. Створюю сайти, сенсорні інтерфейси й айдентику. Серед моїх робіт є цифровий меморіал у Житомирі та конфігуратор виробів на замовлення.") : t("Have a project in mind? Tell me what you’re making, who it’s for and when you’d like to launch.", "Маєш ідею проєкту? Розкажи, що хочеш створити, для кого й коли плануєш запуск.")}</p>
 ${contactMarkup()}</article>`);
  $(".return").onclick = $("#detail .close").onclick = closePanel;
  if (p) {
    $(".picture").onclick = () => zoom(p);
    $$(".start").forEach(
      (el) => (el.onclick = () => openDemo(el.dataset.screen)),
    );
  } else {
    $("#copy").onclick = async (e) => {
      const button = e.currentTarget;
      try {
        await navigator.clipboard.writeText(email);
        button.textContent = t("Copied!", "Скопійовано!");
      } catch {
        const range = document.createRange();
        range.selectNodeContents($(".reach a"));
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        button.textContent = t("Select & copy", "Скопіюй виділене");
      }
    };
  }
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
  $(".return").focus({ preventScroll: true });
}
function zoom(p) {
  viewer.innerHTML = closeButton(t("Close", "Закрити")) + cover(p);
  viewer.showModal();
  viewer.scrollTop = viewer.scrollLeft = 0;
  viewer.onclick = (e) => {
    if (e.target.tagName !== "IMG") {
      viewer.close();
      return;
    }
    const x = e.offsetX / e.target.width,
      y = e.offsetY / e.target.height;
    viewer.classList.toggle("zoom");
    viewer.scrollLeft = x * viewer.scrollWidth - viewer.clientWidth / 2;
    viewer.scrollTop = y * viewer.scrollHeight - viewer.clientHeight / 2;
  };
  viewer.onclose = () => viewer.classList.remove("zoom");
}
detail.oncancel = (e) => {
  e.preventDefault();
  closePanel();
};
detail.onclick = (e) => {
  if (e.target !== detail) return;
  const rect = detail.getBoundingClientRect();
  if (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  )
    closePanel();
};
window.addEventListener("hashchange", display);
document.addEventListener("DOMContentLoaded", display);
$$('a[href="#work"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      mode(false);
      window.scrollTo(0, 0);
    }),
);
function projectArt(p) {
  const crop = (x, y, w, h, angle) =>
    `<span class="fragment" style="aspect-ratio:${w}/${h}"><img alt="" src="${p.src}" style="width:${80000 / w}%;transform:rotate(${angle}deg) translate(${-x / 8}%,${-y / 6}%)"></span>`;
  if (p.slug === "memorial") return cover(p);
  const paired =
    p.slug === "ai"
      ? crop(579, 60, 166, 348, -7)
      : p.slug === "darynas-design"
        ? crop(173, 84, 236, 354, 6)
        : "";
  return `<span class="art ${p.slug}">${paired && p.slug === "darynas-design" ? paired : ""}${crop(...artwork[p.slug])}${p.slug === "ai" ? paired : ""}</span>`;
}
// Treat one horizontal trackpad gesture as a single page turn.
let accumulatedX = 0,
  lastWheel = 0,
  turned = false;
cards.addEventListener(
  "wheel",
  (event) => {
    if (
      grid ||
      event.ctrlKey ||
      Math.abs(event.deltaX) <= Math.abs(event.deltaY)
    )
      return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 160) {
      accumulatedX = 0;
      turned = false;
    }
    lastWheel = now;
    accumulatedX += event.deltaX;
    if (!turned && Math.abs(accumulatedX) > 32) {
      select(current + Math.sign(accumulatedX));
      turned = true;
    }
  },
  { passive: false },
);
