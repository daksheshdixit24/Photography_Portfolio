// ------------------------------------------------------------
// Projects on the wall. One entry = one framed work = one project.
// To use a real photo, add  src: "images/your-photo.jpg"
// and set ratio to the photo's width ÷ height (e.g. 3/2, 4/5).
// "description" is the short text shown on the project's own page (1–3 sentences).
// "wall" is the background colour while that project is on screen;
// "texture: 0" turns off the wall texture and grain for that project (1 = full).
// "slug" is the project's web address: project.html?p=city-of-chaos
// "photos" is the full set shown on the project's own page, in order:
//   photos: [{ src: "images/city-of-chaos-02.jpg", ratio: 3 / 2 }, ...]
//   (leave it out and the project page shows the cover plus grey stand-ins)
// "chapters" splits the project page into named parts, each with its own photos:
//   chapters: [{ title: "Part one", thumb: { src: "images/…jpg", ratio: 4 / 3 }, photos: [...] }, ...]
//   ("thumb" is the chapter's picture in the map at the top of the project page)
// This file is shared by the home page (script.js) and project pages (project.js).
// ------------------------------------------------------------
const projects = [
  { slug: "city-of-chaos", title: "City of Chaos", place: "Jamalpur", year: 2026, count: 12, ratio: 2000 / 1501, wall: "#f0eee9", texture: 0, // Pantone 11-4201 Cloud Dancer
    src: "images/city-of-chaos-cover.jpg?v=4", tones: ["#d8d2c8", "#9c958a"],
    description: "A short description of the project goes here — what it is about and where it was made.",
    chapters: [
      { title: "The Neighborhood of Gods", thumb: { src: "images/city-of-chaos-ch1-thumb.jpg", ratio: 1400 / 1051 }, photos: [] },
      { title: "Per Load",                 thumb: { src: "images/city-of-chaos-ch2-thumb.jpg", ratio: 1400 / 1050 }, photos: [] },
    ] },
  { slug: "project-two", title: "Project Two",   place: "Place", year: 2025, count: 18, ratio: 3 / 2, wall: "#e9edf0", tones: ["#c9cfd4", "#6f7a82"],
    description: "Two or three lines about the idea behind this series and what drew you to it." },
  { slug: "project-three", title: "Project Three", place: "Place", year: 2025, count: 9,  ratio: 1,     wall: "#f3e7df", tones: ["#e1d9d0", "#b08f78"],
    description: "A few words on the place, the people, or the light that shaped this work." },
  { slug: "project-four", title: "Project Four",  place: "Place", year: 2024, count: 24, ratio: 2 / 3, wall: "#e8ece2", tones: ["#cfd3c8", "#7d8670"],
    description: "Describe the project in a sentence or two. Keep it short; the photographs do the rest." },
  { slug: "project-five", title: "Project Five",  place: "Place", year: 2024, count: 15, ratio: 16 / 10, wall: "#ecebe8", tones: ["#d4d4d4", "#5e5e5e"],
    description: "Where, when and why — a brief note to set the scene for the viewer." },
  { slug: "project-six", title: "Project Six",   place: "Place", year: 2023, count: 11, ratio: 4 / 5, wall: "#f1e6e4", tones: ["#dcd3cf", "#8e7069"],
    description: "A short description of the project goes here." },
];
