// ------------------------------------------------------------
// One project's own page: project.html?p=<slug>
// Reads the project from projects.js and lays out its photographs.
// ------------------------------------------------------------
const slug = new URLSearchParams(location.search).get("p");
const at = projects.findIndex((p) => p.slug === slug);
if (at === -1) location.replace("./"); // unknown project → back to the home page

const p = projects[at] || projects[0];

// page title, wall colour and texture match the project on the home page
document.title = `${p.title} — Dakshesh`;
document.documentElement.style.backgroundColor = p.wall || "#f6f1e9";
document.documentElement.style.setProperty("--texture", p.texture ?? 1);
document.querySelector('meta[name="theme-color"]').content = p.wall || "#f6f1e9";

document.getElementById("title").textContent = p.title;
// the description: one or more paragraphs (a blank line in the text starts a new one)
const desc = document.getElementById("desc");
(p.description || "").split(/\n\s*\n/).filter(Boolean).forEach((para) => {
  const el = document.createElement("p");
  el.textContent = para.trim();
  desc.appendChild(el);
});

// grey stand-ins until the real photographs are added
const standIns = (n, from = 0) =>
  Array.from({ length: n }, (_, i) => ({ ratio: [3 / 2, 4 / 5, 3 / 2, 1, 2 / 3][(i + from) % 5] }));

const list = document.getElementById("photos");
const plateHTML = (ph, n) => {
  const fig = document.createElement("figure");
  fig.className = "plate";
  fig.style.setProperty("--r", ph.ratio || 3 / 2);
  fig.innerHTML = ph.src
    ? `<img src="${ph.src}" alt="${p.title}, photograph ${n}" ${n > 1 ? 'loading="lazy"' : ""}>`
    : `<div class="placeholder" style="--a:${p.tones[0]};--b:${p.tones[1]}"></div>`;
  // each photograph gets a full screen of its own (one "step" of the scroll)
  const step = document.createElement("section");
  step.className = "step";
  step.appendChild(fig);
  return step;
};

const chapterSlides = [];
if (p.chapters && p.chapters.length) {
  // a project with chapters: after the description, each chapter opens with its own
  // screen — the chapter name at the top, the chapter's picture, and two staggered paragraphs —
  // followed by that chapter's photographs
  let n = 0;
  p.chapters.forEach((c, ci) => {
    const screen = document.createElement("section");
    screen.className = "step chapter-screen";
    const [left = "", right = ""] = c.text || [];
    const t = c.thumb;
    // photographs scattered around the chapter's picture (if the chapter has any)
    const scatter = (c.scatter || []).map((s, si) => `
        <figure class="ch-scatter-pic" data-r="${s.ratio || 3 / 2}" style="--r:${s.ratio || 3 / 2};--d:${si * 0.1 + 0.3}s">
          <img src="${s.src}" alt="${c.title}, photograph ${si + 1}" loading="lazy">
        </figure>`).join("");
    screen.innerHTML = `
      ${scatter ? `<div class="ch-scatter">${scatter}</div>` : ""}
      <div class="ch">
        <div class="ch-main">
          ${t && t.src ? `<figure class="ch-pic" style="--r:${t.ratio || 4 / 3}"><button class="ch-open" type="button" data-ch="${ci}" aria-label="Open the slideshow: ${c.title}"><img src="${t.src}" alt="${c.title}"></button></figure>` : ""}
        </div>
        ${left ? `<p class="ch-text ch-text-left">${left}</p>` : ""}
        ${right ? `<p class="ch-text ch-text-right">${right}</p>` : ""}
      </div>`;
    list.appendChild(screen);
    // the slideshow for this chapter: its centre picture first, then the scattered ones
    chapterSlides[ci] = [
      ...(t && t.src ? [{ src: t.src, alt: c.title }] : []),
      ...(c.scatter || []).map((s, k) => ({ src: s.src, alt: `${c.title}, photograph ${k + 1}` })),
    ];
    (c.photos || []).forEach((ph) => list.appendChild(plateHTML(ph, ++n)));
  });
} else {
  // a project without chapters: its photographs one after another
  // (the full set if given, otherwise the cover plus grey stand-ins)
  const photos = p.photos && p.photos.length
    ? p.photos
    : [{ src: p.src, ratio: p.ratio }, ...standIns(Math.min((p.count || 6) - 1, 5))];
  photos.forEach((ph, i) => list.appendChild(plateHTML(ph, i + 1)));
}


// ---------- Full-screen slideshow ----------
// Clicking a chapter's centre picture opens its photographs one at a time, large.
// Arrows, the arrow keys or a swipe move between them; Close, Esc or a click on the
// empty background shuts it.
const show = document.createElement("div");
show.className = "slideshow";
show.hidden = true;
show.setAttribute("role", "dialog");
show.setAttribute("aria-modal", "true");
show.setAttribute("aria-label", "Slideshow");
show.style.backgroundColor = p.wall || "#f6f1e9";
show.innerHTML = `
  <button class="ss-close" type="button">Close</button>
  <button class="ss-prev" type="button" aria-label="Previous photograph">&larr;</button>
  <figure class="ss-stage"><img alt=""></figure>
  <button class="ss-next" type="button" aria-label="Next photograph">&rarr;</button>
  <p class="ss-count" aria-live="polite"></p>`;
document.body.appendChild(show);
const ssImg = show.querySelector(".ss-stage img");
let slides = [], slideAt = 0, opener = null;
const slideshowOpen = () => !show.hidden;

function showSlide(i) {
  slideAt = (i + slides.length) % slides.length;      // wraps round at either end
  const sl = slides[slideAt];
  ssImg.classList.remove("is-in");
  ssImg.onload = () => ssImg.classList.add("is-in");  // each photograph fades in
  ssImg.src = sl.src;
  ssImg.alt = sl.alt;
  if (ssImg.complete) ssImg.classList.add("is-in");
  show.querySelector(".ss-count").textContent = `${slideAt + 1} / ${slides.length}`;
  new Image().src = slides[(slideAt + 1) % slides.length].src; // fetch the next one early
}
function openShow(list, i, from) {
  slides = list; opener = from;
  show.hidden = false;
  document.documentElement.classList.add("ss-open");
  showSlide(i);
  show.querySelector(".ss-close").focus();
}
function closeShow() {
  show.hidden = true;
  document.documentElement.classList.remove("ss-open");
  if (opener) opener.focus();
}

list.addEventListener("click", (e) => {
  const b = e.target.closest(".ch-open");
  if (b) openShow(chapterSlides[+b.dataset.ch], 0, b);
});
show.querySelector(".ss-close").addEventListener("click", closeShow);
show.querySelector(".ss-prev").addEventListener("click", () => showSlide(slideAt - 1));
show.querySelector(".ss-next").addEventListener("click", () => showSlide(slideAt + 1));
ssImg.addEventListener("click", () => showSlide(slideAt + 1));  // click the photograph: next
show.addEventListener("click", (e) => { if (e.target === show || e.target.classList.contains("ss-stage")) closeShow(); });
addEventListener("keydown", (e) => {
  if (!slideshowOpen()) return;
  if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); showSlide(slideAt + 1); }
  else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); showSlide(slideAt - 1); }
  else if (e.key === "Escape") { e.preventDefault(); closeShow(); }
  else if (e.key === "Tab") {                          // keep the keyboard inside the slideshow
    const btns = [...show.querySelectorAll("button")];
    const k = btns.indexOf(document.activeElement);
    e.preventDefault();
    btns[(k + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
  }
});
let ssTouchX = 0;
show.addEventListener("touchstart", (e) => { ssTouchX = e.touches[0].clientX; }, { passive: true });
show.addEventListener("touchend", (e) => {
  const d = e.changedTouches[0].clientX - ssTouchX;
  if (d < -40) showSlide(slideAt + 1);
  else if (d > 40) showSlide(slideAt - 1);
});

// ---------- The scattered photographs ----------
// Each one gets a random size and a random spot on the screen that keeps clear of the
// header, the centre picture and the other photographs. A new arrangement is drawn on
// every page load; within one visit it stays the same (even if the window is resized,
// the same "seed" is used so the photographs keep their sizes). If they don't all fit, every photograph is made a little smaller and it tries again.
function seeded(seed) {                          // a repeatable random-number generator
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const scatterSeed = Math.floor(Math.random() * 2 ** 31); // a fresh shuffle each time the page loads
function layoutScatter() {
  document.querySelectorAll(".chapter-screen").forEach((screen) => {
    const figs = [...screen.querySelectorAll(".ch-scatter-pic")];
    if (!figs.length) return;
    const box = screen.getBoundingClientRect();
    const W = box.width, H = Math.min(box.height, innerHeight);
    const phone = W < 600;
    const edge = phone ? 12 : 24, gap = phone ? 10 : 18;
    const top = phone ? 64 : 72, bottom = phone ? 28 : 28;   // room for the 18px drift-in
    const m = screen.querySelector(".ch-main").getBoundingClientRect();
    const keepOut = { l: m.left - box.left - gap, t: m.top - box.top - gap - 14, r: m.right - box.left + gap, b: m.bottom - box.top + gap };
    const free = (W - 2 * edge) * (H - top - bottom) - (keepOut.r - keepOut.l) * (keepOut.b - keepOut.t);
    let unit = Math.sqrt(free / figs.length) * (phone ? 0.62 : 0.6); // the side of an "average" photograph

    for (let attempt = 0; attempt < 30; attempt++, unit *= 0.95) {
      const rand = seeded(scatterSeed);
      const sized = figs.map((f, i) => {
        const r = +f.dataset.r, k = phone ? 0.75 + rand() * 0.6 : 0.5 + rand() * 1.1; // 50%–160% of average (75%–135% on phones, so none get tiny)
        return { f, i, w: unit * k * Math.sqrt(r), h: unit * k / Math.sqrt(r) };
      }).sort((a, b) => b.w * b.h - a.w * a.h);            // biggest first: they are hardest to fit
      const placed = [keepOut];
      const ok = sized.every((p) => {
        for (let tries = 0; tries < 600; tries++) {
          const x = edge + rand() * (W - 2 * edge - p.w), y = top + rand() * (H - top - bottom - p.h);
          const me = { l: x, t: y, r: x + p.w, b: y + p.h };
          if (x < edge || y < top || placed.some((o) => me.l < o.r + gap && o.l < me.r + gap && me.t < o.b + gap && o.t < me.b + gap)) continue;
          placed.push(me); p.x = x; p.y = y;
          return true;
        }
        return false;
      });
      if (!ok) continue;
      sized.forEach((p) => Object.assign(p.f.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${p.w}px` }));
      return;
    }
  });
}
layoutScatter();

// each photograph is revealed as it scrolls into view
const plates = [...list.querySelectorAll(".plate, .ch, .ch-scatter")];
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  plates.forEach((f) => f.classList.add("is-in"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  plates.forEach((f) => io.observe(f));
}

// ---------- One scroll = one screen ----------
// The page moves in steps: the text, then each photograph. A whole scroll gesture
// (including trackpad "coasting") moves exactly one step; so do the arrow keys and a swipe.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const steps = [...document.querySelectorAll(".step")];
let stops = [];
function measure() {
  const vh = innerHeight;
  stops = [];
  // one stop per screen: even a step a little taller than the window is a single scroll
  steps.forEach((st) => stops.push(st.offsetTop));
  const max = document.documentElement.scrollHeight - vh;
  stops = [...new Set(stops.map((y) => Math.min(Math.round(y), max)))].sort((a, b) => a - b);
}
const nearest = () => {
  let best = 0;
  stops.forEach((y, i) => { if (Math.abs(y - scrollY) < Math.abs(stops[best] - scrollY)) best = i; });
  return best;
};

let at_ = 0, glideId = 0, gliding = false;
function glideTo(i) {
  at_ = Math.min(Math.max(i, 0), stops.length - 1);
  const start = scrollY, end = stops[at_], dist = end - start, id = ++glideId;
  const duration = reduceMotion ? 0 : 900;
  if (!duration || Math.abs(dist) < 1) { scrollTo({ top: end, behavior: "instant" }); return; }
  gliding = true;
  const t0 = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // gentle start and stop
  (function frame(now) {
    if (id !== glideId) return;
    const t = Math.min((now - t0) / duration, 1);
    scrollTo({ top: start + dist * ease(t), behavior: "instant" });
    if (t < 1) requestAnimationFrame(frame);
    else gliding = false;
  })(t0);
}

let wheelLocked = false, wheelSum = 0, wheelIdle, lastMag = 0;
addEventListener("wheel", (e) => {
  if (e.ctrlKey) return;                       // pinch-zoom on a trackpad: leave it alone
  e.preventDefault();
  if (slideshowOpen()) return;                 // the slideshow is open: the page stays put
  const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  const mag = Math.abs(d);
  clearTimeout(wheelIdle);
  wheelIdle = setTimeout(() => { wheelLocked = false; wheelSum = 0; }, 150);
  if (wheelLocked && !gliding && mag > lastMag * 1.6 + 4) { wheelLocked = false; wheelSum = 0; }
  lastMag = mag;
  if (wheelLocked) return;
  wheelSum += d;
  if (Math.abs(wheelSum) > 24) {
    wheelLocked = true;
    glideTo(at_ + Math.sign(wheelSum));
    wheelSum = 0;
  }
}, { passive: false });

addEventListener("keydown", (e) => {
  if (slideshowOpen()) return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); glideTo(at_ + 1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); glideTo(at_ - 1); }
  if (e.key === "Home") { e.preventDefault(); glideTo(0); }
  if (e.key === "End") { e.preventDefault(); glideTo(stops.length - 1); }
});

let touchY = 0, touchStartScroll = 0;
addEventListener("touchstart", (e) => {
  touchY = e.touches[0].clientY; touchStartScroll = scrollY; glideId++; gliding = false;
}, { passive: true });
addEventListener("touchmove", (e) => {
  e.preventDefault();                          // the page follows the finger…
  if (slideshowOpen()) return;
  scrollTo({ top: touchStartScroll - (e.touches[0].clientY - touchY), behavior: "instant" });
}, { passive: false });
addEventListener("touchend", (e) => {          // …and settles one step on when let go
  if (slideshowOpen()) return;
  const d = e.changedTouches[0].clientY - touchY;
  glideTo(d < -40 ? at_ + 1 : d > 40 ? at_ - 1 : at_);
});

addEventListener("resize", () => { layoutScatter(); measure(); scrollTo({ top: stops[at_] || 0, behavior: "instant" }); });
addEventListener("load", () => { measure(); at_ = nearest(); });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
measure();
scrollTo({ top: 0, behavior: "instant" });
