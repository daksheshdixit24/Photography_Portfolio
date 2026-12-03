// ------------------------------------------------------------
// Projects on the wall. One entry = one framed work = one project.
// To use a real photo, add  src: "images/your-photo.jpg"
// and set ratio to the photo's width ÷ height (e.g. 3/2, 4/5).
// "description" is the short text shown under each work (1–3 sentences).
// "wall" is the background colour while that project is on screen;
// "texture: 0" turns off the wall texture and grain for that project (1 = full).
// ------------------------------------------------------------
const projects = [
  { title: "Neighbourhood of Gods", place: "Jamalpur", year: 2026, count: 12, ratio: 2000 / 1501, wall: "#f0eee9", texture: 0, // Pantone 11-4201 Cloud Dancer
    src: "images/neighbourhood-of-gods-01.jpg", tones: ["#d8d2c8", "#9c958a"],
    description: "A short description of the project goes here — what it is about and where it was made." },
  { title: "Project Two",   place: "Place", year: 2025, count: 18, ratio: 3 / 2, wall: "#e9edf0", tones: ["#c9cfd4", "#6f7a82"],
    description: "Two or three lines about the idea behind this series and what drew you to it." },
  { title: "Project Three", place: "Place", year: 2025, count: 9,  ratio: 1,     wall: "#f3e7df", tones: ["#e1d9d0", "#b08f78"],
    description: "A few words on the place, the people, or the light that shaped this work." },
  { title: "Project Four",  place: "Place", year: 2024, count: 24, ratio: 2 / 3, wall: "#e8ece2", tones: ["#cfd3c8", "#7d8670"],
    description: "Describe the project in a sentence or two. Keep it short; the photographs do the rest." },
  { title: "Project Five",  place: "Place", year: 2024, count: 15, ratio: 16 / 10, wall: "#ecebe8", tones: ["#d4d4d4", "#5e5e5e"],
    description: "Where, when and why — a brief note to set the scene for the viewer." },
  { title: "Project Six",   place: "Place", year: 2023, count: 11, ratio: 4 / 5, wall: "#f1e6e4", tones: ["#dcd3cf", "#8e7069"],
    description: "A short description of the project goes here." },
];

const wall = document.getElementById("wall");
const track = document.getElementById("track");
const countEl = document.getElementById("count");
const bar = document.getElementById("bar");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");

// ---------- Build the works: one full-screen "slide" per project ----------
const introSlide = track.querySelector(".slide"); // the "Projects" screen
projects.forEach((p, i) => {
  // project 1 sits beside the "Projects" heading; every other project gets its own screen
  let slide = introSlide;
  if (i > 0) {
    slide = document.createElement("section");
    slide.className = "slide";
  }

  const work = document.createElement("article");
  work.className = "work";
  work.style.setProperty("--r", p.ratio);

  const picture = p.src
    ? `<img src="${p.src}" alt="${p.title}" loading="lazy">`
    : `<div class="placeholder" style="--a:${p.tones[0]};--b:${p.tones[1]}"></div>`;

  work.innerHTML = `
    <div class="hang">
      <div class="sway">
        <div class="frame"><div class="photo">${picture}</div></div>
      </div>
    </div>
    <div class="label">
      <span class="no">${pad(i + 1)}</span>
      <h2>${p.title}</h2>
      <p>${p.place}, ${p.year}<br>${p.count} photographs</p>
      ${p.description ? `<p class="desc">${p.description}</p>` : ""}
    </div>`;
  slide.appendChild(work);
  if (i > 0) track.appendChild(slide);
});

const slides = [...track.querySelectorAll(".slide")]; // slide 0 = "Projects" + project 1
const works = [...track.querySelectorAll(".work")];
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

// ---------- Settle each work as it arrives on screen ----------
function startHanging() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    works.forEach((w) => w.classList.add("is-hung"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-hung");
        io.unobserve(e.target);
      });
    },
    { root: wall, threshold: 0 } // start as soon as any part shows, so a peeking photo appears too
  );
  works.forEach((w) => io.observe(w));
}
setTimeout(startHanging, reduceMotion ? 0 : 300);

// ---------- Layout: where each project sits on the wall ----------
// Page 1 is a full screen. On every later page the current project sits in the
// main area and 10% of the NEXT photo peeks in (tilted, without its details);
// the previous project fades out as it leaves. The last project is centred.
let targets = [];   // scroll position for each page

function offsetIn(el, ancestor) {
  let x = 0;
  while (el && el !== ancestor) { x += el.offsetLeft; el = el.offsetParent; }
  return x;
}

function layoutWall() {
  const vw = wall.clientWidth;
  const edge = Math.min(48, vw * 0.05);       // minimum space left of the current project
  const frames = works.map((w) => w.querySelector(".frame"));
  const fw = frames.map((f) => f.offsetWidth);
  const last = works.length - 1;

  // how much of the NEXT photo shows on each page: 10% of that photo's width
  const peek = fw.map((w, i) => (i < last ? fw[i + 1] * 0.1 : 0));
  // space left of each project: centred in the area before the peek
  const L = fw.map((w, i) => Math.max(edge, (vw - peek[i] - w) / 2));

  // gaps: exactly enough for the next photo to show its 10%
  // (the previous project fades out as it leaves, so it never needs extra room)
  slides.forEach((s) => { s.style.marginLeft = ""; s.style.marginRight = ""; });
  const f1Right = offsetIn(frames[0], track) + fw[0];
  slides[1].style.marginLeft = `${Math.max(0, f1Right + L[1] - vw + 40)}px`;
  for (let i = 2; i <= last; i++) {
    // a project's label can be wider than a narrow photo, so use the project's full width
    const width = Math.max(fw[i - 1], slides[i - 1].offsetWidth);
    const gap = vw - peek[i - 1] - L[i - 1] - width;
    slides[i].style.marginLeft = `${Math.max(8, gap)}px`;
  }
  slides[last].style.marginRight = `${L[last]}px`;

  // where to stop for each page
  const x = frames.map((f) => offsetIn(f, track));
  targets = [0];
  for (let i = 1; i <= last; i++) targets[i] = x[i] - L[i];
}

// which page we're on, as a smooth number (1.5 = halfway between pages 2 and 3)
function posAt(x) {
  if (x <= targets[0]) return 0;
  for (let i = 0; i < targets.length - 1; i++) {
    if (x < targets[i + 1]) return i + (x - targets[i]) / (targets[i + 1] - targets[i]);
  }
  return targets.length - 1;
}

layoutWall();

// ---------- One scroll = one project ----------
let index = 0;          // which slide is showing
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
// The wall is moved with a GPU transform (much smoother than scrolling a hidden container)
let wallX = 0;
function setWallX(x) {
  wallX = x;
  track.style.transform = `translate3d(${-x}px, 0, 0)`;
}
setWallX(0);            // always open on the first screen
let glideId = 0;        // cancels an older glide if a new one starts
let gliding = false;

function glideTo(i) {
  index = clamp(i, 0, slides.length - 1);
  const start = wallX;
  const end = targets[index];
  const dist = end - start;
  const id = ++glideId;
  const duration = reduceMotion ? 0 : 750;

  if (!duration || Math.abs(dist) < 1) { setWallX(end); return; }

  gliding = true;
  const t0 = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 4); // moves at once, then settles gently

  (function step(now) {
    if (id !== glideId) return;
    const t = Math.min((now - t0) / duration, 1);
    setWallX(start + dist * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else gliding = false;
  })(t0);
}

// Mouse wheel / trackpad: a whole gesture (including trackpad "coasting")
// counts as ONE step. The next step needs a short pause in scrolling.
let wheelLocked = false, wheelSum = 0, wheelIdle, lastMag = 0;
wall.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const mag = Math.abs(d);
    clearTimeout(wheelIdle);
    wheelIdle = setTimeout(() => { wheelLocked = false; wheelSum = 0; }, 150);
    // trackpad "coasting" fades out; a new swipe makes the numbers jump up again
    if (wheelLocked && !gliding && mag > lastMag * 1.6 + 4) { wheelLocked = false; wheelSum = 0; }
    lastMag = mag;
    if (wheelLocked) return;
    wheelSum += d;
    if (Math.abs(wheelSum) > 24) {
      wheelLocked = true;
      glideTo(index + Math.sign(wheelSum));
      wheelSum = 0;
    }
  },
  { passive: false }
);

// Arrow button (bottom right)
const nextBtn = document.getElementById("next");
nextBtn.addEventListener("click", () => glideTo(index + 1));

// Keyboard
addEventListener("keydown", (e) => {
  if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); glideTo(index + 1); }
  if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); glideTo(index - 1); }
  if (e.key === "Home") glideTo(0);
  if (e.key === "End") glideTo(slides.length - 1);
});

// Touch: the wall follows your finger; on release it settles one project over
let touchX = 0, touchY = 0, touchStart = 0, swipe = null;
wall.addEventListener("touchstart", (e) => {
  const t = e.touches[0];
  touchX = t.clientX; touchY = t.clientY; touchStart = wallX; swipe = null;
  glideId++; gliding = false;               // stop any glide in progress
}, { passive: true });
wall.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  const dx = t.clientX - touchX, dy = t.clientY - touchY;
  if (!swipe && Math.hypot(dx, dy) > 6) swipe = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
  if (!swipe) return;
  e.preventDefault();
  if (swipe === "x") setWallX(touchStart - dx);
}, { passive: false });
wall.addEventListener("touchend", (e) => {
  if (!swipe) return;
  const t = e.changedTouches[0];
  const d = swipe === "x" ? t.clientX - touchX : t.clientY - touchY;
  glideTo(d < -40 ? index + 1 : d > 40 ? index - 1 : index);
});

// Re-measure if the window size changes
addEventListener("resize", () => { layoutWall(); setWallX(targets[index]); });
addEventListener("load", () => { layoutWall(); setWallX(targets[index]); });

// ---------- Wall colour: fades between each project's own colour ----------
const hexToRgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const wallColours = projects.map((p) => hexToRgb(p.wall || "#f6f1e9"));
const textures = projects.map((p) => (p.texture ?? 1));
const rootStyle = document.documentElement.style;
let lastWall = "", lastTex = "";
function paintWall(pos) {
  const i = clamp(Math.floor(pos), 0, wallColours.length - 1);
  const j = clamp(i + 1, 0, wallColours.length - 1);
  const t = clamp(pos - i, 0, 1);
  const rgb = wallColours[i].map((c, k) => Math.round(c + (wallColours[j][k] - c) * t));
  const colour = `rgb(${rgb.join(",")})`;
  const tex = (textures[i] + (textures[j] - textures[i]) * t).toFixed(2);
  if (tex !== lastTex) { document.documentElement.style.setProperty("--texture", tex); lastTex = tex; }
  if (colour !== lastWall) {
    rootStyle.backgroundColor = colour;
    // progress bar: a deeper shade of the same wall colour (an exact match would be invisible)
    const [h, sat] = rgbToHsl(rgb);
    bar.style.background = `hsl(${h} ${Math.round(Math.min(sat * 0.9, 45))}% 42%)`;
    progressTrack.style.background = `hsl(${h} ${Math.round(Math.min(sat * 0.9, 45))}% 42% / .18)`;
    lastWall = colour;
  }
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round(((h * 60) + 360) % 360), s * 100, l * 100];
}
const progressTrack = document.querySelector(".progress");

// ---------- Every frame: sway, parallax, counter, wall colour ----------
let last = 0, velocity = 0;

function tick() {
  const x = wallX;
  velocity += (x - last - velocity) * 0.06;
  last = x;

  const pos = posAt(x);              // 0 = first page (project 1), 1 = project 2, …
  works.forEach((w, i) => {
    const offset = i - pos;         // 0 when this project is on screen, 1 when it's peeking
    if (Math.abs(offset) > 1.5) return;
    // while peeking: tilted a little, details hidden; both settle as it arrives
    w.style.setProperty("--tilt", `${(clamp(offset, 0, 1) * 3).toFixed(2)}deg`);
    w.style.setProperty("--details", (1 - clamp((offset - 0.15) / 0.35, 0, 1)).toFixed(2));
    // the previous project fades away as it leaves to the left
    w.style.setProperty("--present", (1 - clamp((-offset - 0.25) / 0.45, 0, 1)).toFixed(2));
    if (reduceMotion) return;
    w.style.setProperty("--px", `${clamp(offset * -6, -7, 7).toFixed(2)}%`);
    w.style.setProperty("--sway", `${clamp(velocity * -0.02, -1, 1).toFixed(2)}deg`);
  });

  paintWall(pos);

  const current = clamp(Math.round(pos) + 1, 1, works.length);
  countEl.textContent = `${pad(current)} / ${pad(works.length)}`;
  nextBtn.disabled = current === works.length; // hide the arrow on the last project
  bar.style.transform = `scaleX(${clamp((pos + 1) / works.length, 0, 1)})`;

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
