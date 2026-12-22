// Header, labs bar, search and the invert effect. The content comes from site-data.js.
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const home = here === 'index.html' ? '' : 'index.html';
  const list = items => `<ul>${items.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="skip" href="#main">Skip to content</a>
  <div class="site-top">
    <a class="name" href="index.html">Jacob Engel</a>
    <form class="search" role="search">
      <input id="search" type="text" placeholder="Search projects, labs and notes" aria-label="Search projects, labs and notes" role="combobox" aria-expanded="false" aria-controls="results" aria-autocomplete="list" autocomplete="off">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      <div id="results" role="listbox" aria-label="Search results" hidden></div>
    </form>
    <nav aria-label="Main"><a href="${home}#projects">Projects</a><a href="${home}#experience">Experience</a><a href="https://github.com/jacobe-us">GitHub</a></nav>
    <button class="labs-button" aria-expanded="false" aria-controls="labs-bar">Labs</button>
  </div>
  <nav class="labs-bar" id="labs-bar" aria-label="Labs"><ul>${Object.entries(LABS).map(([k, [title, text, tries, notes]]) => `
    <li data-lab="${k}"><a class="tab" href="${k}.html"${here === k + '.html' ? ' aria-current="page"' : ''}>${title}</a>
      <div class="mega"><div class="mega-in">
        <a class="mega-pic" href="${k}.html" tabindex="-1" aria-hidden="true"><img src="img/${k}.webp" alt="" loading="lazy"></a>
        <div><p class="mega-title">${title}</p><p>${text}</p><a class="mega-go" href="${k}.html">Open the lab</a></div>
        <div><p class="mega-head">Try it</p>${list(tries)}</div>
        <div><p class="mega-head">Read the notes</p>${list(notes)}</div>
      </div></div></li>`).join('')}</ul></nav>
  <div class="scrim" aria-hidden="true"></div>`);
  document.addEventListener('DOMContentLoaded', () => { document.querySelector('main').id = 'main'; });

  // Labs bar: opens on hover or keyboard focus, closes on Escape
  const bar = document.getElementById('labs-bar'), tabs = [...bar.querySelectorAll('li[data-lab]')];
  const wide = matchMedia('(min-width: 1001px)');
  let timer, open = null;
  function show(li) {
    clearTimeout(timer);
    if (li === open) return;
    open = li;
    tabs.forEach(t => t.classList.toggle('open', t === li));
    document.body.classList.toggle('menu-open', !!li);
    window.Rack?.pick(li ? li.dataset.lab : null);
  }
  const later = (li, ms) => { clearTimeout(timer); timer = setTimeout(() => show(li), ms); };
  tabs.forEach(li => {
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) later(li, open ? 60 : 160); });
    li.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') later(null, 180); });
    li.addEventListener('focusin', e => { if (wide.matches && e.target.matches(':focus-visible')) show(li); });
  });
  bar.addEventListener('focusout', e => { if (!bar.contains(e.relatedTarget)) later(null, 50); });
  bar.addEventListener('click', e => { if (e.target.closest('a')) { show(null); toggle(false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { show(null); toggle(false); } });
  const button = document.querySelector('.labs-button');
  function toggle(yes) { bar.classList.toggle('shown', yes); button.setAttribute('aria-expanded', yes); }
  button.onclick = () => toggle(!bar.classList.contains('shown'));

  // Search
  const input = document.getElementById('search'), box = document.getElementById('results');
  const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  let hits = [], at = -1;
  function find() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    hits = !words.length ? [] : SEARCH.map(r => {
      const t = r[0].toLowerCase(), all = (r[0] + ' ' + r[1] + ' ' + r[3]).toLowerCase();
      if (!words.every(w => all.includes(w))) return null;
      return [words.reduce((n, w) => n + (t.startsWith(w) ? 6 : t.includes(w) ? 4 : 1), 0) + (r[3] === 'Project' ? 1.5 : r[3] === 'Lab' ? 1 : 0), r];
    }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 7).map(h => h[1]);
    at = hits.length ? 0 : -1;
    draw(words);
  }
  function draw(words = input.value.trim() ? [1] : []) {
    box.hidden = !words.length;
    input.setAttribute('aria-expanded', !box.hidden);
    box.innerHTML = hits.length ? hits.map((r, i) => `<a role="option" id="hit${i}" tabindex="-1" aria-selected="${i === at}" href="${r[2]}"><b>${safe(r[0])}</b><span>${safe(r[3])}</span></a>`).join('') : '<p>Nothing found. Try a product, such as Group Policy or VLAN.</p>';
    at < 0 ? input.removeAttribute('aria-activedescendant') : input.setAttribute('aria-activedescendant', 'hit' + at);
  }
  input.addEventListener('input', find);
  input.addEventListener('focus', () => { show(null); if (input.value) find(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (hits.length) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; draw(); } }
    if (e.key === 'Escape') { input.value = ''; find(); }
  });
  input.form.addEventListener('submit', e => { e.preventDefault(); if (hits[at]) { box.hidden = true; location.href = hits[at][2]; } });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) box.hidden = true; });
  box.addEventListener('click', () => { box.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input, select, textarea')) { e.preventDefault(); input.focus(); } });

  // Invert effect: a circle that follows the mouse and flips the colors under it.
  // It shrinks over controls so their real colors stay readable.
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const lens = document.createElement('div');
  lens.className = 'lens'; lens.setAttribute('aria-hidden', 'true');
  document.body.append(lens);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = true, x = 0, y = 0, tx = 0, ty = 0, size = 0, want = 0, going = false;
  try { on = localStorage.getItem('invert') !== 'off'; } catch {}
  function step() {
    const k = calm ? 1 : .22;
    x += (tx - x) * k; y += (ty - y) * k; size += (want - size) * (calm ? 1 : .16);
    lens.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${size / 320})`;
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(want - size) > .3) requestAnimationFrame(step); else going = false;
  }
  const go = () => { if (!going) { going = true; requestAnimationFrame(step); } };
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (!size && !want) { x = e.clientX; y = e.clientY; }
    tx = e.clientX; ty = e.clientY;
    const t = e.target.closest?.('.win, .switch, .panel, .run, .labs-bar, .search') ? 22 : e.target.closest?.('h1, h2, .big, #rack') ? 320 : 200;
    want = on ? t : 0;
    go();
  });
  document.documentElement.addEventListener('pointerleave', () => { want = 0; go(); });
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.className = 'lens-button';
    const name = () => { b.textContent = `Color invert: ${on ? 'on' : 'off'}`; b.setAttribute('aria-pressed', on); };
    b.onclick = () => { on = !on; want = on ? 200 : 0; try { localStorage.setItem('invert', on ? 'on' : 'off'); } catch {} name(); go(); };
    name();
    document.querySelector('footer').append(b);
  });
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
