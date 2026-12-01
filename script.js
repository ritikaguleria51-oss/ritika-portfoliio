document.documentElement.classList.add('motion');

const loader = document.getElementById('loader');
const loaderNum = document.querySelector('.loader-num');
const loaderBar = document.querySelector('.loader-bar i');
let progress = 0;
const loaderTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 9) + 5;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loaderTimer);
    setTimeout(() => loader.classList.add('done'), 180);
  }
  loaderNum.textContent = String(progress).padStart(2, '0');
  loaderBar.style.width = progress + '%';
}, 45);

const nav = document.getElementById('nav');
const cursor = document.getElementById('cursor');
const cursorRing = document.querySelector('.cursor-ring');
const cursorDot = document.querySelector('.cursor-dot');

window.addEventListener('scroll', () => {
  nav.classList.toggle('float', window.scrollY > 30);
});

document.addEventListener('mousemove', (event) => {
  document.documentElement.style.setProperty('--mx', event.clientX + 'px');
  document.documentElement.style.setProperty('--my', event.clientY + 'px');
  if (cursorRing && cursorDot) {
    cursorRing.style.transform = `translate(${event.clientX - 19}px, ${event.clientY - 19}px)`;
    cursorDot.style.transform = `translate(${event.clientX - 2.5}px, ${event.clientY - 2.5}px)`;
  }
});

document.querySelectorAll('a, button, input, textarea').forEach((item) => {
  item.addEventListener('mouseenter', () => document.body.classList.add('cursor-hot'));
  item.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hot'));
});

const themeBtn = document.getElementById('themeBtn');
const savedTheme = localStorage.getItem('rg-theme');
if (savedTheme === 'light') document.documentElement.classList.add('light');
themeBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  localStorage.setItem('rg-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
});

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => navLinks.classList.remove('open')));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.anim').forEach((item) => revealObserver.observe(item));

const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-link')];
const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navItems.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === '#' + visible.target.id));
}, { rootMargin: '-35% 0px -55%', threshold: [0, .2, .5] });
sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll('.project-visual, .service-card, .mini').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    if (window.innerWidth < 900) return;
    const rect = card.getBoundingCardRect?.() || card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('.submit');
  button.innerHTML = '<span>Message ready</span> ✓';
  setTimeout(() => button.innerHTML = '<span>Send message</span> ↗', 2500);
});
