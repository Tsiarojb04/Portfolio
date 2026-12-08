// Chaque texte bilingue est écrit [français, anglais]
let L = 0, filter = 0;
try { L = localStorage.lang === 'en' ? 1 : 0; } catch (e) {}
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const tr = x => Array.isArray(x) ? x[L] : x;
const save = (k, v) => { try { localStorage[k] = v; } catch (e) {} };
const CATS = [['Tous','All'],'Full-Stack Web','Mobile Android','Data / DevOps',['Gestion & Produit','Management & Product']];
const TODO = ['[À COMPLÉTER]','[To be completed]'];
// c: catégorie, t: titre, s: stack, d: contexte, a: architecture, f: fonctionnalités, x: défi
const P = [
 {c:1,t:'SmartStage 2035 (2024)',s:'Node.js, Express, MySQL',d:['Plateforme de recommandation de stages (projet transversal universitaire).','Internship recommendation platform (university project).'],a:['API Express, 10 tables normalisées, JWT + bcrypt, rôles étudiant / entreprise / admin.','Express API, 10 normalised tables, JWT + bcrypt, student / company / admin roles.'],f:['Similarité cosinus, MaxHeap, KNN, KMP ; 17 pages, thèmes clair/sombre, français/malagasy.','Cosine similarity, MaxHeap, KNN, KMP; 17 pages, light/dark themes, French/Malagasy.']},
 {c:1,t:['Gestion de tournois sportifs','Sports tournament manager'],s:'Spring Boot, Thymeleaf, Spring Security',d:['Organisation de tournois, des équipes au classement.','Tournament organisation, from teams to standings.'],a:['Application Spring Boot, vues Thymeleaf, accès protégé par Spring Security.','Spring Boot app, Thymeleaf views, Spring Security access control.'],f:['Équipes, matchs générés (championnat, élimination directe), scores, classements, arbre, tableau de bord.','Teams, generated matches (league, knockout), scores, standings, bracket, dashboard.']},
 {c:2,t:['BlockNote, notes synchronisées','BlockNote, synced notes'],s:'Android (Java), SQLite, Laravel / Django',d:['Prise de notes mobile par catégories.','Mobile note-taking by category.'],a:['SQLite en local et API backend.','Local SQLite and a backend API.'],f:['Mode hors-ligne et synchronisation bidirectionnelle.','Offline mode and two-way sync.']},
 {c:3,t:'Pipeline ETL / Data Warehouse',s:'Python, PostgreSQL, Docker',d:['Consolidation de données dans un entrepôt unifié.','Data consolidation into a unified warehouse.'],a:['Médaillon Bronze / Silver / Gold, services isolés avec Docker Compose.','Bronze / Silver / Gold layers, services isolated with Docker Compose.'],f:['Collecte, nettoyage, déduplication, consolidation.','Collection, cleaning, deduplication, consolidation.']},
 {c:1,t:'AgriSaaS',s:'Laravel',d:['Plateforme SaaS agricole.','Agricultural SaaS platform.'],a:'Laravel',f:['Refonte responsive de la connexion et du tableau de bord.','Responsive redesign of login and dashboard.'],x:['Correction des redirections après connexion.','Fixed post-login redirects.']},
 {c:1,t:['Gestion de parking','Parking management'],s:'Spring Boot, Thymeleaf',d:['Refonte UI/UX d’une application existante.','UI/UX redesign of an existing app.'],a:'Spring Boot, Thymeleaf',f:['Tableau de bord, listes, formulaires, mode clair/sombre.','Dashboard, lists, forms, light/dark mode.'],x:['Moderniser sans modifier la logique métier.','Modernise without changing business logic.']},
 {c:2,t:['Gestion des étudiants','Student management'],s:'Android, Java, SQLite',d:['Application mobile CRUD.','Mobile CRUD app.'],a:['Java et base SQLite locale.','Java with a local SQLite database.'],f:['Ajout, modification, suppression, recherche instantanée par nom ou prénom.','Add, edit, delete, instant search by name.']},
 {c:4,t:'Hackathon PrixMada',s:['Méthode agile','Agile method'],d:['Comparaison de prix indicatifs par quartier.','Indicative price comparison by neighbourhood.'],a:['Rôle : Vision / Produit et rapporteur.','Role: Vision / Product lead and rapporteur.'],f:['Personas, user stories, backlog, pitch final.','Personas, user stories, backlog, final pitch.']},
 {c:4,t:'AGRI-TECH INNOVATION SARL',s:'SaaS',d:['Projet universitaire de société de gestion agricole.','University company project for farm management.'],a:['Projet de SaaS.','SaaS project.'],f:['Note de projet et statuts juridiques.','Project brief and articles of association.']}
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
  show(`<h2>${tr(p.t)}</h2>` + row(['Contexte','Context'],p.d) + row('Architecture',p.a) + row(['Fonctionnalités clés','Key features'],p.f) + row(['Défi résolu','Challenge solved'],p.x || TODO) + row(['Mon rôle et liens','My role and links'],p.c === 4 && i === 7 ? p.a : TODO) + `<small>${tr(p.s)}</small>`);
}
function render() {
  document.documentElement.lang = L ? 'en' : 'fr';
  $('#lang').textContent = L ? 'FR' : 'EN';
  $$('[data-en]').forEach(e => { e.dataset.fr ??= e.innerHTML; e.innerHTML = L ? e.dataset.en : e.dataset.fr; });
  $('#skills').innerHTML = SK.map(([h,v]) => `<div class="card"><h3>${tr(h)}</h3><p>${tr(v)}</p></div>`).join('') +
    `<div class="card"><h3>${['Langues','Languages'][L]}</h3>${LANGS.map(([n,l,v]) => `<label>${tr(n)} : ${tr(l)}<meter max="3" value="${v}"></meter></label>`).join('')}</div>`;
  projects();
}
const setTheme = () => { const d = document.documentElement.dataset; d.theme = d.theme === 'dark' ? 'light' : 'dark'; save('theme', d.theme); };
const preview = () => show('<h2>CV</h2><iframe src="CV_RALAMBOMANANA_Tsiaro.pdf" title="CV"></iframe><a class="btn" href="CV_RALAMBOMANANA_Tsiaro.pdf" download>PDF ↓</a>');
const go = id => { modal.close(); $(id).scrollIntoView(); };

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
$('#top').onclick = () => scrollTo({top:0});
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
render(); onScroll();
