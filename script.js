const refreshIfUpdated = async () => {
  if (!location.protocol.startsWith("http")) return;
  try {
    const page = location.pathname;
    const head = await fetch(page, { method: "HEAD", cache: "no-store" });
    const latest = head.ok && head.headers.get("last-modified");
    const seen = localStorage.getItem("deploy" + page);
    if (!latest || latest === seen) return;

    const outdated = Date.parse(latest) - Date.parse(document.lastModified) > 1000;
    if (seen || outdated) {
      const files = [...document.querySelectorAll('link[rel="stylesheet"], script[src]')].map((el) => el.href || el.src);
      await Promise.all([page, ...files].map((url) => fetch(url, { cache: "reload" })));
      localStorage.setItem("deploy" + page, latest);
      location.reload();
      return;
    }
    localStorage.setItem("deploy" + page, latest);
  } catch {
  }
};
refreshIfUpdated();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshIfUpdated();
});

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
    s.style.setProperty("--x", way * (.8 + Math.random() * 1.4) + "%");
    s.style.setProperty("--r", (Math.random() * 3 - 1.5) + "deg");
  });
  side = -side;
});

const wall = document.querySelector(".wall");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  wall.classList.add("wait");
  new IntersectionObserver((entries, watcher) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    watcher.disconnect();
    wall.style.setProperty("--wait", Math.max(0, 900 - performance.now()) + "ms");
    wall.classList.replace("wait", "stick");
  }, { threshold: .4 }).observe(wall);
}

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
