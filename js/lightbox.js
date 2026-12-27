/* Full size viewer. Call openLightbox(list, index) with [{ src, alt }] */
const openLightbox = (() => {
  const box = document.getElementById("lightbox");
  const img = box.querySelector("img");
  let list = [];
  let index = 0;

  const show = (i) => {
    index = (i + list.length) % list.length;
    img.src = list[index].src;
    img.alt = list[index].alt;
    img.style.animation = "none";
    img.offsetWidth; // restart the pop animation
    img.style.animation = "";
  };
  box.querySelector(".lightbox__close").onclick = () => box.close();
  box.querySelector(".lightbox__prev").onclick = () => show(index - 1);
  box.querySelector(".lightbox__next").onclick = () => show(index + 1);
  box.addEventListener("click", (e) => e.target === box && box.close());
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  return (items, i) => {
    list = items;
    show(i);
    box.showModal();
  };
})();
