// Router + boot for NusantaraStat. Hash routes only; no network calls.
import { ROUTES } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.mainnav a')];

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return ROUTES[path] ? path : '/';
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  app.innerHTML = route.view();
  if (route.bind) route.bind(app);
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === path));
  document.title = `${route.title} — NusantaraStat`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
