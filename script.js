// Mobile menu toggle
const toggle = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Navbar darkens on scroll + highlight current section
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('#nav-links a');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  let current = '';
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });

// Contact form validation (demo only — nothing is sent anywhere)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  status.classList.remove('ok');
  if (!name || !message) { status.textContent = 'Please fill in your name and a message.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = 'Please enter a valid email address.'; return; }
  status.textContent = 'Thanks, ' + name + '! (Demo form — no message was sent.)';
  status.classList.add('ok');
  form.reset();
});
