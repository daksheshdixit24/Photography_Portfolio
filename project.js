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
        <figure class="ch-scatter-pic" style="--r:${s.ratio || 3 / 2};--x:${s.x};--y:${s.y};--w:${s.w};--px:${s.px ?? s.x};--py:${s.py ?? s.y};--pw:${s.pw ?? s.w * 2};--d:${si * 0.15 + 0.3}s">
          <img src="${s.src}" alt="${c.title}, photograph ${si + 1}" loading="lazy">
        </figure>`).join("");
    screen.innerHTML = `
      ${scatter ? `<div class="ch-scatter">${scatter}</div>` : ""}
      <div class="ch">
        <div class="ch-main">
          ${t && t.src ? `<figure class="ch-pic" style="--r:${t.ratio || 4 / 3}"><img src="${t.src}" alt="${c.title}"></figure>` : ""}
          <h2 class="ch-name"><span>${c.title}</span></h2>
        </div>
        ${left ? `<p class="ch-text ch-text-left">${left}</p>` : ""}
        ${right ? `<p class="ch-text ch-text-right">${right}</p>` : ""}
      </div>`;
    list.appendChild(screen);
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

// each chapter name is sized to 70% of the chapter's picture width (30% smaller than edge to edge), centred under it
function fitChapterNames() {
  document.querySelectorAll(".ch-main").forEach((m) => {
    const h = m.querySelector(".ch-name"), span = h.querySelector("span");
    h.style.fontSize = "100px";                                // measure at a known size…
    const textW = span.getBoundingClientRect().width;
    if (textW) h.style.fontSize = `${100 * m.clientWidth / textW * 0.7}px`; // …then 70% of the picture's width
  });
}
fitChapterNames();
if (document.fonts) document.fonts.ready.then(() => { fitChapterNames(); measure(); });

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
  scrollTo({ top: touchStartScroll - (e.touches[0].clientY - touchY), behavior: "instant" });
}, { passive: false });
addEventListener("touchend", (e) => {          // …and settles one step on when let go
  const d = e.changedTouches[0].clientY - touchY;
  glideTo(d < -40 ? at_ + 1 : d > 40 ? at_ - 1 : at_);
});

addEventListener("resize", () => { fitChapterNames(); measure(); scrollTo({ top: stops[at_] || 0, behavior: "instant" }); });
addEventListener("load", () => { measure(); at_ = nearest(); });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
measure();
scrollTo({ top: 0, behavior: "instant" });
