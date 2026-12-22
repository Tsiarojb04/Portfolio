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
- Aucun CSS n'a été modifié. Les liens de la modale héritent du style `a` existant.
- « SmartStage 2053 » a été lu comme « SmartStage 2035 », valeur de `AGENTS.md`.

## Non exécuté
- `node scripts/sync-github-projects.mjs` n'a pas été lancé (terminal indisponible).
- `node --check js/main.js` et le test local dans un navigateur n'ont pas été faits.
- Aucun commit git n'a été créé.
