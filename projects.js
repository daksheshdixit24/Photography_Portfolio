// ------------------------------------------------------------
// Projects on the wall. One entry = one framed work = one project.
// To use a real photo, add  src: "images/your-photo.jpg"
// and set ratio to the photo's width ÷ height (e.g. 3/2, 4/5).
// "description" is the short text shown on the project's own page (1–3 sentences).
// "wall" is the background colour while that project is on screen;
// "texture: 0" turns off the wall texture and grain for that project (1 = full).
// "slug" is the project's web address: project.html?p=shor-sharaba
// "photos" is the full set shown on the project's own page, in order:
//   photos: [{ src: "images/city-of-chaos-02.jpg", ratio: 3 / 2 }, ...]
//   (leave it out and the project page shows the cover plus grey stand-ins)
// "chapters" splits the project page into named parts, each with its own photos:
//   chapters: [{ title: "Part one", thumb: { src: "images/…jpg", ratio: 4 / 3 }, photos: [...] }, ...]
//   ("thumb" is the chapter's picture on its opening screen; "text" is two short paragraphs beside it)
// This file is shared by the home page (script.js) and project pages (project.js).
// ------------------------------------------------------------
const projects = [
  { slug: "shor-sharaba", title: "The Neighborhood of Gods", place: "Jamalpur", year: 2026, count: 12, ratio: 2000 / 1501, wall: "#f0eee9", texture: 0, // Pantone 11-4201 Cloud Dancer
    src: "images/neighborhood-of-gods-cover.jpg?v=1", tones: ["#d8d2c8", "#9c958a"],
    // the text on the project page; a blank line (\n\n) starts a new paragraph
    description: "The project explores the different facets of the same city. This only goes to show the diversity of Indian cities. So many different stories lie within the same geography.\n\nThe Project is divided into chapters and each chapter talks about something different, something not necessarily related to the other chapters,  but I think the Noise (Shor) is a common thread that ties these chapters together",
    chapters: [
      { title: "The Neighborhood of Gods", thumb: { src: "images/nog-centre.jpg", ratio: 1400 / 1051 }, photos: [],
        // two short paragraphs shown either side of the chapter's picture (fill in later)
        text: ["", ""],
        // photographs scattered around the chapter's picture: x / y = where each one's centre
        // sits (% of the screen), w = its width (% of the screen width); px / py / pw = the same on phones
        scatter: [
          { src: "images/nog-01.jpg", ratio: 4 / 3, x: 20, y: 31, w: 12, px: 25, py: 15, pw: 30 }, // vegetable seller
          { src: "images/nog-02.jpg", ratio: 3 / 4, x: 82, y: 32, w: 11, px: 30, py: 31, pw: 22 }, // shrine doorway
          { src: "images/nog-03.jpg", ratio: 3 / 4, x: 30, y: 74, w: 10, px: 22, py: 73, pw: 22 }, // the lane
          { src: "images/nog-04.jpg", ratio: 4 / 3, x: 74, y: 76, w: 15, px: 70, py: 72, pw: 32 }, // traffic
          { src: "images/nog-05.jpg", ratio: 4 / 3, x: 13, y: 55, w: 17, px: 34, py: 89, pw: 40 }, // the boy
          { src: "images/nog-06.jpg", ratio: 3 / 4, x: 58, y: 19, w: 9,  px: 73, py: 15, pw: 22 }, // the pot shop
          { src: "images/nog-07.jpg", ratio: 3 / 4, x: 90, y: 63, w: 10, px: 75, py: 32, pw: 22 }, // man at the stairwell
          { src: "images/nog-08.jpg", ratio: 4 / 3, x: 49, y: 86, w: 12, px: 80, py: 90, pw: 30 }, // feet on the mat
        ] },
      // "Per Load" (chapter 2) taken off for now; its picture is kept in images/city-of-chaos-ch2-thumb.jpg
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
