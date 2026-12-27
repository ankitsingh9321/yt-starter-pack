/* Shared dots + play/pause + autoplay timer for the sliders */
function createControls({ root, count, label, seconds, onSelect }) {
  const bar = document.createElement("div");
  bar.className = "controls";
  const dots = document.createElement("div");
  dots.className = "controls__dots";
  const play = document.createElement("button");
  play.type = "button";
  play.className = "round-btn";
  bar.append(dots, play);
  root.append(bar);

  let current = 0;
  let playing = !REDUCED_MOTION;
  let visible = false;
  let elapsed = 0;

  const buttons = Array.from({ length: count }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `${label} ${i + 1} of ${count}`);
    b.addEventListener("click", () => onSelect(i));
    dots.append(b);
    return b;
  });

  const showPlay = () => {
    play.setAttribute("aria-pressed", !playing);
    play.setAttribute("aria-label", playing ? "Pause slides" : "Play slides");
    if (!playing) buttons[current].style.setProperty("--progress", 1);
  };
  play.addEventListener("click", () => { playing = !playing; elapsed = 0; showPlay(); });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 }).observe(root);

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (playing && visible) {
      elapsed += dt;
      buttons[current].style.setProperty("--progress", Math.min(elapsed / seconds, 1));
      if (elapsed >= seconds) { elapsed = 0; onSelect((current + 1) % count); }
    }
    requestAnimationFrame(tick);
  };

  const api = {
    setCurrent(i) {
      current = i;
      elapsed = 0;
      buttons.forEach((b, n) => {
        b.classList.toggle("is-current", n === i);
        b.toggleAttribute("aria-current", n === i);
        b.style.setProperty("--progress", playing ? 0 : 1);
      });
    },
  };
  api.setCurrent(0);
  showPlay();
  requestAnimationFrame(tick);
  return api;
}

/* Banner and overlay sliders */
document.querySelectorAll("[data-gallery]").forEach((root) => {
  const type = root.dataset.gallery;
  const isVideo = type === "overlays";
  const items = SITE[type];
  const full = items.map((item) => ({ src: `assets/${type}/${item.file}`, alt: item.alt }));

  const track = document.createElement("div");
  track.className = "gallery__track";
  const slides = items.map((item, i) => {
    const slide = document.createElement("div");
    slide.className = "gallery__slide";
    let media;
    if (isVideo) {
      media = document.createElement("div");
      const video = document.createElement("video");
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: "none" });
      video.poster = `assets/overlays/${item.file}.webp`;
      video.src = `assets/overlays/${item.file}.mp4`;
      video.setAttribute("aria-label", item.alt);
      media.append(video);
    } else {
      media = document.createElement("button");
      media.type = "button";
      const img = new Image(1546, 423);
      img.loading = i < 2 ? "eager" : "lazy";
      img.src = full[i].src;
      img.alt = item.alt;
      media.append(img);
      media.addEventListener("click", () => (i === current ? openLightbox(full, i) : go(i)));
    }
    media.classList.add("gallery__media");
    slide.append(media);
    track.append(slide);
    return slide;
  });
  root.append(track);

  let current = -1;
  let inView = false;
  const centre = (s) => s.offsetLeft - track.offsetLeft - (track.clientWidth - s.offsetWidth) / 2;
  const go = (i) => track.scrollTo({ left: centre(slides[i]), behavior: REDUCED_MOTION ? "auto" : "smooth" });

  const syncVideos = () => {
    if (!isVideo) return;
    slides.forEach((s, i) => {
      const v = s.querySelector("video");
      if (i === current && inView && !REDUCED_MOTION) v.play().catch(() => {});
      else v.pause();
    });
  };

  const controls = createControls({ root, count: items.length, label: isVideo ? "Overlay" : "Banner", seconds: isVideo ? 8 : 4.5, onSelect: go });

  const update = () => {
    let best = 0;
    slides.forEach((s, i) => {
      if (Math.abs(centre(s) - track.scrollLeft) < Math.abs(centre(slides[best]) - track.scrollLeft)) best = i;
    });
    if (best === current) return;
    current = best;
    slides.forEach((s, i) => s.classList.toggle("is-current", i === best));
    controls.setCurrent(best);
    syncVideos();
  };
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(() => { if (current > 0) track.scrollLeft = centre(slides[current]); }).observe(track);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; syncVideos(); }, { threshold: 0.3 }).observe(root);
  update();
});
