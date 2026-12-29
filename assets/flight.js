// One continuous flight, with landing points measured from the actual typography.
(() => {
  const butterfly = document.getElementById("butterfly");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
  const smooth = (t) => ((t = clamp(t, 0, 1)), t * t * (3 - 2 * t));
  const box = (selector) =>
    document.querySelector(selector)?.getBoundingClientRect();
  let state, destination, frame, lastTime, previousPage;
  function position() {
    const w = document.documentElement.clientWidth,
      h = innerHeight;
    const margin = w * (w <= 800 ? 0.055 : 0.05);
    const hero = box("#hero"),
      start = box(".signature .perch");
    const phase = scrollY / Math.max(h, 500);
    const drift = Math.sin(phase * 3.4);
    const size = clamp(margin * 0.74, 20, 46);
    let target = [
      margin * (0.5 + 0.06 * drift),
      h * (0.46 + 0.17 * Math.sin(phase * 2.7)),
      size,
      drift * 24 - 6,
    ];
    function land(rect, amount, diameter, angle, arc = 0) {
      if (!rect?.width || amount <= 0) return;
      const goal = [
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        diameter,
        angle,
      ];
      target = target.map((v, i) => v + (goal[i] - v) * amount);
      target[1] -= arc * Math.sin(Math.PI * amount);
    }
    if (hero && start) {
      const progress = smooth(scrollY / (hero.height * 0.48));
      land(
        start,
        1 - progress,
        clamp(start.width * 1.18, 40, 85),
        23,
        Math.min(h * 0.14, 110),
      );
      const about = box("#about .perch");
      if (about?.width)
        land(
          about,
          smooth(1 - Math.abs(about.top - h * 0.42) / (h * 0.4)),
          Math.min(68, w * 0.06),
          -22,
          60,
        );
    }
    for (const section of ["#work", "#else"]) {
      const count = box(section + " h2 sup");
      if (count && count.right + 64 < w * 0.94) {
        const focus =
          smooth((h * 0.57 - count.top) / (h * 0.26)) *
          smooth((count.top - 72) / 38);
        if (focus > 0) target[1] = Math.min(target[1], count.top - 64);
        land(
          {
            left: count.right + 19,
            top: count.top - 15,
            width: 32,
            height: 32,
          },
          focus,
          clamp(w * 0.04, 31, 55),
          16,
          36,
        );
      }
    }
    const foot = box("#contact .perch");
    if (foot)
      land(foot, smooth((h - foot.top) / Math.min(h * 0.35, 230)), 36, 15, 25);
    target[0] = clamp(target[0], target[2] * 0.48, w - target[2] * 0.48);
    target[1] = clamp(target[1], Math.min(h * 0.32, 100), h - 32);
    return target;
  }
  function animate(now) {
    const dt = clamp(now - lastTime, 1, 60);
    lastTime = now;
    const moving = Math.hypot(
      destination[0] - state[0],
      destination[1] - state[1],
    );
    const tilt = clamp((destination[0] - state[0]) * 0.32, -34, 34);
    const done = moving < 0.4 && Math.abs(destination[2] - state[2]) < 0.2;
    state = done
      ? destination
      : state.map(
          (v, i) => v + (destination[i] - v) * (1 - Math.exp(-dt / 105)),
        );
    const [x, y, width, angle] = state;
    butterfly.style.transform =
      "translate3d(" +
      x +
      "px," +
      y +
      "px,0) translate(-50%,-50%) rotate(" +
      (angle + tilt) +
      "deg) scale(" +
      width / 100 +
      ")";
    butterfly.style.visibility = "visible";
    butterfly.classList.toggle("flying", moving > 5);
    frame = done ? 0 : requestAnimationFrame(animate);
  }
  function update() {
    if (reduced.matches) return;
    destination = position();
    const page = document.querySelector("main");
    if (previousPage !== page) {
      state = destination;
      previousPage = page;
    }
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }
  new ResizeObserver(update).observe(document.getElementById("root"));
  new MutationObserver(update).observe(document.getElementById("root"), {
    childList: true,
  });
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("hashchange", update);
  reduced.addEventListener("change", update);
  document.fonts.ready.then(update);
  update();
})();
