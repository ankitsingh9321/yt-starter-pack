/* Thumbnail rows: slide forever, speed up as you scroll, can be dragged */
(() => {
  const items = SITE.thumbnails.map((t) => ({ ...t, src: "assets/thumbnails/large/" + t.file }));
  const half = Math.ceil(items.length / 2);
  const toggle = document.querySelector("[data-marquee-toggle]");
  let paused = REDUCED_MOTION;
  let boost = 0;
  let lastScroll = scrollY;

  const showState = () => {
    toggle.setAttribute("aria-pressed", paused);
    toggle.setAttribute("aria-label", paused ? "Play thumbnails" : "Pause thumbnails");
  };
  toggle.addEventListener("click", () => { paused = !paused; showState(); });
  showState();

  addEventListener("scroll", () => {
    boost = Math.min(boost + Math.abs(scrollY - lastScroll) * 0.6, 500);
    lastScroll = scrollY;
  }, { passive: true });

  const rows = [...document.querySelectorAll("[data-marquee]")].map((el) => {
    const start = el.dataset.half === "first" ? 0 : half;
    const rowItems = items.slice(start, start === 0 ? half : undefined);
    const track = document.createElement("div");
    track.className = "marquee__track";

    // Two copies side by side make the loop seamless
    for (let copy = 0; copy < 2; copy++) {
      rowItems.forEach((item, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "marquee__item";
        const img = new Image(960, 540);
        img.src = "assets/thumbnails/" + item.file;
        img.alt = copy ? "" : item.alt;
        img.draggable = false;
        btn.append(img);
        if (copy) { btn.tabIndex = -1; btn.setAttribute("aria-hidden", "true"); }
        btn.addEventListener("click", () => { if (!row.moved) openLightbox(items, start + i); });
        track.append(btn);
      });
    }
    el.append(track);

    const row = { el, track, x: 0, dir: el.dataset.marquee === "left" ? -1 : 1, hover: false, drag: null, moved: false, visible: false, width: 0 };
    const measure = () => { row.width = track.scrollWidth / 2; };
    new ResizeObserver(measure).observe(track);
    new IntersectionObserver(([e]) => { row.visible = e.isIntersecting; }).observe(el);

    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") row.hover = true; });
    el.addEventListener("pointerleave", () => { row.hover = false; });
    el.addEventListener("pointerdown", (e) => { row.drag = { startX: e.clientX, x: row.x }; row.moved = false; });
    el.addEventListener("pointermove", (e) => {
      if (!row.drag) return;
      const dx = e.clientX - row.drag.startX;
      if (!row.moved && Math.abs(dx) > 6) {
        row.moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      }
      if (row.moved) row.x = row.drag.x + dx;
    });
    const end = () => { row.drag = null; el.classList.remove("is-dragging"); };
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);

    // Keep the focused thumbnail on screen for keyboard users
    track.addEventListener("focusin", (e) => {
      el.scrollLeft = 0;
      if (e.target.matches(":focus-visible")) row.x = 24 - e.target.offsetLeft;
    });
    return row;
  });

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    boost *= Math.pow(0.03, dt);
    rows.forEach((row) => {
      if (!row.visible || !row.width) return;
      const still = paused || row.hover || row.drag || row.track.contains(document.activeElement) && document.activeElement.matches(":focus-visible");
      if (!still) row.x += row.dir * (48 + boost) * dt;
      row.x = -((((-row.x) % row.width) + row.width) % row.width);
      row.track.style.transform = `translate3d(${row.x}px,0,0)`;
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
