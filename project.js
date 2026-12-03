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
document.getElementById("desc").textContent = p.description || "";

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
  return fig;
};

if (p.chapters && p.chapters.length) {
  // a project with chapters shows just the map under the title: one picture per chapter
  // (no photographs below it for now)
  const map = document.getElementById("map");
  map.innerHTML = p.chapters.map((c, ci) => {
    const t = c.thumb;
    const pic = t && t.src
      ? `<img src="${t.src}" alt="${c.title}">`
      : `<div class="placeholder" style="--a:${p.tones[0]};--b:${p.tones[1]}"></div>`;
    return `
      <div class="branch">
        <span class="branch-pic" style="--r:${(t && t.ratio) || 4 / 3}">
          ${pic}
          <span class="branch-title">${c.title}</span>
        </span>
      </div>`;
  }).join("");
  map.hidden = false;
} else {
  // a project without chapters: its photographs one after another
  // (the full set if given, otherwise the cover plus grey stand-ins)
  const photos = p.photos && p.photos.length
    ? p.photos
    : [{ src: p.src, ratio: p.ratio }, ...standIns(Math.min((p.count || 6) - 1, 5))];
  photos.forEach((ph, i) => list.appendChild(plateHTML(ph, i + 1)));
}

// each photograph fades up gently as it scrolls into view
const plates = [...list.querySelectorAll(".plate, .chapter")];
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  plates.forEach((f) => f.classList.add("is-in"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.08 });
  plates.forEach((f) => io.observe(f));
}
