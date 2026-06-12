// Navbar: add .scrolled class once user scrolls past hero
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Animate skill bars when CV section scrolls into view
const skillFills = document.querySelectorAll('.skill-fill');
const cvSection  = document.getElementById('cv');

const animateSkills = () => {
  const rect = cvSection?.getBoundingClientRect();
  if (rect && rect.top < window.innerHeight * 0.85) {
    // widths are already set inline via style="width:XX%" — triggering a reflow
    // makes the CSS transition play from 0 to the target width
    skillFills.forEach(el => {
      const target = el.style.width;
      el.style.width = '0%';
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.width = target; }));
    });
    window.removeEventListener('scroll', animateSkills);
  }
};
window.addEventListener('scroll', animateSkills, { passive: true });
animateSkills();

// Image switchers
document.querySelectorAll('.viz-img-wrap').forEach(wrap => {
  const slides = wrap.querySelectorAll('.viz-slide');
  const dots   = wrap.querySelectorAll('.dot');
  if (slides.length < 2) return;

  let current = 0;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  wrap.querySelector('.prev')?.addEventListener('click', () => goTo(current - 1));
  wrap.querySelector('.next')?.addEventListener('click', () => goTo(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
});

// Fade-in cards and blocks on scroll
const fadeEls = document.querySelectorAll('.viz-card, .cv-block, .contact-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity  = '1';
      e.target.style.transform = 'translateY(0)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .5s ease ${i * 60}ms, transform .5s ease ${i * 60}ms`;
  observer.observe(el);
});
