(() => {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  const color = (name) => style.getPropertyValue("--" + name).trim();
  const uri = (svg) => "data:image/svg+xml," + encodeURIComponent(svg);
  const images = {};
  const set = (name, svg) => root.style.setProperty("--" + name, `url("${uri(svg)}")`);

  const SEVEN = "M0,12 H78 L30,136";
  const M = "M12,132 V38 a26,26 0 0 1 52,0 V132 M64,38 a26,26 0 0 1 52,0 V132";
  const N = "M12,132 V38 a26,26 0 0 1 52,0 V132";
  const NINE = "M76,44 a32,32 0 1 0 -64,0 a32,32 0 1 0 64,0 V88 a32,32 0 0 1 -32,32 H16";

  const rings = (shape, x, y, widest, bg, line) => {
    let paths = "";
    for (let w = widest, i = 0; w > 0; w -= 24, i++) {
      paths += `<path d="${shape}" stroke="${i % 2 ? line : bg}" stroke-width="${w}"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(3.5)" fill="none" stroke-linejoin="round" stroke-linecap="round">${paths}</g>`;
  };
  const svg = (w, h, body, extra = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>${body}</svg>`;

  const heroBg = color("hero-bg");
  set("hero-image", svg(1600, 1000,
    `<rect width="1600" height="1000" fill="${heroBg}"/>` + rings(NINE, 960, 270, 672, heroBg, color("hero-line")),
    'preserveAspectRatio="xMidYMid slice"'));

  const logo = (ink, dot) => svg(419, 132,
    `<clipPath id="c"><rect width="419" height="132"/></clipPath><g clip-path="url(#c)" fill="none" stroke="${ink}" stroke-width="24">` +
    `<path d="${SEVEN}"/><path transform="translate(99)" d="${M}"/><path transform="translate(241)" d="${N}"/><path transform="translate(331)" d="${NINE}"/></g>` +
    `<circle cx="375" cy="44" r="10" fill="${dot}"/>`);
  set("logo", logo(color("logo-ink"), color("logo-dot")));
  images["foot-logo"] = uri(logo(color("foot-text"), color("foot-dot")));

  [[SEVEN, 433.75], [M, 376], [N, 467], [NINE, 446]].forEach(([shape, x], i) => {
    const bg = color(`art-${i + 1}-bg`);
    images[`art-${i + 1}`] = uri(svg(1200, 1200,
      `<rect width="1200" height="1200" fill="${bg}"/>` + rings(shape, x, 369, 336, bg, color(`art-${i + 1}-line`))));
  });

  document.querySelector('meta[name="theme-color"]').content = heroBg;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-paint]").forEach((img) => { img.src = images[img.dataset.paint]; });
  });
})();
