const root = document.documentElement;
const nav = document.querySelector('#navigation');
const menu = document.querySelector('#menu');

document.querySelector('#theme').addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savedTheme = theme;
  root.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch {}
});

preference.addEventListener('change', event => {
  if (savedTheme !== 'dark' && savedTheme !== 'light') {
    root.dataset.theme = event.matches ? 'dark' : 'light';
  }
});

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  if (open) nav.querySelector('a').focus();
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

const language = document.querySelector('#language');
if (document.querySelector('#about')) {
  const sections = Array.from(nav.querySelectorAll('a'))
    .map(link => [link, document.querySelector(link.hash || '#about')])
    .filter(([link, section]) => section && (link.hash || link.pathname === location.pathname));
  const anchors = Array.from(document.querySelectorAll('.content section[id]'));
  function highlight() {
    const active = sections.filter(([, section]) => section.getBoundingClientRect().top <= 120).pop();
    const current = anchors.filter(section => section.getBoundingClientRect().top <= 120).pop();
    language.hash = current ? current.id : '';
    for (const [link] of sections) {
      if (active && link === active[0]) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  highlight();
  window.addEventListener('scroll', highlight, { passive: true });
}
document.querySelector('#print-cv')?.addEventListener('click', () => window.print());

language.addEventListener('click', () => {
  try { localStorage.setItem('profile-language', language.lang); } catch {}
});
