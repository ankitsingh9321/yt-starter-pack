/* ------------------------------------------------------------------
   EDIT YOUR WEBSITE HERE
   Add a picture: put it in the assets folder, then add a line below.
------------------------------------------------------------------- */
const SITE = {
  orderLink: "https://rzp.io/rzp/U1dZZrL",
  price: 4999, // keep this the same as your Razorpay page

  // Prices when bought one by one. Use the same number twice if there is no range
  singles: [
    { name: "Banner", low: 2000, high: 2000 },
    { name: "Logo", low: 1500, high: 1500 },
    { name: "Streaming thumbnail", low: 500, high: 800 },
    { name: "Overlay 9:16", low: 900, high: 900 },
    { name: "Overlay 16:9", low: 1200, high: 1200 },
  ],

  email: "ankitram9321@gmail.com",
  phone: "+919321007180",
  instagram: {
    gazab: "https://www.instagram.com/gazab_gfx/",
    rexis: "https://www.instagram.com/rexi6_gfx/",
  },
  // Optional: paste a full link and it appears in Contact Us
  whatsapp: "",
  discord: "",

  clients: {
    gazab: ["WMAX", "Marvel Rowdy OP", "Joker Ki Haveli", "Avinash OP"],
    rexis: ["EdgeV4", "WMAX", "Anony Gaming", "Zoro Gaming"],
  },

  // Files in assets/thumbnails (big versions are in assets/thumbnails/large)
  thumbnails: [
    { file: "thumb-01.webp", alt: "Strongest iPad Player thumbnail" },
    { file: "thumb-05.webp", alt: "Pumpkin is Live thumbnail" },
    { file: "thumb-07.webp", alt: "Spartan King crate opening thumbnail" },
    { file: "thumb-04.webp", alt: "New Meta New Drills thumbnail" },
    { file: "thumb-12.webp", alt: "Crystal rifle live stream thumbnail" },
    { file: "thumb-10.webp", alt: "Janwar is Live thumbnail" },
    { file: "thumb-02.webp", alt: "New Season Rank Push thumbnail" },
    { file: "thumb-08.webp", alt: "Purple room live stream thumbnail" },
    { file: "thumb-03.webp", alt: "Conqueror Rank Push thumbnail" },
    { file: "thumb-09.webp", alt: "Birthday Stream thumbnail" },
    { file: "thumb-15.webp", alt: "BGMI New Update thumbnail" },
    { file: "thumb-06.webp", alt: "I'm Back thumbnail" },
    { file: "thumb-14.webp", alt: "Gold medal live stream thumbnail" },
    { file: "thumb-11.webp", alt: "Subscribers Room thumbnail" },
    { file: "thumb-13.webp", alt: "Faadu is Live thumbnail with pan" },
    { file: "thumb-16.webp", alt: "Faadu is Live thumbnail with pistol" },
  ],

  // Files in assets/banners, all 1546 x 423
  banners: [
    { file: "maxx-gaming.jpg", alt: "Maxx Gaming banner" },
    { file: "aerys-mono.jpg", alt: "Aerys Gaming black and white banner" },
    { file: "monkey-d-luffy.jpg", alt: "Monkey D Luffy banner" },
    { file: "zyrox.jpg", alt: "Zyrox Gaming banner" },
    { file: "reze.jpg", alt: "Reze banner" },
    { file: "no1storm.jpg", alt: "No1Storm banner" },
    { file: "aerys-blue.jpg", alt: "Aerys Gaming blue banner" },
    { file: "matthew.jpg", alt: "Matthew banner" },
    { file: "gazab-gfx.jpg", alt: "Gazab Gfx banner" },
  ],

  // Files in assets/logos, all square
  logos: [
    { file: "maxx-gaming.webp", alt: "Maxx Gaming logo" },
    { file: "no1storm.webp", alt: "No1Storm logo" },
    { file: "grow-more.webp", alt: "Grow More logo" },
    { file: "radeem-7x.webp", alt: "Radeem 7X logo" },
    { file: "portrait.webp", alt: "Rexis Gfx logo" },
  ],

  // Files in assets/overlays: name.mp4 plus name.webp as the still picture
  overlays: [
    { file: "maxx-gaming", alt: "Maxx Gaming stream overlay" },
    { file: "op-noro", alt: "OP Noro stream overlay" },
    { file: "fusion", alt: "Fusion stream overlay" },
    { file: "zodd", alt: "Zodd stream overlay" },
    { file: "kaal", alt: "Kaal stream overlay" },
    { file: "edge", alt: "Edge stream overlay" },
  ],
};

const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

document.querySelectorAll("[data-order-link]").forEach((a) => {
  a.href = SITE.orderLink;
  a.target = "_blank";
  a.rel = "noopener";
});
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const rupeeRange = (low, high) => (low === high ? rupees(low) : `${rupees(low)} to ${rupees(high)}`);
const SINGLE_LOW = SITE.singles.reduce((sum, s) => sum + s.low, 0);
const SINGLE_HIGH = SITE.singles.reduce((sum, s) => sum + s.high, 0);
const fill = (name, text) => document.querySelectorAll(`[data-${name}]`).forEach((el) => { el.textContent = text; });
fill("price", rupees(SITE.price));
fill("single-low", rupees(Math.floor((SINGLE_LOW - 1) / 1000) * 1000));
fill("single-range", rupeeRange(SINGLE_LOW, SINGLE_HIGH));
document.querySelectorAll("[data-instagram]").forEach((a) => {
  a.href = SITE.instagram[a.dataset.instagram];
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll("[data-clients]").forEach((ul) => {
  [...SITE.clients[ul.dataset.clients], "and many more"].forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    ul.append(li);
  });
});
