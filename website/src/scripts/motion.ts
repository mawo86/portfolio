// Dezente Bewegung für das Tonflächen-Raster:
// 1) Kacheln mit .reveal blenden beim ersten Sichtkontakt sanft ein (gestaffelt pro Raster).
// 2) Bilder mit [data-parallax] verschieben sich beim Scrollen leicht.
// 3) Die Pill-Leiste bekommt nach dem ersten Scrollen einen ruhigeren Zustand.
// Ohne JS bleibt alles sichtbar (das Ausblenden hängt an html.js). Bei prefers-reduced-motion
// gibt es weder Einblenden noch Parallax.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector<HTMLElement>('[data-site-header]');

const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
if (!reduce && 'IntersectionObserver' in window) {
  items.forEach((el) => {
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'))
      : [];
    el.style.setProperty('--d', `${Math.min(Math.max(siblings.indexOf(el), 0), 4) * 70}ms`);
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('is-in'));
}

const layers = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

let ticking = false;
function onScroll() {
  header?.classList.toggle('is-scrolled', window.scrollY > 16);
  const vh = window.innerHeight;
  layers.forEach((el) => {
    const box = el.parentElement?.getBoundingClientRect();
    if (!box || box.bottom < 0 || box.top > vh) return;
    // Das Bild steht oben und unten je 6 % über (site.css), weiter darf es nicht wandern.
    const limit = box.height * 0.055;
    const offset = Math.max(-limit, Math.min(limit, (box.top + box.height / 2 - vh / 2) * -0.06));
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
  ticking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
onScroll();
