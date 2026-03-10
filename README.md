# Ma Maison Verte

Jeu éducatif en ligne sur le thème de l'écologie et du développement durable.

## Stack technique

- **Backbone.js** 1.1.2 (MVC)
- **jQuery** 1.11.1
- **Underscore.js** 1.7.0
- **GSAP** (TweenMax) pour les animations
- Templates EJS (Underscore `_.template`)
- Sources originales en CoffeeScript (compilées en JS dans ce repo)

## Déploiement

Ce repo est prêt pour **GitHub Pages**. Il suffit d'activer GitHub Pages dans les paramètres du repo (source : branche `main`, dossier `/ (root)`).

## Structure

```
├── index.html          # Point d'entrée
├── data/
│   └── init.json       # Questions du jeu
├── images/             # Images JPG des questions + SVG des personnages/lieux
├── scripts/
│   ├── main.js         # Initialisation de l'app Backbone
│   ├── templates.js    # Templates EJS pré-compilés (JST)
│   ├── models/         # Modèles Backbone
│   ├── collections/    # Collections Backbone
│   ├── routes/         # Routeur Backbone
│   └── views/          # Vues Backbone
├── sounds/
│   └── loop.mp3        # Musique de fond
└── styles/             # CSS
```

## Historique

Projet original de 2014, reconstruit pour hébergement statique sur GitHub Pages (sans Grunt/Bower).
