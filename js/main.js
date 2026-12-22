// Chaque texte bilingue est écrit [français, anglais]
let L = 0, filter = 0;
try { L = localStorage.lang === 'en' ? 1 : 0; } catch (e) {}
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const tr = x => Array.isArray(x) ? x[L] : x;
const save = (k, v) => { try { localStorage[k] = v; } catch (e) {} };
const CATS = [['Tous','All'],'Full-Stack Web','Mobile Android','Data / DevOps',['Gestion & Produit','Management & Product']];
// c: catégorie, k: dépôt GitHub, t: titre, s: stack, d: contexte, a: architecture, f: fonctionnalités, x: défi, r: rôle, l: liens
const P = [
 {c:1,k:'smartstage',t:'SmartStage 2035 (2024)',s:'Node.js, Express, MySQL',d:['Plateforme de recommandation de stages (projet transversal universitaire).','Internship recommendation platform (university project).'],a:['API Express, 10 tables normalisées, JWT + bcrypt, rôles étudiant / entreprise / admin.','Express API, 10 normalised tables, JWT + bcrypt, student / company / admin roles.'],f:['Similarité cosinus, MaxHeap, KNN, KMP ; 17 pages, thèmes clair/sombre, français/malagasy.','Cosine similarity, MaxHeap, KNN, KMP; 17 pages, light/dark themes, French/Malagasy.'],x:['Croiser les profils étudiants avec les offres de stage : matching par similarité cosinus, MaxHeap, KNN et KMP sur 17 pages FR/MG, avec une authentification JWT + bcrypt pour trois rôles.','Match student profiles with internship offers: cosine similarity, MaxHeap, KNN and KMP matching over 17 FR/MG pages, with JWT + bcrypt authentication for three roles.'],r:['Conception et implémentation de l’API Express, du schéma de 10 tables normalisées, de l’authentification multi-rôles et de l’interface (17 pages, thèmes clair/sombre, FR/MG).','Designed and implemented the Express API, the 10 normalised tables schema, multi-role authentication and the interface (17 pages, light/dark themes, FR/MG).'],l:[]},
 {c:1,k:'tournament-manager',t:['Gestion de tournois sportifs','Sports tournament manager'],s:'Spring Boot, Thymeleaf, Spring Security',d:['Organisation de tournois, des équipes au classement.','Tournament organisation, from teams to standings.'],a:['Application Spring Boot, vues Thymeleaf, accès protégé par Spring Security.','Spring Boot app, Thymeleaf views, Spring Security access control.'],f:['Équipes, matchs générés (championnat, élimination directe), scores, classements, arbre, tableau de bord.','Teams, generated matches (league, knockout), scores, standings, bracket, dashboard.'],x:['Générer automatiquement les matchs d’un championnat et d’une élimination directe, puis recalculer classements et arbre après chaque score saisi.','Generate league and knockout matches automatically, then recompute standings and bracket after each score entry.'],r:['Modélisation des équipes et des matchs, génération des calendriers, saisie des scores, classements automatiques, arbre d’élimination et tableau de bord administrateur protégé par Spring Security.','Data model for teams and matches, schedule generation, score entry, automatic standings, knockout bracket and an administrator dashboard protected by Spring Security.'],l:[{t:['Code source','Source code'],u:'https://github.com/tsiarojb04/tournament-manager'}]},
 {c:2,k:'blocknote',t:['BlockNote, notes synchronisées','BlockNote, synced notes'],s:'Android (Java), SQLite, Laravel / Django',d:['Prise de notes mobile par catégories.','Mobile note-taking by category.'],a:['SQLite en local et API backend.','Local SQLite and a backend API.'],f:['Mode hors-ligne et synchronisation avec l’API backend.','Offline mode and sync with the backend API.'],x:['Garder les notes utilisables sans réseau, puis les synchroniser avec l’API backend sans perte de données.','Keep notes usable without a network, then sync them with the backend API without data loss.'],r:['Application Android en Java : écrans de notes par catégorie, base SQLite locale et synchronisation avec l’API Laravel/Django.','Android app in Java: note screens by category, local SQLite database and sync with the Laravel/Django API.'],l:[{t:['Code source','Source code'],u:'https://github.com/tsiarojb04/BlockNote'}]},
 {c:3,k:'projet-gold',t:'Pipeline ETL / Data Warehouse',s:'Python, PostgreSQL, Docker',d:['Consolidation de données dans un entrepôt unifié.','Data consolidation into a unified warehouse.'],a:['Médaillon Bronze / Silver / Gold, services isolés avec Docker Compose.','Bronze / Silver / Gold layers, services isolated with Docker Compose.'],f:['Collecte, nettoyage, déduplication, consolidation.','Collection, cleaning, deduplication, consolidation.'],x:['Dédupliquer et consolider des sources hétérogènes dans un entrepôt unique, avec des services isolés et reproductibles.','Deduplicate and consolidate heterogeneous sources into a single warehouse, with isolated and reproducible services.'],r:['Collecte, nettoyage, déduplication et consolidation ; couches bronze / silver / gold orchestrées avec Docker Compose (Python, PostgreSQL).','Collection, cleaning, deduplication and consolidation; bronze / silver / gold layers orchestrated with Docker Compose (Python, PostgreSQL).'],l:[{t:['Code source','Source code'],u:'https://github.com/tsiarojb04/projet-gold'}]},
 {c:1,k:'agrisaas',t:'AgriSaaS',s:'Laravel',d:['Plateforme SaaS agricole.','Agricultural SaaS platform.'],a:['Application Laravel : authentification, tableau de bord et pages métier.','Laravel application: authentication, dashboard and business pages.'],f:['Pages de connexion et tableau de bord responsives.','Responsive login pages and dashboard.'],x:['Corriger le flux d’authentification : après connexion, l’utilisateur n’arrivait pas sur le bon écran.','Fix the authentication flow: after login, the user did not land on the correct screen.'],r:['Correction des redirections après connexion et refonte UI/UX responsive des pages de connexion et du tableau de bord.','Fixed post-login redirects and rebuilt the responsive UI/UX of the login pages and the dashboard.'],l:[{t:['Code source','Source code'],u:'https://github.com/tsiarojb04/agrisaas'}]},
 {c:1,k:'garazy',t:['Gestion de parking','Parking management'],s:'Spring Boot, Thymeleaf',d:['Refonte UI/UX d’une application existante.','UI/UX redesign of an existing app.'],a:['Application Spring Boot avec vues Thymeleaf.','Spring Boot application with Thymeleaf views.'],f:['Tableau de bord, listes, formulaires, mode clair/sombre.','Dashboard, lists, forms, light/dark mode.'],x:['Moderniser l’interface complète sans modifier la logique métier existante.','Modernise the whole interface without changing the existing business logic.'],r:['Refonte UI/UX : tableau de bord, listes et formulaires, avec mode clair/sombre, sans modification de la logique métier.','UI/UX redesign: dashboard, lists and forms, with light/dark mode, without changing the business logic.'],l:[{t:['Code source','Source code'],u:'https://github.com/tsiarojb04/garazy'}]},
 {c:2,k:'gestion-etudiants',t:['Gestion des étudiants','Student management'],s:'Android, Java, SQLite',d:['Application mobile CRUD.','Mobile CRUD app.'],a:['Java et base SQLite locale.','Java with a local SQLite database.'],f:['Ajout, modification, suppression, recherche instantanée par nom ou prénom.','Add, edit, delete, instant search by name.'],x:['Offrir un CRUD complet avec une recherche instantanée sur une base SQLite embarquée.','Provide a complete CRUD with instant search on an embedded SQLite database.'],r:['Application Android en Java : écrans d’ajout, de modification et de suppression, et recherche par nom ou prénom sur SQLite.','Android app in Java: add, edit and delete screens, and search by first or last name on SQLite.'],l:[]},
 {c:4,k:'prixmada',t:'Hackathon PrixMada',s:['Méthode agile','Agile method'],d:['Comparaison de prix indicatifs par quartier.','Indicative price comparison by neighbourhood.'],a:['Cadrage produit en méthode agile : personas, user stories et backlog.','Product framing with agile methods: personas, user stories and backlog.'],f:['Personas, user stories, backlog, pitch final.','Personas, user stories, backlog, final pitch.'],x:['Cadrer un produit utile et livrer un pitch clair avec une équipe, en méthode agile.','Frame a useful product and deliver a clear pitch with a team, using agile methods.'],r:['Responsable Vision/Produit et rapporteur principal : personas, user stories, backlog, rapport et pitch.','Vision/Product lead and main rapporteur: personas, user stories, backlog, report and pitch.'],l:[]},
 {c:4,k:'agri-tech-innovation',t:'AGRI-TECH INNOVATION SARL',s:'SaaS',d:['Projet universitaire de société de gestion agricole.','University company project for farm management.'],a:['Projet de SaaS agricole : traçabilité des récoltes et conseil agronomique.','Agricultural SaaS project: crop traceability and agronomic advice.'],f:['Note de projet et statuts juridiques rédigés selon le modèle EDBM.','Project brief and articles of association written with the EDBM template.'],x:['Structurer un dossier de société complet et conforme au modèle EDBM.','Structure a complete company file that follows the EDBM template.'],r:['Rédaction de la note de projet et des statuts de la SARL selon le modèle EDBM.','Wrote the project brief and the articles of association of the SARL with the EDBM template.'],l:[]}
];
const SK = [
 ['Backend','Java (Spring Boot, Maven, JPA/Hibernate), Python (Django), PHP (Laravel), Node.js / Express'],
 ['Frontend & mobile','Angular, RxJS, Android (Java), Thymeleaf, JavaScript, HTML / CSS'],
 [['Données & DevOps','Data & DevOps'],['PostgreSQL, MySQL, SQLite, Docker & Docker Compose, notions d’ingénierie des données','PostgreSQL, MySQL, SQLite, Docker & Docker Compose, data engineering basics']],
 [['Outils & sécurité','Tools & security'],['VS Code, IntelliJ, Eclipse, Android Studio, Git / GitHub, méthode agile (user stories, backlog), AES-128, Pack Office, PptxGenJS, docx','VS Code, IntelliJ, Eclipse, Android Studio, Git / GitHub, agile (user stories, backlog), AES-128, MS Office, PptxGenJS, docx']],
 [['Savoir-être','Soft skills'],['Résolution de problèmes, autonomie, esprit analytique, rigueur et souci du détail, collaboration agile, adaptabilité technologique','Problem solving, autonomy, analytical mind, attention to detail, agile teamwork, tech adaptability']],
 [['Centres d’intérêt','Interests'],['Jeux de simulation et de stratégie sur PC, veille technologique, tutoriels de programmation','PC simulation and strategy games, tech watch, programming tutorials']]
];
const LANGS = [['Malagasy',['Natif','Native'],3],[['Français','French'],['Courant','Fluent'],2.6],[['Anglais','English'],['Intermédiaire','Intermediate'],1.7]];

const modal = $('#modal'), body = $('#body');
const show = html => { body.innerHTML = html; if (!modal.open) modal.showModal(); };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove('on'), 2500); };
const copy = v => navigator.clipboard.writeText(v).then(() => toast(['Copié : ','Copied: '][L] + v), () => toast(['Copie impossible : ','Could not copy: '][L] + v));

function projects() {
  $('#filters').innerHTML = CATS.map((c,i) => `<button data-f="${i}" aria-pressed="${i === filter}">${tr(c)}</button>`).join('');
  const list = P.map((p,i) => [p,i]).filter(([p]) => !filter || p.c === filter);
  $('#count').textContent = list.length + [' projet(s)',' project(s)'][L];
  $('#grid').innerHTML = list.map(([p,i]) => `<button class="card" data-p="${i}"><h3>${tr(p.t)}</h3><p>${tr(p.d)}</p><small>${tr(p.s)}</small></button>`).join('');
}
function study(i) {
  const p = P[i], row = (h,v) => `<h3>${tr(h)}</h3><p>${tr(v)}</p><br>`;
  const links = (p.l || []).map(x => ` <a href="${x.u}" target="_blank" rel="noopener noreferrer">${tr(x.t)} ↗</a>`).join('');
  show(`<h2>${tr(p.t)}</h2>` + row(['Contexte','Context'],p.d) + row('Architecture',p.a) + row(['Fonctionnalités clés','Key features'],p.f) + row(['Défi résolu','Challenge solved'],p.x) + row(['Mon rôle et liens','My role and links'], tr(p.r) + (links || '')) + `<small>${tr(p.s)}</small>`);
}

// Synchronisation GitHub : lit projects.generated.json, cache localStorage 6 h, repli sur les données locales.
const SYNC_KEY = 'projects-sync', SYNC_TTL = 6 * 3600 * 1000, SYNC_URL = 'src/data/projects.generated.json';
const cacheGet = () => { try { const r = JSON.parse(localStorage[SYNC_KEY]); return r && Date.now() - r.t < SYNC_TTL ? r.d : null; } catch (e) { return null; } };
const cacheSet = d => { try { localStorage[SYNC_KEY] = JSON.stringify({t: Date.now(), d}); } catch (e) {} };
function merge(list) {
  let changed = false;
  for (const g of list) {
    const k = String(g.repo || '').toLowerCase(); if (!k) continue;
    const i = P.findIndex(p => (p.k || '') === k);
    if (i < 0) {
      if (!g.t || !g.d) continue;
      P.push({c: g.c || 1, k, t: g.t, s: g.stack || '', d: g.d, a: g.a || g.d, f: g.f || g.d, x: g.x || g.d, r: g.r || g.d, l: g.l || []});
      changed = true;
    } else {
      if (!P[i].l || !P[i].l.length) { P[i].l = g.l || []; changed = true; }
      if (g.homepage && !(P[i].l || []).some(x => x.u === g.homepage)) { P[i].l = [...(P[i].l || []), {t: ['Démo','Live demo'], u: g.homepage}]; changed = true; }
      if (g.stack && g.repo === P[i].k && !P[i].s) { P[i].s = g.stack; changed = true; }
    }
  }
  if (changed) projects();
}
async function sync() {
  const cached = cacheGet(); if (cached) return merge(cached);
  try {
    const res = await fetch(SYNC_URL, {cache: 'no-store'}); if (!res.ok) return;
    const data = await res.json(); if (!Array.isArray(data.projects)) return;
    cacheSet(data.projects); merge(data.projects);
  } catch (e) {}
}
function render() {
  document.documentElement.lang = L ? 'en' : 'fr';
  $('#lang').textContent = L ? 'FR' : 'EN';
  $$('[data-en]').forEach(e => { e.dataset.fr ??= e.innerHTML; e.innerHTML = L ? e.dataset.en : e.dataset.fr; });
  $('#skills').innerHTML = SK.map(([h,v]) => `<div class="card"><h3>${tr(h)}</h3><p>${tr(v)}</p></div>`).join('') +
    `<div class="card"><h3>${['Langues','Languages'][L]}</h3>${LANGS.map(([n,l,v]) => `<label>${tr(n)} : ${tr(l)}<meter max="3" value="${v}"></meter></label>`).join('')}</div>`;
  projects();
  if (typeof updateExplorer === 'function') updateExplorer();
}
const setTheme = () => { const d = document.documentElement.dataset; d.theme = d.theme === 'dark' ? 'light' : 'dark'; save('theme', d.theme); };
const preview = () => show('<h2>CV</h2><iframe src="CV_RALAMBOMANANA_Tsiaro.pdf" title="CV"></iframe><a class="btn" href="CV_RALAMBOMANANA_Tsiaro.pdf" download>PDF ↓</a>');
const go = id => { modal.close(); setStation(id.replace('#', ''), {push: true, focus: true}); };

// Palette de commandes
function palette() {
  const cmds = [
    ...['#profil','#competences','#projets','#contact'].map(id => [$(id + ' h2').textContent, () => go(id)]),
    [['Télécharger le CV','Download résumé'][L], () => { const a = document.createElement('a'); a.href = 'CV_RALAMBOMANANA_Tsiaro.pdf'; a.download = ''; a.click(); }],
    [['Copier l’e-mail','Copy email'][L], () => { modal.close(); copy('tsiarojb04@gmail.com'); }],
    [['Changer de thème','Toggle theme'][L], setTheme],
    ...CATS.map((c,i) => [['Filtrer : ','Filter: '][L] + tr(c), () => { filter = i; projects(); go('#projets'); }])
  ];
  show(`<input id="q" aria-label="${['Commande','Command'][L]}" placeholder="${['Rechercher…','Search…'][L]}"><div id="res"></div>`);
  const draw = () => $('#res').replaceChildren(...cmds.filter(c => c[0].toLowerCase().includes($('#q').value.toLowerCase())).map(([n,run]) => Object.assign(document.createElement('button'), {className:'btn', textContent:n, onclick:run})));
  $('#q').oninput = draw;
  $('#q').onkeydown = e => { if (e.key === 'Enter') $('#res button')?.click(); };
  draw(); $('#q').focus();
}
const menu = open => { $('#menu').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); };

document.addEventListener('click', e => {
  const b = e.target.closest('button, #menu a'); if (!b) return;
  if (b.dataset.f) { filter = +b.dataset.f; projects(); }
  if (b.dataset.p) study(+b.dataset.p);
  if (b.dataset.copy) copy(b.dataset.copy);
  if (b.matches('#menu a')) menu(false);
});
$('#burger').onclick = () => menu(!$('#menu').classList.contains('open'));
$('#theme').onclick = setTheme;
$('#lang').onclick = () => { L = 1 - L; save('lang', L ? 'en' : 'fr'); render(); };
$('#cmd').onclick = palette;
$('#preview').onclick = preview;
$('#top').onclick = () => setStation('accueil', {push: true, focus: true});
modal.onclick = e => { if (e.target === modal) modal.close(); };
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette(); }
  if (e.key === 'Escape') menu(false);
});
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = e.target.elements;
  location.href = `mailto:tsiarojb04@gmail.com?subject=${encodeURIComponent(f.s.value)}&body=${encodeURIComponent(`${f.m.value}\n\n${f.n.value}\n${f.e.value}`)}`;
  toast(['Ouverture de votre messagerie…','Opening your mail app…'][L]);
};
document.addEventListener('pointermove', e => {
  const c = e.target.closest('.card'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px');
});
const onScroll = () => {
  const p = scrollY / (document.documentElement.scrollHeight - innerHeight) || 0;
  $('#progress').style.transform = `scaleX(${p})`; $('#top').style.setProperty('--p', p * 100 + '%');
  let current = '';
  $$('main section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) current = '#' + s.id; });
  $$('#menu a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === current));
};
addEventListener('scroll', onScroll, {passive:true});
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), {threshold:0});
$$('.r').forEach(s => io.observe(s));
render(); sync();
