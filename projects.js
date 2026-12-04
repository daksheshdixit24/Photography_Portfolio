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
        // photographs scattered at random around the chapter's picture, each a different size;
        // the page places them itself so they never overlap (see layoutScatter in project.js)
        scatter: [
          { src: "images/nog-01.jpg", ratio: 4 / 3 }, // vegetable seller
          { src: "images/nog-02.jpg", ratio: 3 / 4 }, // shrine doorway
          { src: "images/nog-03.jpg", ratio: 3 / 4 }, // the lane
          { src: "images/nog-04.jpg", ratio: 4 / 3 }, // traffic
          { src: "images/nog-05.jpg", ratio: 4 / 3 }, // the boy
          { src: "images/nog-06.jpg", ratio: 3 / 4 }, // the pot shop
          { src: "images/nog-07.jpg", ratio: 3 / 4 }, // man at the stairwell
          { src: "images/nog-08.jpg", ratio: 4 / 3 }, // feet on the mat
          { src: "images/nog-09.jpg", ratio: 3 / 4 }, // tree and streetlamp
          { src: "images/nog-10.jpg", ratio: 3 / 4 }, // the minarets
          { src: "images/nog-11.jpg", ratio: 4 / 3 }, // goats
          { src: "images/nog-12.jpg", ratio: 4 / 3 }, // the river through the fence
        ] },
      // "Per Load" (chapter 2) taken off for now; its picture is kept in images/city-of-chaos-ch2-thumb.jpg
    ] },
  { slug: "project-two", title: "The Fifth Vital", place: "Place", year: 2025, count: 18, ratio: 2000 / 1500, wall: "#ffffff", texture: 0, tones: ["#c9cfd4", "#6f7a82"],
    src: "images/per-load-cover.jpg?v=1", // black-and-white cover, from Jamalpur/Per Load/Jpeg/Thumbnail_Perload.jpg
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
