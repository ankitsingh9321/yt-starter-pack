/* Fade-up on scroll and the word-by-word text fill in About us */
(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -10%" });
  document.querySelectorAll(".reveal").forEach((el) => {
    const i = [...el.parentElement.children].filter((c) => c.classList.contains("reveal")).indexOf(el);
    el.style.setProperty("--delay", i * 0.1 + "s");
    io.observe(el);
  });

  if (REDUCED_MOTION) return;
  document.querySelectorAll("[data-word-fill]").forEach((p) => {
    const words = p.textContent.trim().split(/\s+/).map((w) => {
      const i = document.createElement("i");
      i.textContent = w;
      return i;
    });
    p.replaceChildren(...words.flatMap((w) => [w, " "]));
    const update = () => {
      const r = p.getBoundingClientRect();
      const progress = (innerHeight * 0.85 - r.top) / (innerHeight * 0.35 + r.height);
      words.forEach((w, i) => {
        w.style.setProperty("--on", Math.min(Math.max(progress * words.length - i, 0), 1));
      });
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  });
})();
