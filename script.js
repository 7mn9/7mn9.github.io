const LINKS = [
];

if (LINKS.length) {
  const list = document.querySelector(".links");
  for (const { name, url } of LINKS) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = name;
    const li = document.createElement("li");
    li.append(a);
    list.append(li);
  }
  document.querySelectorAll("[data-needs-links]").forEach((el) => { el.hidden = false; });
}

const strips = document.querySelectorAll(".strip");
const recut = document.querySelector(".recut");
recut.hidden = false;
const cut = document.querySelector(".cut");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const touch = matchMedia("(pointer: coarse)");
let side = 1;
recut.addEventListener("click", () => {
  strips.forEach((s, i) => {
    const way = i % 2 ? -side : side;
    s.style.setProperty("--x", way * (2 + Math.random() * 2) + "%");
    s.style.setProperty("--r", (Math.random() * 3 - 1.5) + "deg");
  });
  side = -side;

  if (calm.matches) return;
  recut.animate(
    ["-2deg", "4deg", "-6deg", "2deg", "-2deg"].map((r) => ({ transform: `rotate(${r})` })),
    { duration: 320 });
  if (touch.matches) {
    cut.animate(
      ["0 0", "9px -6px", "-8px 5px", "5px 4px", "-3px -2px", "0 0"].map((translate) => ({ translate })),
      { duration: 360 });
  }
});

const viewer = document.querySelector(".viewer");
const big = viewer.querySelector("img");
document.querySelectorAll(".poster").forEach((poster) => {
  poster.addEventListener("click", () => {
    const img = poster.querySelector("img");
    big.src = img.src;
    big.alt = img.alt;
    viewer.showModal();
  });
});
viewer.addEventListener("click", (e) => { if (e.target !== big) viewer.close(); });
