# FloraDesk - Gestion de Pepiniere & Meteo Agricole

Application web de gestion d'inventaire et de suivi météo pour la pépinière **FloraDesk** (plantes ornementales, aromatiques et fruitières), développée en **Vanilla JavaScript** sans framework.

## Fonctionnalités

- **Tableau de bord & KPIs en temps réel** : calcul dynamique du nombre de références, de la quantité totale d'unités et de la valeur globale du stock (en DH) via `filter` et `reduce`.
- **Gestion de l'inventaire (CRUD)** :
  - Chargement initial des plantes depuis `plants.json` via `fetch` (`async / await`).
  - Ajout, modification et suppression de plantes avec mise à jour immédiate de l'état et du DOM.
  - Validation des formulaires par expressions régulières (Regex).
  - Badge visuel **Stock critique** affiché automatiquement lorsque la quantité est inférieure ou égale à 5.
  - Confirmation demandée avant toute suppression.
- **Recherche, filtrage et tri** :
  - Recherche par nom commun ou nom scientifique.
  - Filtrage par catégorie (plante d'intérieur, aromatique, arbre fruitier, succulente, etc.).
  - Tri par nom (A–Z / Z–A), par prix (croissant / décroissant) et par quantité.
  - Affichage d'un état vide (*empty state*) lorsqu'aucun résultat ne correspond.
- **Widget météo par ville** :
  - Consultation de la météo actuelle (température, vent, précipitations) via l'API publique **Open-Meteo** (sans clé API).
  - Recommandation d'entretien liée aux conditions météo (arrosage, chaleur).
  - Gestion des états de chargement, d'erreur et de ville introuvable (`try / catch`).
- **Persistance locale** : sauvegarde de l'inventaire et de la dernière ville sélectionnée dans `localStorage`.

## Structure du projet

```
index.html
│
├── data/
│   └── plants.json
│
├── css/
│   └── style.css
│
├── js/
│   ├── api.js
│   ├── filter.js
│   ├── main.js
│   ├── manager.js
│   ├── ui.js
│   └── weather.js
│
└── README.md
```