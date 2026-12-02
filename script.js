// ---------------------------------------------------------------
// Your photos. To use your own images, put them in an "images"
// folder next to this file and change `src` to e.g. "images/beach.jpg".
// `category` must match a filter button: portrait, landscape or street.
// ---------------------------------------------------------------
const PHOTOS = [
  { src: "https://picsum.photos/seed/pf1/900/1200",  title: "Morning Portrait",  category: "portrait" },
  { src: "https://picsum.photos/seed/pf2/1200/800",  title: "Valley Fog",        category: "landscape" },
  { src: "https://picsum.photos/seed/pf3/900/1100",  title: "Crosswalk",         category: "street" },
  { src: "https://picsum.photos/seed/pf4/1200/900",  title: "Coastline",         category: "landscape" },
  { src: "https://picsum.photos/seed/pf5/900/1300",  title: "Studio Light",      category: "portrait" },
  { src: "https://picsum.photos/seed/pf6/1200/800",  title: "Night Market",      category: "street" },
  { src: "https://picsum.photos/seed/pf7/900/1200",  title: "Window Seat",       category: "portrait" },
  { src: "https://picsum.photos/seed/pf8/1200/1000", title: "Mountain Pass",     category: "landscape" },
  { src: "https://picsum.photos/seed/pf9/900/1100",  title: "Rain on Glass",     category: "street" },
  { src: "https://picsum.photos/seed/pf10/1200/800", title: "Golden Field",      category: "landscape" },
  { src: "https://picsum.photos/seed/pf11/900/1200", title: "Old Friends",       category: "portrait" },
  { src: "https://picsum.photos/seed/pf12/1200/900", title: "Subway Platform",   category: "street" },
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
let visible = [];     // indices of photos shown under the current filter
let current = 0;      // position within `visible`
let lastFocus = null;

// Build the gallery
PHOTOS.forEach((photo, i) => {
  const tile = document.createElement("button");
  tile.className = "tile";
  tile.dataset.index = i;
  tile.dataset.category = photo.category;
  tile.setAttribute("aria-label", `Open ${photo.title}`);
  tile.innerHTML = `<img src="${photo.src}" alt="${photo.title}" loading="lazy"><span class="cap">${photo.title}</span>`;
  tile.addEventListener("click", () => open(i));
  gallery.appendChild(tile);
});

// Filters
function applyFilter(filter) {
  visible = [];
  gallery.querySelectorAll(".tile").forEach((tile) => {
    const show = filter === "all" || tile.dataset.category === filter;
    tile.classList.toggle("is-hidden", !show);
    if (show) visible.push(Number(tile.dataset.index));
  });
}
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    applyFilter(btn.dataset.filter);
  });
});
applyFilter("all");

// Lightbox
function show(pos) {
  current = (pos + visible.length) % visible.length;
  const photo = PHOTOS[visible[current]];
  lbImg.src = photo.src;
  lbImg.alt = photo.title;
  lbCaption.textContent = `${photo.title}  ·  ${current + 1} / ${visible.length}`;
}
function open(index) {
  lastFocus = document.activeElement;
  show(visible.indexOf(index));
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lb-close").focus();
}
function close() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
lightbox.querySelector(".lb-close").addEventListener("click", close);
lightbox.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lightbox.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// Swipe on touch screens
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

document.getElementById("year").textContent = new Date().getFullYear();
