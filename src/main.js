import { Preferences } from '@capacitor/preferences';
import { App } from '@capacitor/app';
import { regions, chapters, collectibles } from './data.js';

const app = document.getElementById('app');
const KEY = 'leonida-guide-state-v1';
const state = { found: [], missionsDone: [], spoilers: false, region: 'all', mapRegion: 'vice-city' };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const allMissions = chapters.flatMap((c) => c.missions);
const regionName = (id) => regions.find((r) => r.id === id)?.name ?? id;

async function load() {
  try {
    const { value } = await Preferences.get({ key: KEY });
    if (value) Object.assign(state, JSON.parse(value));
  } catch { /* first run */ }
}
function save() {
  const { found, missionsDone, spoilers } = state;
  Preferences.set({ key: KEY, value: JSON.stringify({ found, missionsDone, spoilers }) }).catch(() => {});
}

const ICON = {
  back: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  map: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/></svg>',
  flag: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 21V4h11l-1 4h6v9H10l1-4H4"/></svg>',
  star: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  pad: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 11v3M6.5 12.5h3"/></svg>',
  cash: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>',
  cup: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4"/></svg>',
  tick: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>'
};
const back = '<a class="icon-btn" href="#/home" aria-label="Back">' + ICON.back + '</a>';

function home() {
  const done = state.missionsDone.length;
  const pct = allMissions.length ? Math.round((done / allMissions.length) * 100) : 0;
  const next = allMissions.find((m) => !state.missionsDone.includes(m.id));
  return `
  <header class="brand"><span class="display">LEONIDA GUIDE</span><small>Unofficial GTA VI companion</small></header>
  <section class="hero">
    <span class="eyebrow">${next ? 'Continue playing' : 'All tracked missions done'}</span>
    <span class="display">${next ? esc(next.name) : 'Nice work'}</span>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <b style="font-size:13px">Your story progress · ${pct}%</b>
    <a class="btn-dark" href="#/missions">Open missions</a>
  </section>
  <section class="grid3">
    <a class="tile" href="#/map">${ICON.map}Map</a>
    <a class="tile" href="#/missions">${ICON.flag}Missions</a>
    <a class="tile" href="#/tracker">${ICON.star}Collectibles</a>
    <div class="tile soon">${ICON.pad}Cheats<span class="soon-label">Coming soon</span></div>
    <div class="tile soon">${ICON.cash}Money<span class="soon-label">Coming soon</span></div>
    <div class="tile soon">${ICON.cup}Trophies<span class="soon-label">Coming soon</span></div>
  </section>
  <section style="display:flex;flex-direction:column;gap:10px">
    <div class="row-head"><h2>EXPLORE LEONIDA</h2><a href="#/map" style="font-size:13px;font-weight:600">All regions</a></div>
    <div class="scroller">${regions.map((r) => `<a class="region-card" href="#/map/${r.id}"><b>${esc(r.name)}</b><span class="muted">${esc(r.tagline)}</span></a>`).join('')}</div>
  </section>
  <p class="disclaimer">Fan-made and unofficial. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</p>`;
}

function map() {
  const sel = regions.find((r) => r.id === state.mapRegion) ?? regions[0];
  const inRegion = collectibles.filter((c) => c.region === sel.id);
  const found = inRegion.filter((c) => state.found.includes(c.id)).length;
  return `
  <div class="page-head">${back}<h1>MAP</h1></div>
  <div class="map">
    <svg class="land" viewBox="0 0 300 400" aria-hidden="true" preserveAspectRatio="none">
      <path d="M20 60 L230 55 L245 90 L222 140 L232 210 L255 270 L262 340 L230 375 L192 368 L162 325 L130 275 L92 238 L60 185 L35 130 Z" fill="#2D1C4A" stroke="#7B3DF0" stroke-width="2"/>
      <path d="M70 185 L130 205 L162 275 L130 275 L92 238 Z" fill="#1F3B2E"/>
      <path d="M192 368 Q160 385 120 392" fill="none" stroke="#3EE6E0" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>
    </svg>
    ${regions.map((r) => `<button class="pin" data-region="${r.id}" aria-pressed="${r.id === sel.id}" style="left:${r.x}%;top:${r.y}%"><i></i><span>${esc(r.name)}</span></button>`).join('')}
  </div>
  <section class="sheet">
    <span class="display">${esc(sel.name.toUpperCase())}</span>
    <span class="muted">${esc(sel.tagline)}</span>
    <span class="muted">Collectibles found here: <b style="color:var(--text)">${found} of ${inRegion.length}</b></span>
    <a class="btn-dark" style="background:var(--pink)" href="#/tracker/${sel.id}">See checklist</a>
  </section>
  <p class="disclaimer">Illustrative map — not to scale.</p>`;
}

function tracker() {
  const list = collectibles.filter((c) => state.region === 'all' || c.region === state.region);
  const done = collectibles.filter((c) => state.found.includes(c.id)).length;
  const pct = collectibles.length ? Math.round((done / collectibles.length) * 100) : 0;
  const chips = [{ id: 'all', name: 'All' }, ...regions];
  return `
  <div class="page-head">${back}<h1>COLLECTIBLES</h1></div>
  <section class="card">
    <div class="ring" style="background:conic-gradient(var(--pink) ${pct * 3.6}deg, var(--line) 0)"><b>${pct}%</b></div>
    <div style="display:flex;flex-direction:column;gap:4px"><b>${done} of ${collectibles.length} found</b><span class="muted">Tick items as you find them. Progress is saved on this phone.</span></div>
  </section>
  <div class="chips">${chips.map((c) => `<button class="chip" data-chip="${c.id}" aria-pressed="${state.region === c.id}">${esc(c.name)}</button>`).join('')}</div>
  <div class="list">${list.length ? list.map((c) => `
    <button class="check" data-item="${c.id}" aria-pressed="${state.found.includes(c.id)}">
      <span class="box">${state.found.includes(c.id) ? ICON.tick : ''}</span>
      <span class="txt"><b>${esc(c.name)}</b><span>${esc(regionName(c.region))} · ${esc(c.type)}</span><span>${esc(c.hint)}</span></span>
    </button>`).join('') : '<p class="muted">Nothing listed for this region yet.</p>'}</div>`;
}

function missions() {
  const nextId = allMissions.find((m) => !state.missionsDone.includes(m.id))?.id;
  let n = 0;
  return `
  <div class="page-head">${back}<h1>MISSIONS</h1></div>
  <button class="toggle" data-spoilers aria-pressed="${state.spoilers}">
    <span style="display:flex;flex-direction:column;gap:2px"><b>Show spoilers</b><span class="muted">${state.spoilers ? 'Story details visible for every mission' : 'Only missions you have finished are shown'}</span></span>
    <span class="track"><i></i></span>
  </button>
  <span class="muted">Tap a mission to mark it complete.</span>
  ${chapters.map((ch) => `
    <span class="eyebrow">${esc(ch.name)}</span>
    <div class="list">${ch.missions.map((m) => {
      n += 1;
      const done = state.missionsDone.includes(m.id);
      const now = m.id === nextId;
      const cls = done ? 'done' : now ? 'now' : '';
      const status = done ? 'COMPLETE' : now ? 'UP NEXT' : 'NOT STARTED';
      const summary = done || state.spoilers ? esc(m.summary) : 'Spoiler hidden — turn on spoilers to read';
      return `<button class="mission ${cls}" data-mission="${m.id}" aria-pressed="${done}"><span class="num">${n}</span><span class="body"><span class="top"><b>${esc(m.name)}</b><span class="status">${status}</span></span><span class="muted" style="font-size:12px">${summary}</span></span></button>`;
    }).join('')}</div>`).join('')}`;
}

const routes = { home, map, tracker, missions };

function render() {
  const [, page = 'home', arg] = location.hash.split('/');
  if (page === 'map' && arg) state.mapRegion = arg;
  if (page === 'tracker' && arg) state.region = arg;
  const view = routes[page] ?? home;
  app.innerHTML = view();
  document.querySelectorAll('.tabs a').forEach((a) => {
    if (a.dataset.tab === (routes[page] ? page : 'home')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

const toggleIn = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.region) { state.mapRegion = t.dataset.region; }
  else if (t.dataset.chip) { state.region = t.dataset.chip; }
  else if (t.dataset.item) { state.found = toggleIn(state.found, t.dataset.item); save(); }
  else if (t.dataset.mission) { state.missionsDone = toggleIn(state.missionsDone, t.dataset.mission); save(); }
  else if ('spoilers' in t.dataset) { state.spoilers = !state.spoilers; save(); }
  else return;
  const y = app.scrollTop;
  render();
  app.scrollTop = y;
});

window.addEventListener('hashchange', () => { render(); app.scrollTop = 0; });

// Android back button: go back inside the app, exit from Home.
App.addListener('backButton', () => {
  const page = location.hash.split('/')[1] || 'home';
  if (page === 'home') App.exitApp();
  else location.hash = '#/home';
}).catch(() => {});

load().then(render);
