# Portfolio — Tsiaro RALAMBOMANANA

Site statique (HTML, CSS, JavaScript, sans dépendance) : accueil, à propos, compétences, projets et contact, avec thème clair/sombre, animations à l'apparition et affichage adapté aux mobiles. Le site existe en français et en anglais.

## Lancer en local
`python -m http.server 8000` puis ouvrir http://localhost:8000

## Personnaliser
- **GitHub / LinkedIn** : renseigner `CONFIG` en haut de `js/main.js`.
- **Projets** : les fiches viennent du tableau `P` dans `js/main.js` (textes FR/EN, défi résolu, rôle, liens) et du fichier généré `src/data/projects.generated.json`.
- **CV** : remplacer `CV_RALAMBOMANANA_Tsiaro.pdf`. **Photo** : `assets/photo.jpg` (rapport 4:5).

## Synchronisation GitHub
- `src/data/projects.overrides.json` : textes rédigés à la main, par dépôt (clé = nom du dépôt en minuscules). Chaque entrée peut contenir `order`, `c` (catégorie), `aliases`, `title`, `stack`, `d`, `a`, `f`, `x` (défi), `r` (rôle) et `l` (liens), en FR et EN.
- `scripts/sync-github-projects.mjs` : lit l'API GitHub (`GET /users/tsiarojb04/repos?per_page=100&sort=updated`), ignore les forks, les dépôts archivés et le topic `portfolio-ignore`, fusionne avec les overrides et écrit `src/data/projects.generated.json`. Un dépôt sans override reçoit un texte généré, sans marqueur vide.
  - `node scripts/sync-github-projects.mjs`
  - Variables : `GITHUB_TOKEN` (facultatif, évite la limite de l'API) et `GITHUB_USER` (défaut `tsiarojb04`).
- `.github/workflows/sync-portfolio.yml` : lance la synchronisation chaque jour (cron `0 4 * * *`) ou à la demande (`workflow_dispatch`), puis redéploie GitHub Pages.
- **Repli côté navigateur** : `js/main.js` lit `src/data/projects.generated.json` et garde le résultat dans `localStorage` pendant 6 heures. Si le fichier est absent ou illisible, le cache (s'il existe) est utilisé, puis le tableau `P` sert de base de secours.

## Déployer sur GitHub Pages
Pousser sur `main`, puis dans Settings → Pages choisir « GitHub Actions » : le workflow `.github/workflows/pages.yml` publie le site.
