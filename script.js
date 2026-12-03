// ------------------------------------------------------------
// Projects on the wall. One entry = one framed work = one project.
// To use a real photo, add  src: "images/your-photo.jpg"
// and set ratio to the photo's width ÷ height (e.g. 3/2, 4/5).
// "description" is the short text shown under each work (1–3 sentences).
// ------------------------------------------------------------
const projects = [
  { title: "Project One",   place: "Place", year: 2026, count: 12, ratio: 4 / 5, tones: ["#d8d2c8", "#9c958a"],
    description: "A short description of the project goes here — what it is about and where it was made." },
  { title: "Project Two",   place: "Place", year: 2025, count: 18, ratio: 3 / 2, tones: ["#c9cfd4", "#6f7a82"],
    description: "Two or three lines about the idea behind this series and what drew you to it." },
  { title: "Project Three", place: "Place", year: 2025, count: 9,  ratio: 1,     tones: ["#e1d9d0", "#b08f78"],
    description: "A few words on the place, the people, or the light that shaped this work." },
  { title: "Project Four",  place: "Place", year: 2024, count: 24, ratio: 2 / 3, tones: ["#cfd3c8", "#7d8670"],
    description: "Describe the project in a sentence or two. Keep it short; the photographs do the rest." },
  { title: "Project Five",  place: "Place", year: 2024, count: 15, ratio: 16 / 10, tones: ["#d4d4d4", "#5e5e5e"],
    description: "Where, when and why — a brief note to set the scene for the viewer." },
  { title: "Project Six",   place: "Place", year: 2023, count: 11, ratio: 4 / 5, tones: ["#dcd3cf", "#8e7069"],
    description: "A short description of the project goes here." },
  { title: "Project Seven", place: "Place", year: 2023, count: 20, ratio: 3 / 2, tones: ["#cdd2d9", "#4f5d6e"],
    description: "One or two sentences about the series, its subject and its mood." },
  { title: "Project Eight", place: "Place", year: 2022, count: 7,  ratio: 5 / 7, tones: ["#e0dccf", "#a19a7c"],
    description: "A closing note about this body of work and what it means to you." },
];

const wall = document.getElementById("wall");
const track = document.getElementById("track");
const countEl = document.getElementById("count");
const bar = document.getElementById("bar");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");

// ---------- Build the works ----------
projects.forEach((p, i) => {
  const work = document.createElement("article");
  work.className = "work";
  work.tabIndex = 0;
  work.style.setProperty("--r", p.ratio);

  const picture = p.src
    ? `<img src="${p.src}" alt="${p.title}" loading="lazy">`
    : `<div class="placeholder" style="--a:${p.tones[0]};--b:${p.tones[1]}"></div>`;

  work.innerHTML = `
    <div class="hang">
      <div class="sway">
        <svg class="wire" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 46 L50 2 L100 46"/><circle cx="50" cy="2" r="2"/>
        </svg>
        <div class="frame"><div class="photo">${picture}</div></div>
      </div>
    </div>
    <div class="label">
      <span class="no">${pad(i + 1)}</span>
      <h2>${p.title}</h2>
      <p>${p.place}, ${p.year}<br>${p.count} photographs</p>
      ${p.description ? `<p class="desc">${p.description}</p>` : ""}
    </div>`;
  track.appendChild(work);
});

const works = [...track.querySelectorAll(".work")];

// ---------- Hang each work as it first comes into view ----------
function startHanging() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    works.forEach((w) => w.classList.add("is-hung"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--delay", `${n++ * 0.18}s`);
        e.target.classList.add("is-hung");
        io.unobserve(e.target);
      });
    },
    { root: wall, rootMargin: "0px 10% 0px 0px" }
  );
  works.forEach((w) => io.observe(w));
}
// short pause so the page settles before frames drop in
setTimeout(startHanging, reduceMotion ? 0 : 300);

// ---------- Turn vertical scrolling into walking along the wall ----------
let target = 0, current = 0, driving = false;
const maxScroll = () => wall.scrollWidth - wall.clientWidth;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

function glideBy(dx) {
  if (!driving) target = current = wall.scrollLeft;
  target = clamp(target + dx, 0, maxScroll());
  driving = true;
}

wall.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // sideways swipes stay native
    e.preventDefault();
    glideBy(e.deltaY * (e.deltaMode === 1 ? 32 : 1));
  },
  { passive: false }
);

addEventListener("keydown", (e) => {
  const step = wall.clientWidth * 0.7;
  if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); glideBy(step); }
  if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); glideBy(-step); }
  if (e.key === "Home") glideBy(-maxScroll());
  if (e.key === "End") glideBy(maxScroll());
});

// ---------- Every frame: glide, sway, parallax, counter ----------
let last = 0, velocity = 0;

function tick() {
  if (driving) {
    current += (target - current) * 0.075;
    if (Math.abs(target - current) < 0.5) { current = target; driving = false; }
    wall.scrollLeft = current;
  } else {
    current = wall.scrollLeft;
  }

  const x = wall.scrollLeft;
  velocity += (x - last - velocity) * 0.06;
  last = x;

  const mid = wall.clientWidth / 2;
  let nearest = 0, nearestDist = Infinity;

  works.forEach((w, i) => {
    const r = w.getBoundingClientRect();
    const offset = (r.left + r.width / 2 - mid) / wall.clientWidth; // -1 … 1 around centre
    if (Math.abs(offset) < nearestDist) { nearestDist = Math.abs(offset); nearest = i; }
    if (reduceMotion || Math.abs(offset) > 1.5) return;
    w.style.setProperty("--px", `${clamp(offset * -6, -7, 7).toFixed(2)}%`);
    w.style.setProperty("--sway", `${clamp(velocity * -0.025, -1, 1).toFixed(2)}deg`);
  });

  const progress = maxScroll() ? x / maxScroll() : 0;
  bar.style.transform = `scaleX(${progress})`;
  countEl.textContent = `${pad(nearest + 1)} / ${pad(works.length)}`;

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
