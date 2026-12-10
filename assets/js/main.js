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

// Recent news ticker: scrolls right-to-left on its own, pauses on hover or touch,
// and can also be scrolled by hand (trackpad, swipe or drag).
const marquee = document.querySelector('.marquee');
const track = document.querySelector('.marquee-track');
if (marquee && track) {
  Array.from(track.children).forEach((card) => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.tabIndex = -1;
    track.appendChild(copy);
  });

  const SPEED = 40; // pixels per second
  let paused = false;
  let resumeTimer;
  let pos = 0;
  let last = performance.now();

  const pause = () => { paused = true; clearTimeout(resumeTimer); };
  const resume = (delay = 0) => {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { pos = marquee.scrollLeft; paused = false; }, delay);
  };

  marquee.addEventListener('mouseenter', pause);
  marquee.addEventListener('mouseleave', () => resume());
  marquee.addEventListener('focusin', pause);
  marquee.addEventListener('focusout', () => resume());
  marquee.addEventListener('touchstart', pause, { passive: true });
  marquee.addEventListener('touchend', () => resume(2500));

  // Drag to scroll with the mouse
  let dragX = null;
  marquee.addEventListener('mousedown', (e) => { dragX = e.clientX; marquee.style.cursor = 'grabbing'; e.preventDefault(); });
  window.addEventListener('mouseup', () => { dragX = null; marquee.style.cursor = ''; });
  window.addEventListener('mousemove', (e) => {
    if (dragX === null) return;
    marquee.scrollLeft -= e.clientX - dragX;
    dragX = e.clientX;
  });

  const loopWidth = () => track.scrollWidth / 2;

  const step = (now) => {
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    const half = loopWidth();
    if (!paused) {
      pos += SPEED * dt;
      if (pos >= half) pos -= half;
      marquee.scrollLeft = pos;
    } else if (half > 0) {
      // Keep manual scrolling seamless too
      if (marquee.scrollLeft >= half) marquee.scrollLeft -= half;
      if (marquee.scrollLeft <= 0) marquee.scrollLeft += half;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
