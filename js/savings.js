/* Price calculator: compares buying one by one with the pack.
   Prices come from js/config.js */
(() => {
  const root = document.getElementById("savings");
  const list = root.querySelector("[data-items]");
  const total = root.querySelector("[data-total]");
  const result = root.querySelector("[data-result]");
  const barSingle = root.querySelector("[data-bar-single]");
  const barPack = root.querySelector("[data-bar-pack]");
  const count = SITE.singles.length;

  const boxes = SITE.singles.map((item) => {
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.setAttribute("role", "switch");
    box.checked = true;
    const name = document.createElement("span");
    name.textContent = item.name;
    const price = document.createElement("b");
    price.textContent = rupeeRange(item.low, item.high);
    label.append(box, name, price);
    list.append(label);
    box.addEventListener("change", update);
    return box;
  });

  function update() {
    const picked = SITE.singles.filter((_, i) => boxes[i].checked);
    const low = picked.reduce((sum, s) => sum + s.low, 0);
    const high = picked.reduce((sum, s) => sum + s.high, 0);
    total.textContent = rupeeRange(low, high);

    if (!picked.length) result.textContent = "Pick a design to compare.";
    else if (low > SITE.price) result.textContent = `You save ${rupeeRange(low - SITE.price, high - SITE.price)} with the pack.`;
    else if (high >= SITE.price) result.textContent = `About the same price, and the pack gives you all ${count} designs.`;
    else result.textContent = `Add ${rupeeRange(SITE.price - high, SITE.price - low)} and get all ${count} designs.`;

    const max = Math.max(SINGLE_HIGH, SITE.price);
    barSingle.style.width = (high / max) * 100 + "%";
    barPack.style.width = (SITE.price / max) * 100 + "%";
  }
  update();

  // Phone order bar: hidden on the first screen and where a price card is already visible
  const bar = document.getElementById("orderbar");
  const covered = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
    bar.classList.toggle("is-on", covered.size === 0);
  });
  document.querySelectorAll("#home, #savings, #order, #contact, .footer").forEach((el) => io.observe(el));
})();
