/* Hero: floating pieces assemble into a YouTube channel as you scroll */
(() => {
  if (REDUCED_MOTION) return; // the plain stacked layout is used instead
  const hero = document.querySelector(".hero");
  const stage = hero.querySelector(".hero__stage");
  const intro = hero.querySelector(".hero__intro");
  const caption = hero.querySelector(".hero__caption");
  const fades = hero.querySelectorAll(".channel__frame, .channel__meta, .channel__sub");
  const pieces = [...hero.querySelectorAll("[data-piece]")];
  hero.classList.add("is-pinned");

  // Starting spots. x and y: -1 to 1 across the screen. s: scale, r: rotation
  const WIDE = {
    banner: { x: 0, y: 0.86, s: 0.66, r: 0 },
    logo: { x: 0, y: -0.68, s: 1.35, r: 0 },
    t1: { x: -0.72, y: -0.58, s: 1.15, r: -8 },
    t2: { x: 0.72, y: -0.6, s: 1.15, r: 7 },
    t3: { x: -0.78, y: 0.66, s: 1.1, r: 6 },
    t4: { x: 0.78, y: 0.64, s: 1.1, r: -7 },
  };
  const TALL = {
    banner: { x: 0, y: 0.95, s: 0.95, r: 0 },
    logo: { x: 0.02, y: -0.72, s: 1.1, r: 0 },
    t1: { x: -0.68, y: -0.7, s: 0.95, r: -9 },
    t2: { x: 0.72, y: -0.66, s: 0.95, r: 8 },
    t3: { x: -0.6, y: 0.72, s: 0.9, r: 7 },
    t4: { x: 0.62, y: 0.68, s: 0.9, r: -8 },
  };

  let slots = [];
  const measure = () => {
    const spots = innerWidth <= 700 ? TALL : WIDE;
    const box = stage.getBoundingClientRect();
    pieces.forEach((p) => { p.style.transform = "none"; });
    slots = pieces.map((el) => {
      const r = el.getBoundingClientRect();
      const spot = spots[el.dataset.piece];
      return {
        el, spot,
        dx: (box.width / 2) * (1 + spot.x) - (r.left - box.left + r.width / 2),
        dy: (box.height / 2) * (1 + spot.y) - (r.top - box.top + r.height / 2),
      };
    });
  };

  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let shown = -1;
  let mouseX = 0, mouseY = 0, mx = 0, my = 0;

  const render = (p) => {
    const introOut = clamp(p / 0.4);
    intro.style.opacity = 1 - introOut;
    intro.style.transform = `scale(${1 - introOut * 0.12})`;
    intro.classList.toggle("is-gone", introOut === 1);
    const frameIn = clamp((p - 0.55) / 0.22);
    fades.forEach((el) => { el.style.opacity = frameIn; });
    const capIn = clamp((p - 0.62) / 0.2);
    caption.style.opacity = capIn;
    caption.style.transform = `translateY(${(1 - capIn) * 24}px)`;

    slots.forEach(({ el, spot, dx, dy }, i) => {
      const k = 1 - ease(clamp((p - 0.05 - i * 0.02) / 0.65));
      const depth = 10 + i * 5;
      el.style.transform = `translate3d(${(dx + mx * depth) * k}px, ${(dy + my * depth) * k}px, 0) rotate(${spot.r * k}deg) scale(${1 + (spot.s - 1) * k})`;
    });
  };

  const tick = () => {
    if (hero.getBoundingClientRect().bottom > 0) {
      const target = clamp(scrollY / (hero.offsetHeight - innerHeight));
      shown = shown < 0 ? target : shown + (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      mx += (mouseX - mx) * 0.06;
      my += (mouseY - my) * 0.06;
      render(shown);
    }
    requestAnimationFrame(tick);
  };

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouseX = (e.clientX / innerWidth) * 2 - 1;
    mouseY = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  document.fonts?.ready.then(measure);
  measure();
  tick();
})();
