// Display regions of the original cover in their own coordinate space.
function region(x, y, w, h, angle, alt) {
  return `<span class="region" style="aspect-ratio:${w}/${h}"><img src="${projects[1].src}" alt="${alt}" style="width:${130000 / w}%;transform:rotate(${angle}deg) translate(${-x / 13}%,${-y / 9.75}%)"></span>`;
}
const homeScreen = () =>
  region(330, 58, 409, 730, 5, "Книга пам’яті — вибір року");
const listScreen =
  () => `<span class="listPreview">${region(796, 117, 357, 475, -6, "Список героїв Житомирської громади")}
<span lang="uk">Головна　 Назад　 Доступність　 Пошук</span></span>`;
const portrait = () => region(827, 425, 108, 128, -6, "Артур Пушанко");
function stellaGallery() {
  return `<section class="stella">
 <div><h3>${t("Explore the interface", "Спробуй інтерфейс")}</h3>
 <p>${t("Open any screen to try the Ukrainian-language demo. Choose 2014, search for “Пушанко” and adjust the text size on the biography page.", "Обери будь-який екран, щоб відкрити демо. Перейди до 2014 року, знайди прізвище «Пушанко» і зміни розмір тексту в біографії.")}</p></div>
 <div class="screens">
 <button class="start" data-screen="home">${homeScreen()}<span>01 &nbsp; ${t("Choose a year", "Вибір року")} ${icon("out")}</span></button>
 <button class="start" data-screen="list">${listScreen()}<span>02 &nbsp; ${t("Search", "Пошук")} ${icon("out")}</span></button>
 <button class="start" data-screen="profile"><span class="mini" lang="uk"><span>${portrait()}<b>Пушанко Артур Олександрович</b></span>
 <span><b>Біографія</b>Артур Пушанко народився 30 грудня 1993 року в Житомирі. Навчався у житомирській школі №28, а у 2011 році закінчив Житомирський інститут медсестринства за спеціальністю «Стоматологія». Після закінчення навчання продовжив військову службу за контрактом у 95-й окремій аеромобільній бригаді.</span></span><span>03 &nbsp; ${t("Biography", "Біографія")} ${icon("out")}</span></button>
 </div></section>`;
}
const people = [
  "Пушанко Артур Олександрович",
  "Скульський Олександр Олексійович",
  "Ващук Ігор Олександрович",
  "Голяченко Олександр Михайлович",
  "Заброцький Вадим Йосипович",
  "Амельчаков Юрій Юрійович",
  "Книш Олександр Олександрович",
  "Шолодько Ігор Васильович",
];
let searchTerm = "",
  fontSize = 18;
function openDemo(screen) {
  searchTerm = "";
  fontSize = 18;
  demo.innerHTML = `<div class="bar"><button class="return">${icon("arrow", "back")}До кейсу</button><span>Stella · Демо</span>${closeButton("Закрити демо")}</div><div class="kiosk"></div>`;
  demo
    .querySelectorAll(".bar button")
    .forEach((b) => (b.onclick = () => demo.close()));
  demo.showModal();
  renderDemo(screen);
}
function renderDemo(screen = "home") {
  const root = $(".kiosk");
  const back = `<button class="goBack">${icon("arrow", "back")}Назад</button>`;
  if (screen === "home") {
    root.innerHTML = `<div class="landing"><div class="facade">${region(595, 151, 151, 486, 5, "Меморіал у Житомирі")}</div><div class="landingInfo">
 <div class="council">Житомирська міська<br>територіальна громада</div>
 <h2>Книга пам’яті<br>полеглих<br><span>за Україну</span></h2>
 <p>Пам’ятаємо тих, хто віддав своє життя за єдину Україну</p>
 <div class="years"><h3>Роки пам’яті</h3>
 <div>${Array.from({ length: 13 }, (_, i) => `<button ${i ? "disabled" : ""}>${2014 + i}</button>`).join("")}</div>
 <small>У демо доступний 2014 рік</small></div>
 </div><button class="gold">Переглянути героїв ${icon("arrow")}</button></div>`;
    $$(".years button:first-child,.gold").forEach(
      (b) => (b.onclick = () => renderDemo("list")),
    );
  } else if (screen === "list") {
    root.innerHTML = `<div class="blue">${back}<div class="council">Житомирська міська територіальна громада</div>
 <h2>Меморіал пам’яті</h2><p>Зберігаємо імена, історії та пам’ять тих, хто віддав життя за Україну.</p></div>
 <div class="records"><label for="find">Пошук за ПІБ</label>
 <input id="find" type="search" placeholder="Наприклад, Пушанко" autocomplete="off">
 <h3>Герої 2014 року</h3><p>У демо відкривається біографія Артура Пушанка.</p><div id="results" aria-live="polite"></div></div>`;
    $(".goBack").onclick = () => renderDemo("home");
    const search = $("#find");
    search.value = searchTerm;
    search.oninput = () => {
      searchTerm = search.value;
      const matches = people.filter((p) =>
        searchTerm
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .every((word) => p.toLowerCase().includes(word)),
      );
      $("#results").innerHTML =
        matches
          .map((person) => {
            const index = people.indexOf(person);
            const photo =
              index === 0
                ? portrait()
                : index === 1
                  ? region(950, 436, 108, 130, -6, "Олександр Скульський")
                  : "";
            return index === 0
              ? `<button id="bio">${photo}<b>${person}${icon("arrow")}</b></button>`
              : `<div>${photo}<b>${person}</b></div>`;
          })
          .join("") ||
        "<p>Нічого не знайдено. Перевірте ім’я або прізвище.</p>";
      if ($("#bio")) $("#bio").onclick = () => renderDemo("profile");
    };
    search.oninput();
  } else {
    root.innerHTML = `<div class="blue">${back}<div class="identity">${portrait()}<div>
 <div class="council">Вічна пам’ять героям</div>
 <h2>Пушанко Артур Олександрович</h2>
 <p>30.12.1993 — 19.07.2014</p>
 <small>Сержант · 95-та окрема аеромобільна бригада</small></div></div></div>
 <div class="bioPage"><div><h3>Біографія</h3><button aria-label="Зменшити текст">А−</button><button aria-label="Збільшити текст">А+</button></div>
 <p>Артур Пушанко народився 30 грудня 1993 року в Житомирі. Навчався у житомирській школі №28, а у 2011 році закінчив Житомирський інститут медсестринства за спеціальністю «Стоматологія».</p>
 <p>Після закінчення навчання продовжив військову службу за контрактом у 95-й окремій аеромобільній бригаді. Навесні 2014 року брав участь в антитерористичній операції на сході України. Служив сержантом, командиром відділення.</p>
 <p>19 липня 2014 року загинув у бою поблизу Лисичанська Луганської області. Похований на Смолянському військовому кладовищі Житомира.</p>
 <small>Фрагмент життєпису з макета</small></div><button class="restart">До вибору року</button>`;
    $(".goBack").onclick = () => renderDemo("list");
    $(".restart").onclick = () => {
      searchTerm = "";
      renderDemo("home");
    };
    const sizeButtons = $$(".bioPage button");
    function adjust(change) {
      fontSize = Math.max(16, Math.min(30, fontSize + change));
      $(".bioPage").style.fontSize = fontSize + "px";
      sizeButtons[0].disabled = fontSize === 16;
      sizeButtons[1].disabled = fontSize === 30;
    }
    adjust(0);
    sizeButtons.forEach((b, i) => (b.onclick = () => adjust(i ? 2 : -2)));
  }
  demo.scrollTop = 0;
  root.querySelector("button:not(:disabled)").focus({ preventScroll: true });
}
