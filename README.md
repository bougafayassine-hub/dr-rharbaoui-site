# Site du Dr Jaouhar Rharbaoui

Site statique (HTML, CSS, JavaScript), sans étape de build. Le dossier `public/` est publié tel quel.

## Mise en ligne sur Netlify

1. Créer un dépôt GitHub (privé conseillé) et y déposer **le contenu de ce dossier** : `public/`, `netlify.toml`, `README.md`.
2. Sur Netlify : Add new site > Import an existing project > GitHub, puis choisir le dépôt.
3. Laisser « Build command » vide. « Publish directory » est lu dans `netlify.toml` (`public`).
4. Deploy. Chaque push sur la branche principale republie le site.

## Une fois le domaine choisi

- Ajouter le domaine dans Netlify (Domain management) ; HTTPS est automatique.
- Dans `public/index.html`, ajouter `<link rel="canonical" href="https://DOMAINE/">` dans le `<head>` et l'`url` du médecin dans le JSON-LD.
- Ajouter un `public/sitemap.xml` et la ligne `Sitemap: https://DOMAINE/sitemap.xml` dans `public/robots.txt`.
- Déclarer le site dans Google Search Console et ajouter le lien sur la fiche Google du cabinet.

## Contenu

- Coordonnées, horaires et liens : `public/index.html`.
- Motifs, examens, FAQ et avis Google : tableaux en tête de `public/js/main.js`.
- Photos d'illustration : Unsplash (licence Unsplash). Cœur 3D : généré avec Canva. Photos du Dr et du cabinet : propriété du médecin.
- Police : Plus Jakarta Sans (Google Fonts). Icônes : Phosphor (licence MIT), sous-ensemble dans `public/assets/icons/`.
