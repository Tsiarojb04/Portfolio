# Notes de mise à jour

## Ce qui a été fait
- Suppression du dernier placeholder (`TODO` dans `js/main.js`) et des marqueurs de robots.txt.
- Fiches projets complétées (défi résolu `x`, rôle `r`, liens `l`) dans `js/main.js` et `src/data/projects.overrides.json`.
- Synchronisation GitHub : `scripts/sync-github-projects.mjs`, `.github/workflows/sync-portfolio.yml`, `src/data/projects.generated.json`.
- Repli navigateur avec cache `localStorage` (6 h) dans `js/main.js`.

## Hypothèses à vérifier
- Les clés de dépôt (`tournament-manager`, `blocknote`, `projet-gold`, `agrisaas`, `garazy`, `smartstage`, `gestion-etudiants`, `prixmada`, `agri-tech-innovation`) viennent de `AGENTS.md`. Elles ne sont pas confirmées par l'API GitHub. Des alias sont déclarés dans les overrides.
- `src/data/projects.generated.json` est un instantané partiel (5 dépôts, `generatedAt: null`). Le workflow le remplace à sa première exécution.
- Les URL des dépôts suivent `https://github.com/tsiarojb04/<nom-du-dépôt>`. Les liens `homepage` (démo) sont ajoutés par le script quand le dépôt en déclare un.

## Écarts assumés
- Le bouton téléphone (`03 89 71 99 05`) a été retiré de `index.html` pour respecter la règle de confidentialité : afficher uniquement l'e-mail et la ville.
- `css/style.css` est maintenant modifié pour la carte (stations, barre d'exploration, mini-carte) ; la palette, la typo, les cartes et la modale sont conservées. Les liens de la modale héritent du style `a` existant.
- « SmartStage 2053 » a été lu comme « SmartStage 2035 », valeur de `AGENTS.md`.

## Exploration en carte
- Les sections existantes sont devenues 5 stations : Accueil au centre, Formation en haut, Compétences à gauche, Projets à droite, Contact en bas. Le pied de page est placé dans la station Contact.
- La logique est dans `js/map.js` (nouveau), chargé après `js/main.js`. `js/main.js` n'a reçu que 4 accroches : `updateExplorer()` dans `render()`, `go()` et `#top` qui appellent `setStation()`, et l'initialisation laissée à `map.js`.
- Grille 3x3 en boucle pour les directions ; diagonales au pavé numérique, à la molette, au glisser et à la poignée tactile « Glisser » (visible sous 760 px).
- Flèches haut/bas : la section défile d'abord ; la station ne change qu'aux bords. Les champs de formulaire gardent leurs flèches.
- Historique : `history.pushState` à chaque station, `popstate`/`hashchange` pour le bouton Retour et les liens directs `#projets`, `#contact`, etc. Les études de cas restent des modales.
- La barre de progression du haut indique la position dans le parcours des stations (et non plus le défilement de la page).

## Non exécuté
- `node scripts/sync-github-projects.mjs` n'a pas été lancé (terminal indisponible).
- `node --check js/main.js`, `node --check js/map.js` et le test local dans un navigateur (390 px et 1440 px, clavier, focus, débordement) n'ont pas été faits.
- Aucun commit git n'a été créé.
