/* Mobile menu and active link highlight */
(() => {
  const nav = document.getElementById("nav");
  const toggle = nav.querySelector(".nav__toggle");
  const links = [...nav.querySelectorAll(".nav__links a")];

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  links.forEach((a) => a.addEventListener("click", () => setOpen(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  matchMedia("(min-width: 801px)").addEventListener("change", () => setOpen(false));

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50%" });
  document.querySelectorAll("main > section").forEach((s) => spy.observe(s));
})();
