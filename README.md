# CartoDrone

Site pédagogique : de la cartographie par drone au choix de la culture.

Projet réalisé dans le cadre du cours de pédologie (Brief 3, Sprint 2, décembre 2026) à Digital Farming School de Yamoussoukro.

## Auteur

**VIEGNEKOU Koffi Bogar**  
Étudiant à Digital Farming School de Yamoussoukro  
Brief 3 — Décembre 2026

## Site en ligne

- **Site** : https://viegnekou.github.io/Mon-brief-3/
- **Dépôt GitHub** : https://github.com/ViegneKou/Mon-brief-3.git
- **Maquette Figma** : https://www.figma.com/proto/YM1dmu8131X1cg3MCZslCv/Sans-titre?page-id=0%3A1%3Fnode-id%3D1-2&p=f&viewport=8%2C169%2C0.58&t=plY2Gqmaq4cJEIHu-1&scaling=min-zoom&content-scaling=fixed&node-id=355-2

## Structure du projet
CartoDrone/
├── index.html
├── pages/
│ ├── analyses.html
│ ├── fosse.html
│ ├── cartographie.html
│ ├── recommandation.html
│ ├── contact.html
│ └── a-propos.html
├── css/
│ └── style.css
├── js/
│ ├── donnees.js
│ └── script.js
├── images/
├── videos/
├── docs/
│ ├── documentation-technique.md
│ ├── rapport-fosse.md
│ └── rapport-cartographie.md
└── README.md

## Pages du site

| Page | Contenu |
|---|---|
| `index.html` | Accueil : carrousel, cartographie, fosse, analyses, recommandation |
| `pages/cartographie.html` | Mission drone : hero, étapes, galerie, données |
| `pages/fosse.html` | Fosse pédologique : galerie, horizons, fiche détaillée |
| `pages/analyses.html` | Analyses du sol : résultats, conversions, capsule vidéo |
| `pages/recommandation.html` | Outil de recommandation de cultures |
| `pages/contact.html` | Formulaire de contact |
| `pages/a-propos.html` | Présentation, contexte, équipe, liens |

## Technologies utilisées

- **HTML5** : structure sémantique, accessibilité (`aria-*`)
- **CSS3** : feuille unique `css/style.css`, responsive (mobile first), variables `:root`
- **JavaScript natif** : menu mobile, carrousel, onglets, formulaire, outil de recommandation
- **Police** : Barlow (Google Fonts)
- **Aucun framework** (ni Bootstrap, ni Tailwind, ni Bulma)

## Fonctionnalités JavaScript

- **Menu mobile** : ouverture/fermeture du menu ☰ 