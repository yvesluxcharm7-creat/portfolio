# Portfolio — Dago Dadie Yves César

Portfolio personnel construit avec Next.js, TypeScript et Tailwind CSS.

## Développement local

```powershell
npm ci
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## Publication sur GitHub Pages

Le dépôt est configuré pour générer une version statique de Next.js et la publier avec GitHub Actions.

1. Ouvre les **Settings** du dépôt GitHub.
2. Dans **Pages**, sélectionne **GitHub Actions** comme source de publication.
3. Vérifie l’onglet **Actions** et attends que le workflow « Déployer sur GitHub Pages » soit terminé.

L’adresse du site sera : [https://yvesluxcharm7-creat.github.io/portfolio/](https://yvesluxcharm7-creat.github.io/portfolio/).

Chaque push sur `main` republie automatiquement le site. Le build utilise le préfixe `/portfolio` requis par l’adresse d’un dépôt GitHub Pages.

