// Exploration en carte : stations, navigation clavier/roue/glisser, mini-carte.
const STATIONS = [
  {id:'accueil', x:0, y:0, n:['Accueil','Home']},
  {id:'profil', x:0, y:-1, n:['Profil et formation','Profile and education']},
  {id:'competences', x:-1, y:0, n:['Compétences','Skills']},
  {id:'projets', x:1, y:0, n:['Projets','Projects']},
  {id:'contact', x:0, y:1, n:['Contact','Contact']}
];
const stageEl = $('#stage'), mapEl = $('#contenu'), mmEl = $('#minimap'), mapBtn = $('#mapbtn'), hereEl = $('#here'), dragEl = $('#drag');
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const stationEl = id => document.getElementById(id);
let cur = 'accueil', lock = false, wheelX = 0, wheelY = 0, wheelAt = 0, lockTimer = 0;

function stationOf(id) { return STATIONS.find(s => s.id === id) || STATIONS[0]; }

function updateExplorer() {
  const s = stationOf(cur);
  if (hereEl) hereEl.textContent = s.n[L];
  $$('#minimap [data-station]').forEach(b => b.setAttribute('aria-current', b.dataset.station === cur ? 'true' : 'false'));
  $$('#menu a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + cur ? 'true' : 'false'));
  const i = STATIONS.findIndex(x => x.id === cur);
  const bar = $('#progress');
  if (bar) bar.style.transform = 'scaleX(' + (i / (STATIONS.length - 1)) + ')';
  $$('[data-en-aria]').forEach(e => {
    if (e.dataset.frAria === undefined) e.dataset.frAria = e.getAttribute('aria-label') || '';
    e.setAttribute('aria-label', L ? e.dataset.enAria : e.dataset.frAria);
  });
}

function setStation(id, opt) {
  opt = opt || {};
  const s = stationOf(id), st = stationEl(s.id), prev = stationEl(cur);
  if (prev && prev !== st) { prev.classList.remove('on'); prev.inert = true; prev.setAttribute('aria-hidden', 'true'); }
  if (prev === st && opt.push) st.scrollTop = 0;
  const changed = cur !== s.id;
  cur = s.id;
  st.classList.add('on'); st.inert = false; st.removeAttribute('aria-hidden');
  if (changed) st.scrollTop = 0;
  stageEl.style.setProperty('--ox', s.x);
  stageEl.style.setProperty('--oy', s.y);
  stageEl.style.removeProperty('--tx');
  stageEl.style.removeProperty('--ty');
  mapEl.style.removeProperty('--px');
  mapEl.style.removeProperty('--py');
  updateExplorer();
  if (opt.push && location.hash !== '#' + s.id) history.pushState({station: s.id}, '', '#' + s.id);
  if (opt.focus) st.focus({preventScroll: true});
  if (!opt.initial) {
    lock = true; clearTimeout(lockTimer);
    lockTimer = setTimeout(() => { lock = false; }, RM.matches ? 60 : 440);
  }
}

// Grille 3x3 en boucle : haut, bas, gauche, droite et diagonales.
function neighbor(dx, dy) {
  const from = stationOf(cur), cc = from.x + 1, cr = from.y + 1;
  for (let i = 1; i <= 8; i++) {
    const c = (((cc + dx * i) % 3) + 3) % 3, r = (((cr + dy * i) % 3) + 3) % 3;
    const hit = STATIONS.find(s => s.x + 1 === c && s.y + 1 === r && s.id !== from.id);
    if (hit) return hit.id;
  }
  let best = cur, score = 0;
  for (const s of STATIONS) {
    if (s.id === from.id) continue;
    const vx = s.x - from.x, vy = s.y - from.y, len = Math.hypot(vx, vy) || 1;
    const sc = (vx * dx + vy * dy) / len;
    if (sc > score) { score = sc; best = s.id; }
  }
  return best;
}
function goDir(dx, dy, opt) {
  if (modal && modal.open) return;
  const id = neighbor(dx, dy);
  if (id !== cur) setStation(id, {push: true, focus: !!(opt && opt.focus)});
}

// Clavier : flèches et pavé numérique (diagonales).
const DIRS = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],Numpad8:[0,-1],Numpad2:[0,1],Numpad4:[-1,0],Numpad6:[1,0],Numpad7:[-1,-1],Numpad9:[1,-1],Numpad1:[-1,1],Numpad3:[1,1]};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !mmEl.hidden) { toggleMap(false); return; }
  if ((modal && modal.open) || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t && t.closest && t.closest('input,textarea,select,[contenteditable]')) return;
  const dir = DIRS[e.code] || DIRS[e.key];
  if (!dir) return;
  const vertical = dir[0] === 0;
  if (vertical && (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    const st = stationEl(cur);
    if (st.scrollHeight > st.clientHeight + 1) {
      // Laisser défiler la section tant qu'elle a du contenu à montrer.
      if (dir[1] > 0 ? st.scrollTop + st.clientHeight < st.scrollHeight - 1 : st.scrollTop > 0) return;
    }
  }
  e.preventDefault();
  goDir(dir[0], dir[1], {focus: true});
});

// Molette et trackpad : défilement interne d'abord, changement de station aux bords.
mapEl.addEventListener('wheel', e => {
  if ((modal && modal.open) || lock || e.ctrlKey) return;
  const st = stationEl(cur);
  const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
  let dx = e.deltaX * k, dy = e.deltaY * k;
  if (Math.abs(dx) < Math.abs(dy) * 0.6) dx = 0;
  if (Math.abs(dy) < Math.abs(dx) * 0.6) dy = 0;
  if (!dx && !dy) return;
  let canScroll = false;
  if (dy) {
    const down = dy > 0;
    canScroll = st.scrollHeight > st.clientHeight + 1 && (down ? st.scrollTop + st.clientHeight < st.scrollHeight - 1 : st.scrollTop > 0);
  }
  if (canScroll && !dx) { wheelX = wheelY = 0; return; }
  e.preventDefault();
  const now = Date.now();
  if (now - wheelAt > 450) { wheelX = 0; wheelY = 0; }
  wheelAt = now;
  wheelX += dx; wheelY += dy;
  const ax = Math.abs(wheelX), ay = Math.abs(wheelY), TH = 80;
  if (ax < TH && ay < TH) return;
  let ddx = 0, ddy = 0;
  if (ax >= TH && ay >= TH) { ddx = Math.sign(wheelX); ddy = Math.sign(wheelY); }
  else if (ax > ay) ddx = Math.sign(wheelX);
  else ddy = Math.sign(wheelY);
  wheelX = wheelY = 0;
  goDir(ddx, ddy);
}, {passive: false});

// Glisser à la souris sur le fond et poignée tactile.
let drag = null;
function startDrag(e, handle) {
  if (modal && modal.open) return;
  if (!handle) {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    if (e.target.closest('a,button,input,textarea,select,label,summary,details,iframe')) return;
  }
  drag = {x: e.clientX, y: e.clientY, el: handle ? dragEl : stationEl(cur), id: e.pointerId, moved: false, handle: !!handle};
}
function moveDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved) {
    if (Math.hypot(dx, dy) < 8) return;
    drag.moved = true;
    try { drag.el.setPointerCapture(drag.id); } catch (_) {}
    stageEl.classList.add('drag');
    document.body.classList.add('dragging');
  }
  if (RM.matches) return;
  const k = drag.handle ? 0.4 : 0.32;
  stageEl.style.setProperty('--tx', (dx * k) + 'px');
  stageEl.style.setProperty('--ty', (dy * k) + 'px');
  mapEl.style.setProperty('--px', (dx * 0.12) + 'px');
  mapEl.style.setProperty('--py', (dy * 0.12) + 'px');
}
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (!d.moved) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y;
  stageEl.classList.remove('drag');
  document.body.classList.remove('dragging');
  stageEl.style.removeProperty('--tx'); stageEl.style.removeProperty('--ty');
  mapEl.style.removeProperty('--px'); mapEl.style.removeProperty('--py');
  if (e.type === 'pointercancel') return;
  const ax = Math.abs(dx), ay = Math.abs(dy), TH = d.handle ? 42 : 70;
  let ddx = 0, ddy = 0;
  if (ax >= TH && ay >= TH * 0.8) { ddx = Math.sign(dx); ddy = Math.sign(dy); }
  else if (ax > ay && ax >= TH) ddx = Math.sign(dx);
  else if (ay >= TH) ddy = Math.sign(dy);
  if (ddx || ddy) goDir(ddx, ddy);
}
mapEl.addEventListener('pointerdown', e => startDrag(e, false));
dragEl.addEventListener('pointerdown', e => { e.preventDefault(); startDrag(e, true); });
addEventListener('pointermove', moveDrag);
addEventListener('pointerup', endDrag);
addEventListener('pointercancel', endDrag);
document.addEventListener('dragstart', e => { if (document.body.classList.contains('dragging')) e.preventDefault(); });

// Mini-carte.
function toggleMap(open) {
  mmEl.hidden = !open;
  mapBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (dragEl) dragEl.style.visibility = open ? 'hidden' : '';
  if (open) { const b = mmEl.querySelector('[aria-current="true"]') || mmEl.querySelector('button'); if (b) b.focus({preventScroll: true}); }
  else if (mmEl.contains(document.activeElement)) mapBtn.focus({preventScroll: true});
}
mapBtn.addEventListener('click', () => toggleMap(mmEl.hidden));

// Clics : flèches de la barre, mini-carte, liens internes (menu, Étapes, CTA).
document.addEventListener('click', e => {
  const dirBtn = e.target.closest('[data-dir]');
  if (dirBtn) {
    const m = {up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0]}[dirBtn.dataset.dir];
    if (m) goDir(m[0], m[1]);
    return;
  }
  const ms = e.target.closest('#minimap [data-station]');
  if (ms) { toggleMap(false); setStation(ms.dataset.station, {push: true, focus: true}); return; }
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (id === 'contenu') { e.preventDefault(); stationEl(cur).focus({preventScroll: true}); return; }
  if (!STATIONS.some(s => s.id === id)) return;
  e.preventDefault();
  if (typeof menu === 'function') menu(false);
  setStation(id, {push: true, focus: true});
});

// Historique : bouton Retour et liens directs (#projets, #contact…).
function fromHash(focus) {
  const h = location.hash.slice(1);
  const id = STATIONS.some(s => s.id === h) ? h : 'accueil';
  if (id === cur) return;
  setStation(id, {focus});
}
addEventListener('popstate', () => fromHash(true));
addEventListener('hashchange', () => fromHash(false));

// Initialisation.
stageEl.classList.add('init');
STATIONS.forEach(s => { const el = stationEl(s.id); if (el) el.tabIndex = -1; });
cur = '';
setStation(STATIONS.some(s => s.id === location.hash.slice(1)) ? location.hash.slice(1) : 'accueil', {focus: false, initial: true});
requestAnimationFrame(() => requestAnimationFrame(() => stageEl.classList.remove('init')));
updateExplorer();
