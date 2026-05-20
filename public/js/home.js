/**
 * home.js — Lógica da página inicial (Home).
 * Espelho do home.dart do Flutter.
 */

document.addEventListener('DOMContentLoaded', () => {
  atualizarBadgeCarrinho();
  initCarrossel();
});

// ─── Carrossel de banners ──────────────────────────────────────
function initCarrossel() {
  const track  = document.querySelector('.banner-track');
  const slides = document.querySelectorAll('.banner-slide');
  const dots   = document.querySelectorAll('.dot');
  if (!track || slides.length === 0) return;

  let current = 0;
  let timer;

  function goTo(n) {
    current = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function autoPlay() {
    timer = setInterval(() => goTo(current + 1), 3500);
  }

  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); goTo(i); autoPlay(); }));

  // Swipe touch
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { clearInterval(timer); goTo(current + (diff > 0 ? 1 : -1)); autoPlay(); }
  });

  goTo(0);
  autoPlay();
}
