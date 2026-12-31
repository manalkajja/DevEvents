# DevEvents — Application React avec Scrum et GitHub

Application frontend de gestion d’événements réalisée avec React, Vite et React Router DOM, sans backend. Les événements et les favoris sont sauvegardés dans `localStorage`.

## Fonctionnalités

- Consulter la page d’accueil et la liste des événements.
- Afficher les détails d’un événement avec `useParams`.
- Rechercher un événement par son nom avec `SearchBar` et `useState`.
- Filtrer les événements par catégorie avec `CategoryFilter`.
- Catégories du TP : Technologie, Formation, Sport, Culture et Entrepreneuriat.
- Ajouter et retirer des événements des favoris.
- Consulter la page Favoris.
- Ajouter, modifier et supprimer des événements depuis Administration.
- Persister les événements et les favoris avec `localStorage`.
- Interface responsive.

## Installation et lancement (Windows PowerShell)

```powershell
npm install
npm run dev
```

Ouvrir l’adresse locale affichée par Vite (généralement `http://localhost:5173`).

## Vérification avant livraison

```powershell
npm run lint
npm run build
```

## Workflow GitHub demandé dans le TP

La branche principale est `main`. Chaque fonctionnalité doit être développée dans une branche dédiée, puis proposée dans une Pull Request et fusionnée après revue.

```powershell
git checkout main
git pull origin main
git checkout -b feature/nom-fonctionnalite
# effectuer les modifications
git add .
git commit -m "Description de la fonctionnalite"
git push -u origin feature/nom-fonctionnalite
```

Ensuite, créer une Pull Request sur GitHub vers `main`, faire la revue du code puis effectuer le merge. Utiliser la clé du ticket Jira dans le nom de branche ou le message de commit si elle est fournie par votre projet Jira (exemple : `DEV-12`).

## Organisation Jira

Créer les Epics, Stories et Tasks à partir du Product Backlog du TP. Planifier les tickets dans Sprint 1 (44 points) et Sprint 2 (61 points), puis suivre leur état pendant le développement. Les intitulés et les points doivent rester ceux du document de votre formateur.
