# Hayfa — Creative Portfolio

Portfolio one-page créé avec Angular 18, TypeScript et SCSS.

## Prérequis
- Node.js 18.19.1 ou version compatible Angular 18
- npm
- Visual Studio Code (recommandé)

## Installation et lancement

Dans un terminal ouvert à la racine du projet :

```bash
npm install
npm start
```

Puis ouvrir : http://localhost:4200

## Générer la version de production

```bash
npm run build
```

Le résultat sera généré dans `dist/hayfa-creative-portfolio/browser`.

## Personnalisation indispensable avant publication
1. Dans `src/app/app.component.ts`, vérifie les textes, les projets et les compétences.
2. Dans `src/app/app.component.html`, remplace les liens LinkedIn et GitHub génériques par tes vrais profils.
3. Vérifie l'adresse email affichée.
4. Ajoute ton CV PDF dans `public/` puis ajoute un lien de téléchargement dans la section souhaitée.
5. Ne présente pas les niveaux de compétences comme des certifications : ajuste les pourcentages à ton niveau réel.
6. Ajoute les noms et dates exacts de tes stages si tu souhaites les afficher.

## Publication Cloudflare Pages
- Pousse le projet sur un dépôt GitHub.
- Dans Cloudflare Pages, connecte ce dépôt.
- Framework preset : Angular (ou None si non proposé).
- Build command : `npm run build`
- Build output directory : `dist/hayfa-creative-portfolio/browser`
- Déploie le site.

L'adresse gratuite sera de la forme `nom-du-projet.pages.dev`.
