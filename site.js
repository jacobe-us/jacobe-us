// Navigation: add a page here and it shows up in the menu everywhere.
const LABS = [
  ['networking.html', 'Networking'],
  ['active-directory.html', 'Active Directory'],
  ['google-admin.html', 'Google Admin'],
  ['incident-response.html', 'Incident response'],
  ['mdm.html', 'Device management'],
  ['servers.html', 'Servers and cloud'],
  ['web-filtering.html', 'Web filtering']
];

(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const cur = f => f === here ? ' aria-current="page"' : '';
  const nav = document.createElement('nav');
  nav.className = 'nav';
  nav.setAttribute('aria-label', 'Main');
  nav.innerHTML = `<a href="index.html"${cur('index.html')}>Jacob Engel</a>
    <div class="drop"><button aria-expanded="false" aria-controls="menu">Labs</button>
    <div class="menu" id="menu" hidden>${LABS.map(([f, t]) => `<a href="${f}"${cur(f)}>${t}</a>`).join('')}</div></div>
    <a href="https://github.com/jacobe-us">GitHub</a>`;
  document.body.prepend(nav);
  nav.insertAdjacentHTML('afterbegin', '<a class="skip" href="#main">Skip to content</a>');
  document.addEventListener('DOMContentLoaded', () => { document.querySelector('main').id = 'main'; });
  const button = nav.querySelector('button'), menu = nav.querySelector('.menu');
  const open = yes => { menu.hidden = !yes; button.setAttribute('aria-expanded', yes); };
  button.onclick = () => open(menu.hidden);
  document.addEventListener('click', e => { if (!e.target.closest('.drop')) open(false); });
  nav.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); button.focus(); } });
  nav.querySelector('.drop').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('.drop')) open(false); });
})();

// Small helpers for the labs.
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const options = (list, value) => list.map(o => {
  const [v, t] = Array.isArray(o) ? o : [o, o];
  return `<option value="${v}"${String(v) === String(value) ? ' selected' : ''}>${t}</option>`;
}).join('');

// lab('id', render, actions): any control with data-a="name:value" runs actions.name(value, element).
// An action can return a sentence to be read out by screen readers.
function lab(id, render, actions) {
  const root = document.getElementById(id);
  const live = document.createElement('p');
  live.className = 'sr';
  live.setAttribute('role', 'status');
  root.after(live);
  const paint = () => {
    const active = root.contains(document.activeElement) && document.activeElement.dataset.a;
    const drafts = [...root.querySelectorAll('input[id], select[id]')].map(e => [e.id, e.value]);
    root.innerHTML = render();
    drafts.forEach(([id, v]) => {
      const e = document.getElementById(id);
      if (e && (e.tagName === 'INPUT' || [...e.options].some(o => o.value === v))) e.value = v;
    });
    if (active) {
      const same = [...root.querySelectorAll('[data-a]')].find(e => e.dataset.a === active);
      if (same && !same.disabled) same.focus({ preventScroll: true });
      else { root.tabIndex = -1; root.focus({ preventScroll: true }); }
    }
  };
  const run = el => {
    const [name, ...rest] = el.dataset.a.split(':');
    const said = actions[name](rest.join(':'), el);
    paint();
    if (typeof said === 'string') live.textContent = said;
  };
  root.addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (b && !b.disabled) run(b); });
  root.addEventListener('change', e => { if (e.target.matches('select[data-a], input[data-a]')) run(e.target); });
  paint();
  return paint;
}
