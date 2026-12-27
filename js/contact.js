/* Contact links and the brief form (opens the visitor's email app) */
(() => {
  const box = document.querySelector("[data-contact-links]");
  const add = (text, href) => {
    if (!href) return;
    const a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    box.append(a);
  };
  add(SITE.email, SITE.email && "mailto:" + SITE.email);
  add(SITE.phone.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3"), SITE.phone && "tel:" + SITE.phone);
  add("WhatsApp", SITE.whatsapp);
  add("Gazab Gfx on Instagram", SITE.instagram.gazab);
  add("Rexis Gfx on Instagram", SITE.instagram.rexis);
  add("Discord", SITE.discord);

  const form = document.getElementById("brief");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const needs = data.getAll("need").join(", ") || "Not sure yet";
    const body = [
      `Name: ${data.get("name")}`,
      `Channel: ${data.get("channel")}`,
      `Needs: ${needs}`,
      "",
      data.get("message"),
    ].join("\r\n");
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Starter Pack brief: " + data.get("channel"))}&body=${encodeURIComponent(body)}`;
    form.querySelector(".brief__note").textContent = `Email app didn’t open? Write to ${SITE.email}.`;
  });
})();
