// In the gallery the butterfly glides only within the empty outer margin.
// The flight ends as soon as the reader settles on a section.
(() => {
  const butterfly = document.getElementById("butterfly");
  const enabled = matchMedia(
    "(min-width:901px) and (prefers-reduced-motion:no-preference)",
  );
  let rest, frame;
  function settle() {
    clearTimeout(rest);
    butterfly.classList.remove("drifting");
  }
  function glide() {
    frame = null;
    const work = document.getElementById("work");
    const about = document.getElementById("about");
    if (
      !enabled.matches ||
      !work ||
      !about ||
      work.getBoundingClientRect().top > innerHeight * 0.67 ||
      about.getBoundingClientRect().top < innerHeight * 0.89
    ) {
      settle();
      return;
    }
    const distance = scrollY / innerHeight;
    butterfly.style.setProperty(
      "--height",
      45 + Math.sin(distance * 2.2) * 13 + "vh",
    );
    butterfly.style.setProperty(
      "--bank",
      Math.cos(distance * 2.2) * 15 + "deg",
    );
    butterfly.classList.add("drifting");
    clearTimeout(rest);
    rest = setTimeout(settle, 890);
  }
  window.addEventListener(
    "scroll",
    () => {
      if (enabled.matches && !frame) frame = requestAnimationFrame(glide);
    },
    { passive: true },
  );
  enabled.addEventListener("change", settle);
  window.addEventListener("hashchange", settle);
  document.addEventListener("visibilitychange", settle);
})();

(() => {
  const glow = document.getElementById("glow");
  const pointer = document.getElementById("pointer");
  const motion = matchMedia("(prefers-reduced-motion:no-preference)");
  let card, lifted, timer, hovered;
  function setHover(hit) {
    if (hovered === hit) return;
    hovered?.classList.remove("cursor-active");
    hovered = hit;
    hovered?.classList.add("cursor-active");
    pointer.style.opacity = hit ? 1 : 0;
    pointer.textContent = hit?.matches(".photo") ? "+" : "↗";
  }
  function flutter(bird) {
    if (!bird || !motion.matches || bird === lifted) return;
    lifted = bird;
    bird.classList.add("lift");
    const beats = bird
      .getAnimations({ subtree: true })
      .filter((a) => a.animationName === "wingbeat");
    beats.forEach((a) => a.updatePlaybackRate(1.85));
    clearTimeout(timer);
    timer = setTimeout(() => {
      bird.classList.remove("lift");
      beats.forEach((a) => a.updatePlaybackRate(1));
      lifted = null;
    }, 1050);
  }
  function relax() {
    if (!card) return;
    card.classList.remove("lit");
    for (const key of ["--rx", "--ry"]) card.style.removeProperty(key);
    card = null;
  }
  function reset() {
    relax();
    setHover(null);
    glow.style.opacity = 0;
  }
  function approach(e) {
    if (!e.target.closest(".signature")) return;
    const bird = document.querySelector(".signature .perch");
    const rect = bird.getBoundingClientRect();
    if (
      Math.hypot(
        e.clientX - rect.x - rect.width / 2,
        e.clientY - rect.y - rect.height / 2,
      ) < 85
    )
      flutter(bird);
  }
  document.addEventListener("pointerdown", approach);
  document.addEventListener(
    "pointermove",
    (e) => {
      if (
        e.pointerType !== "mouse" ||
        !motion.matches ||
        e.target.closest("dialog")
      )
        return reset();
      const { clientX: x, clientY: y } = e;
      approach(e);
      const hit = e.target.closest(".entry,.photo");
      const target = e.target.closest(".grid .entry");
      if (target !== card) relax();
      if (target) {
        card = target;
        const r = card.getBoundingClientRect();
        const u = (x - r.left) / r.width,
          v = (y - r.top) / r.height;
        card.classList.add("lit");
        card.style.setProperty("--rx", (0.5 - v) * 5 + "deg");
        card.style.setProperty("--ry", (u - 0.5) * 5 + "deg");
        card.style.setProperty("--cx", 100 * u + "%");
        card.style.setProperty("--cy", 100 * v + "%");
      }
      const pos = "translate3d(" + x + "px," + y + "px,0)";
      glow.style.transform = pointer.style.transform = pos;
      glow.style.opacity = 1;
      setHover(hit);
    },
    { passive: true },
  );
  window.addEventListener("blur", reset);
  window.addEventListener("hashchange", reset);
  document.addEventListener("pointerleave", reset);
  document.addEventListener(
    "scroll",
    () => {
      relax();
      setHover(null);
    },
    { passive: true },
  );
  motion.addEventListener("change", reset);
})();
