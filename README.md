# Nada Video

A polished, static YouTube-inspired video platform built with React, TypeScript, Vite and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build output is written to `dist/`. It uses a relative Vite base path, and routing uses HashRouter, so refreshes and direct links work from both a user site and a repository subpath.

## Deploy to GitHub Pages

1. Push the project to the `main` branch of `faridmarid1996-collab/nadonam.github.io`.
2. In the repository on GitHub, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. The included workflow will run automatically and publish `dist/`.

The workflow in `.github/workflows/deploy.yml` also supports manual runs from the Actions tab.

This app stores profile, theme, likes, subscriptions, history and playlists in browser `localStorage`; it does not synchronize across devices or use authentication.