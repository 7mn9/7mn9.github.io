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
let side = 1;
recut.addEventListener("touchstart", () => {}, { passive: true });
recut.addEventListener("click", () => {
  strips.forEach((s, i) => {
    const way = i % 2 ? -side : side;
    s.style.setProperty("--x", way * (1 + Math.random() * 3) + "%");
    s.style.setProperty("--r", (Math.random() * 3 - 1.5) + "deg");
  });
  side = -side;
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
