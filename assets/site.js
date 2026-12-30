const $ = (s) => document.querySelector(s),
  root = $("#root"),
  modal = $("#zoom"),
  email = "daryna.pavlenkoo@gmail.com";
let lastEntry,
  lang,
  active,
  d,
  L,
  mode = "grid",
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
const t = (en, uk, pl) => ({ en, uk, pl })[lang],
  txt = (o) => o?.[lang] || "",
  num = (i) => String(i + 1).padStart(2, "0");
const perch = '<span class="perch" aria-hidden="true"></span>';
const arrow =
  '<svg viewBox="0 0 24 24" aria-hidden="true" class="arr"><path d="M4 20 20 4M4 4h16v16"/></svg>';
const href = (id) => "#" + lang + (id ? "-" + id : "");
const link = (id, name, cls = "") =>
  '<a class="' + cls + '" href="' + href(id) + '">' + name + "</a>";
const mark = () => link("", "dp<span>.</span>", "mark");
function header() {
  return `<header>${mark()}<nav>${link("work", d.nav.work + " <sup>07</sup>")}${link("else", "Else <sup>03</sup>")}${link("about", t("About", "Про мене", "O mnie"))}</nav>
<div class="langs">${["en", "uk", "pl"].map((x) => `<a href="#${x}" data-lang="${x}" aria-current="${x === lang}">${x === "uk" ? "UA" : x.toUpperCase()}</a>`).join("")}</div>
${link("contact", t("Let’s talk", "Контакти", "Kontakt") + arrow, "talk")}
<button id="menu" aria-expanded="false">${d.nav.menu}<i></i></button></header>`;
}
function footer() {
  return `<footer id="contact"><div class="small">${perch} ${d.nav.contact}</div>
<a class="contact" href="mailto:${email}">${t("Let’s <em>talk</em>", "Напиши <em>мені</em>", "Napisz <em>do mnie</em>")} ${arrow}</a>
<div class="social"><a href="mailto:${email}">${email}</a><a href="https://t.me/pvlnchik" target="_blank" rel="noopener">Telegram ↗</a><a href="https://wa.me/380996760367" target="_blank" rel="noopener">WhatsApp ↗</a></div>
<div class="end">© Daryna Pavlenko 2026 ${link("", t("Back to top", "Нагору", "Do góry") + " ↑")}</div></footer>`;
}
function entry(p, i) {
  return link(
    p.slug,
    `<img loading="lazy" width="1920" height="1440" src="${p.cover || p.media[0].src}" alt="${txt(p.title)}"><span class="no">${num(i)}</span><span class="title">${txt(p.title)}</span><span class="type">${txt(p.subtitle)}</span>${arrow}`,
    "entry",
  );
}
function home() {
  return `<main><section id="hero"><video muted loop playsinline poster="media/hero/02-hero-poster.jpg" preload="auto"><source media="(max-width:900px)" src="media/hero/04-hero-loop-1080.mp4"><source src="media/hero/03-hero-loop-1920.mp4"></video>
<div class="signature"><div class="small role">${t("Digital Designer", "Диджитал-дизайнерка", "Projektantka cyfrowa")}</div>
<h1>Daryna${perch}<em>Pavlenko</em></h1>
<p>${t("Web & UI design", "Веб та UI-дизайн", "Strony i UI")} <b>/</b> ${t("Visual identity", "Айдентика", "Identyfikacja")} <b>/</b> Motion</p></div>
<div class="base">${link("work", "<span>" + arrow + "</span>" + t("Selected work", "Вибрані роботи", "Wybrane projekty"), "down")}
<button id="play"><span></span><i><svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" pathLength="100"/></svg></i></button></div></section>
<section id="work"><div class="heading"><h2>${t("Selected <em>work</em>", "Вибрані <em>роботи</em>", "Wybrane <em>projekty</em>")}<sup>07</sup></h2>
<div class="views"><button data-mode="grid">◫ &nbsp;${t("Gallery", "Галерея", "Galeria")}</button><button data-mode="list">☰ &nbsp;${t("List", "Список", "Lista")}</button></div></div>
<div id="collection" class="${mode}">${projects.slice(0, 7).map(entry).join("")}</div></section>
<section id="else"><h2><em>Else</em><sup>03</sup></h2><div class="list">${projects.slice(7).map(entry).join("")}</div></section>
<section id="about"><div><h2>${t("About <em>me</em>", "Про <em>мене</em>", "O <em>mnie</em>")}</h2>${perch}${link("toolkit",t("My toolkit","Мої інструменти","Moje narzędzia")+" ↓","kitLink")}</div>
<div><p>${t("I’m Daryna, a digital designer. I work on everything from a touchscreen memorial in Zhytomyr to product configurators and fashion campaigns.", "Я Дарина. Проєктую сайти й інтерфейси, працюю з фотографією та відео. Серед моїх проєктів є сенсорна стела в Житомирі, конфігуратор товарів і модні кампанії.", "Jestem Daryna. Projektuję strony i interfejsy, pracuję z fotografią i wideo. Moje projekty obejmują ekran dotykowy w Żytomierzu, konfigurator produktów i kampanie modowe.")}</p>
${d.capabilities.groups.map((g) => `<details><summary>${g.title}</summary>${g.text}</details>`).join("")}</div></section>${toolkit()}</main>`;
}
function media(m) {
  const label = (txt(m.caption) || txt(m.alt)).replaceAll('"', "&quot;");
  return `<figure>${m.kind === "video" ? `<video controls playsinline muted preload="none" poster="${m.poster}" src="${m.src}" aria-label="${label}"></video>` : `<button class="photo" aria-label="${label}"><img src="${m.src}" alt="${label}" loading="lazy"></button>`}<figcaption>${label}</figcaption></figure>`;
}
function project(p) {
  let i = projects.indexOf(p),
    main = i < 7,
    next = projects[i == 6 ? 0 : i == 9 ? 7 : i + 1],
    copy = txt(p.copy);
  let groups = [
      [2, 1, 2, 1],
      [2],
      [3],
      [1, 3],
      [3, 2, 1],
      [1, 3],
      [2],
      [2, 2],
      [],
      [2, 3],
    ][i],
    start = main ? 0 : 1;
  return `<main class="case"><div class="trail">${link(main ? "work" : "else", "← " + (main ? L.allWork : "Else"))}<span>${num(i % 7)} / ${main ? "07" : "03"}</span>${link(next.slug, L.nextProject + " →")}</div>
<div class="intro"><div><span class="small">${txt(p.subtitle)}</span><h1>${txt(p.title)}</h1><p>${copy.overview || txt(p.summary)}</p>
${i === 1 ? `<button class="launch-demo">${t("Try the demo", "Спробувати демо", "Uruchom demo")}</button>` : ""}
${p.url ? `<a class="visit" href="${p.url}" target="_blank" rel="noopener">${L.liveSite} ↗</a>` : ""}</div>
${media({ src: p.cover || p.media[0].src, alt: p.title })}</div>
${i === 1 ? window.stellaGallery(lang) : ""}
${copy ? `<section class="info"><div><h3>${L.role}</h3>${txt(p.role)}<br>${p.tools.map((k) => d.tools[k]).join(" / ")}</div><div><h3>${L.challenge}</h3>${copy.challenge}</div></section>` : ""}
${p.detail ? `<p class="detail">${txt(p.detail)}</p>` : ""}
${(p.pairs || []).map((pair) => `<figure class="compare"><div><img src="${pair.before.src}" alt="${L.before}"><img src="${pair.after.src}" alt="${L.after}"><input type="range" aria-label="${L.compare}" value="50"></div><figcaption>${L.beforeAfter} · ${txt(pair.caption)}</figcaption></figure>`).join("")}
${groups
  .map(
    (n) =>
      `<div class="group g${n}">${p.media
        .slice(start, (start += n))
        .map(media)
        .join("")}</div>`,
  )
  .join("")}
${copy ? `<div class="story"><h2>${L.process}</h2><div>${[...copy.process, ...copy.decisions].map((s) => `<details><summary>${s.title}</summary>${s.text}</details>`).join("")}<h3>${L.outcome}</h3>${copy.outcome}</div></div>` : ""}
${link(next.slug, `<small>${L.nextProject}</small>${txt(next.title)} ${arrow}`, "next")}</main>`;
}
function setMode(value) {
  mode = value;
  $("#collection").className = mode;
  document
    .querySelectorAll("[data-mode]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
}
function track() {
  $("header").classList.toggle("solid", !!active || scrollY > 40);
  let v = $("#hero video");
  if (v) {
    if (document.hidden || scrollY > v.offsetHeight || paused) {
      if (!v.paused) v.pause();
    } else if (v.paused) v.play().catch(() => {});
  }
}
function render(force = false) {
  const [, locale, id = ""] = location.hash.match(
    /^#(en|uk|pl)(?:-(.*))?$/,
  ) || [null, "en", location.hash.slice(1)];
  const previous = active;
  const p = projects.find((q) => q.slug === id),
    change = lang !== locale || active !== p || force;
  lang = locale;
  active = p;
  d = labels[lang];
  L = d.case;
  if (modal.open) modal.close();
  if (change) {
    document.getElementById("pointer").style.opacity = 0;
    document.documentElement.lang = lang;
    document.title =
      (p ? txt(p.title) + " — " : "") + "Daryna Pavlenko | Digital Designer";
    disposeKit();
    root.innerHTML = header() + (p ? project(p) : home()) + footer();
    if (!p) {
      setMode(mode);
      mountToolkit();
      const v = $("#hero video"),
        btn = $("#play");
      function state() {
        btn.classList.toggle("off", v.paused);
        btn.querySelector("span").textContent = v.paused
          ? t("Play", "Відтворити", "Odtwórz")
          : t("Pause", "Пауза", "Pauza");
      }
      state();
      v.onplaying = v.onpause = state;
      v.ontimeupdate = () =>
        btn.style.setProperty(
          "--progress",
          100 - (100 * v.currentTime) / v.duration,
        );
      btn.onclick = () => {
        paused = !v.paused;
        if (paused) v.pause();
        else v.play().catch(() => {});
        state();
      };
    }
  }
  $("header").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", false);
  const el =
    ["work", "else", "about", "toolkit", "contact"].includes(id) &&
    document.getElementById(id);
  const back =
    previous &&
    !p &&
    lastEntry &&
    ["work", "else"].includes(id) &&
    lastEntry.area === id;
  if (back) {
    const target = document.querySelectorAll(".entry")[lastEntry.index];
    target.scrollIntoView({ block: "center", behavior: "instant" });
    target.focus({ preventScroll: true });
    lastEntry = null;
  } else if (el) el.scrollIntoView({ behavior: change ? "instant" : "smooth" });
  else window.scrollTo(0, 0);
  track();
}
let pos = 0;
function zoom(n) {
  modal.classList.remove("big");
  modal.scrollTo(0, 0);
  const photos = Array.from(document.querySelectorAll(".photo img"));
  pos = (n + photos.length) % photos.length;
  const pic = photos[pos];
  modal.innerHTML = `<img src="${pic.src}" alt=""><div><button aria-label="${L.prevStep}">←</button><span>${pos + 1} / ${photos.length}</span><button aria-label="${L.nextStep}">→</button><button aria-label="${L.close}">×</button></div>`;
  modal.querySelector("img").alt = pic.alt;
  modal
    .querySelectorAll("button")
    .forEach(
      (b, i) =>
        (b.onclick = () =>
          i === 2 ? modal.close() : zoom(pos + (i ? 1 : -1))),
    );
  if (!modal.open) modal.showModal();
  modal.querySelector("button:last-child").focus({ preventScroll: true });
}
let touch;
modal.ontouchstart = (e) => (touch = e.touches[0]);
modal.ontouchend = (e) => {
  if (!touch || modal.classList.contains("big")) return;
  const dx = e.changedTouches[0].clientX - touch.clientX,
    dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy))
    zoom(pos + (dx < 0 ? 1 : -1));
};
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
  else if (e.target.tagName === "IMG") modal.classList.toggle("big");
};
modal.onclose = () => modal.classList.remove("big");
document.onkeydown = (e) => {
  if (modal.open && ["ArrowRight", "ArrowLeft"].includes(e.key))
    zoom(pos + (e.key === "ArrowRight" ? 1 : -1));
  if (e.key === "Escape" && !modal.open && !$("#demo[open]")) {
    if ($("header.open")) $("#menu").click();
    else if (active) location.hash = href(active.cover ? "work" : "else");
  }
};
root.oninput = (e) => {
  if (e.target.type === "range")
    e.target.parentElement.style.setProperty("--split", e.target.value + "%");
};
root.onclick = (e) => {
  const b = e.target.closest("a,button");
  if (!b) return;
  if (b.matches(".entry"))
    lastEntry = {
      index: [...document.querySelectorAll(".entry")].indexOf(b),
      area: b.closest("section").id,
    };
  if (b.id === "menu")
    b.setAttribute("aria-expanded", $("header").classList.toggle("open"));
  if (b.dataset.mode) {
    setMode(b.dataset.mode);
    document.getElementById("collection").animate(
      [
        { opacity: 0.4, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : 340,
      },
    );
  }
  if (b.matches(".photo"))
    zoom(Array.from(document.querySelectorAll(".photo")).indexOf(b));
  if (b.dataset.lang) {
    e.preventDefault();
    const y = scrollY;
    const kitOffset = $("#toolkit")?.getBoundingClientRect().top;
    const inTools = !active && kitOffset < innerHeight * .4 && $("#toolkit").getBoundingClientRect().bottom > 100;
    history.replaceState(
      null,
      "",
      "#" + b.dataset.lang + (active ? "-" + active.slug : inTools ? "-toolkit" : ""),
    );
    render(true);
    window.scrollTo(0, inTools ? $("#toolkit").offsetTop - kitOffset : y);
    track();
  } else if (b.hash && b.hash === location.hash) {
    e.preventDefault();
    render();
  }
};
history.scrollRestoration = "manual";
window.onhashchange = () => render();
window.onscroll = document.onvisibilitychange = track;
render();
if (
  matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)")
    .matches
) {
  const g = $("#glow"),
    c = $("#pointer");
  document.onpointermove = (e) => {
    const hit = e.target.closest(".entry,.photo");
    for (let a of [g, c])
      a.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    g.style.opacity = 1;
    c.style.opacity = hit ? 1 : 0;
    c.textContent = hit?.matches(".photo") ? "+" : "↗";
  };
  document.onpointerleave = window.onblur = () => {
    g.style.opacity = c.style.opacity = 0;
  };
}

function highlightSection(){
 const current = active ? (active.cover ? "work" : "else") : ["contact","about","else","work"].find(id => document.getElementById(id)?.getBoundingClientRect().top < innerHeight * .36);
 document.querySelectorAll("nav a").forEach(a=>{
  if(current && a.hash===href(current)) a.setAttribute("aria-current","location")
  else a.removeAttribute("aria-current")
 })
}
window.addEventListener("scroll",highlightSection,{passive:true})
window.addEventListener("hashchange",highlightSection)
highlightSection()
