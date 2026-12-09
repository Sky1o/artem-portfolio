# Artem Lobkov — 3D Portfolio

Portfolio of a multimedia and computer design student looking for an internship in 3D modelling, environment art or level design.

The site presents eight projects, including the Unity games **Momentum** and **Secrets**, Blender environment and character work, and two scenes with **Geometry Nodes** breakdowns. Project descriptions are in Lithuanian.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000/).

## Test and build

```sh
npm test -- --watchAll=false --runInBand
npm run build
```

## Deploy to GitHub Pages

In the repository settings, select **Pages → Source → GitHub Actions**. The [deployment workflow](.github/workflows/pages.yml) tests and publishes the site on pushes to `main`. It sets the asset base path and enables hash-based routing so a direct project link also works on GitHub Pages.
