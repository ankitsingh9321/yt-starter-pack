/* Logo slider: the middle logo is in front, the others wait at the sides */
document.querySelectorAll("[data-coverflow]").forEach((root) => {
  const items = SITE[root.dataset.coverflow];
  const full = items.map((item) => ({ src: "assets/logos/" + item.file, alt: item.alt }));
  const stage = document.createElement("div");
  stage.className = "coverflow__stage";
  root.append(stage);

  let current = 0;
  let swiped = false;
  const cards = items.map((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "coverflow__item";
    const img = new Image(900, 900);
    img.src = full[i].src;
    img.alt = item.alt;
    img.draggable = false;
    btn.append(img);
    btn.addEventListener("click", () => {
      if (swiped) return;
      if (i === current) openLightbox(full, i);
      else go(i);
    });
    stage.append(btn);
    return btn;
  });

  const go = (i) => {
    const n = items.length;
    current = (i + n) % n;
    cards.forEach((card, k) => {
      let d = k - current;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const a = Math.abs(d);
      card.style.transform = `translateX(${d * 72}%) translateZ(${-a * 210}px) rotateY(${d * -16}deg)`;
      card.style.zIndex = 10 - a;
      card.style.opacity = a > 2 ? 0 : 1;
    });
    controls.setCurrent(current);
  };
  const controls = createControls({ root, count: items.length, label: "Logo", seconds: 3.5, onSelect: go });

  let startX = null;
  stage.addEventListener("pointerdown", (e) => { startX = e.clientX; swiped = false; });
  addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { swiped = true; go(current + (dx < 0 ? 1 : -1)); }
  });
  addEventListener("pointercancel", () => { startX = null; });
  go(0);
});
