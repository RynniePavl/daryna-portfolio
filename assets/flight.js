// In the gallery the butterfly glides only within the empty outer margin.
// The flight ends as soon as the reader settles on a section.
(() => {
  const butterfly = document.getElementById("butterfly");
  const enabled = matchMedia("(min-width:901px) and (prefers-reduced-motion:no-preference)");
  let rest, frame;
  function settle() {
    clearTimeout(rest);
    butterfly.classList.remove("drifting");
  }
  function glide() {
    frame = null;
    const work = document.getElementById("work");
    const about = document.getElementById("about");
    if (!enabled.matches || !work || !about || work.getBoundingClientRect().top > innerHeight * .67 ||
        about.getBoundingClientRect().top < innerHeight * .89) {
      settle();
      return;
    }
    const distance = scrollY / innerHeight;
    butterfly.style.setProperty("--height", (45 + Math.sin(distance * 2.2) * 13) + "vh");
    butterfly.style.setProperty("--bank", (Math.cos(distance * 2.2) * 15) + "deg");
    butterfly.classList.add("drifting");
    clearTimeout(rest);
    rest = setTimeout(settle, 540);
  }
  window.addEventListener("scroll", () => {
    if (enabled.matches && !frame) frame = requestAnimationFrame(glide);
  }, {passive:true});
  enabled.addEventListener("change",settle);
  window.addEventListener("hashchange",settle);
  document.addEventListener("visibilitychange",settle);
})();
