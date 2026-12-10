// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Recent news strip: duplicate the cards once so the scroll loops seamlessly,
// and set the speed from the number of cards (about 7 seconds per card).
const track = document.querySelector('.marquee-track');
if (track && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cards = Array.from(track.children);
  cards.forEach((card) => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.tabIndex = -1;
    track.appendChild(copy);
  });
  track.style.setProperty('--marquee-duration', `${cards.length * 7}s`);
}
