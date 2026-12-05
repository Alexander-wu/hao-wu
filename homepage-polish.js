/* Lightweight navigation feedback; content remains visible without JavaScript. */
(() => {
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.reading-progress span');
  const topLink = document.querySelector('.back-to-top');
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = links.map(link => ({ link, section: document.querySelector(link.getAttribute('href')) })).filter(item => item.section);
  let pending = false;
  let current;

  function update() {
    pending = false;
    const y = window.scrollY;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, y / range)) : 0})`;
    header.classList.toggle('is-scrolled', y > 16);
    topLink.hidden = y < 600;
    // Use the collapsed header height even when the mobile menu is expanded.
    const cutoff = window.innerWidth <= 720 ? 104 : 120;
    let active = sections[0];
    sections.forEach(item => { if (item.section.getBoundingClientRect().top <= cutoff) active = item; });
    if (range > 0 && y >= range - 4) active = sections[sections.length - 1];
    if (active !== current) {
      sections.forEach(item => item.link.removeAttribute('aria-current'));
      active?.link.setAttribute('aria-current', 'location');
      current = active;
    }
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  // Searching publications and expanding authors change the scroll range.
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('main'));
  topLink.addEventListener('click', () => {
    const heading = document.querySelector('.intro h1');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  });
  schedule();
})();
