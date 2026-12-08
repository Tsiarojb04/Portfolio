# Portfolio — Tsiaro RALAMBOMANANA

Site statique (HTML, CSS, JavaScript, sans dépendance) : accueil, à propos, compétences, projets et contact, au thème sombre, avec glassmorphism, animations à l'apparition et affichage adapté aux mobiles.

## Lancer en local
`python -m http.server 8000` puis ouvrir http://localhost:8000

## Personnaliser
- **GitHub / LinkedIn** : renseigner `CONFIG` en haut de `js/main.js` (le bouton n'apparaît que si le lien est rempli).
- **Projets** : modifier le tableau `PROJECTS` dans `js/main.js` (ajouter `repo: "https://github.com/…"` pour afficher « Code source »).
- **CV** : remplacer `CV_RALAMBOMANANA_Tsiaro.pdf`. **Photo** : `assets/photo.jpg` (rapport 4:5).

## Déployer sur GitHub Pages
Pousser sur `main`, puis dans Settings → Pages choisir « GitHub Actions » : le workflow `.github/workflows/pages.yml` publie le site.
