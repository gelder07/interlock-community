document.getElementById('year').textContent = new Date().getFullYear();

const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); })
);

// Enlace activo según la sección visible
const links = [...nav.querySelectorAll('.nav-links a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach(s => spy.observe(s));

// Aparición escalonada
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
    e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 6) * 70}ms`;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Efecto de máquina de escribir en el titular
const word = document.querySelector('.type-word');
const words = ['conecta', 'crece', 'vende', 'funciona'];
if (word && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let w = 0, i = words[0].length, deleting = true;
  const tick = () => {
    i += deleting ? -1 : 1;
    word.textContent = words[w].slice(0, i);
    let delay = deleting ? 55 : 95;
    if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    else if (!deleting && i === words[w].length) { deleting = true; delay = 1800; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}
