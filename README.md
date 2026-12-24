# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Home page

The home page (`src/Portfolio.jsx`) is composed from sections in `src/Components/home/`, all driven by `src/constants/data.js` — edit that file to change copy, projects or links.

- **3D background** — `src/Components/scene/ParticleScene.jsx` is a react-three-fiber point cloud (custom GLSL shader) that morphs between four shapes as you scroll: sphere → torus knot → lattice → galaxy. A section picks its shape with `data-stage="0..3"`. The scene is lazy-loaded after first paint, skipped without WebGL, and frozen when the visitor prefers reduced motion.
- **Command menu** — `⌘K` / `Ctrl K` (or the search button in the nav, which is also the mobile menu) opens `src/Components/site/CommandPalette.jsx`: sections, projects, posts and contact links.
- **Smooth scroll** — Lenis, home page only (`src/hooks/useSmoothScroll.js`).

## Blog

Posts live in `src/content/blog/` as markdown files — the file name is the URL slug (`/blog/<slug>`). Each post starts with frontmatter:

```md
---
title: Post title
description: One-sentence summary used for the meta description and cards.
category: Authentication
tags: [Node.js, Express]
publishedAt: 2026-10-01
updatedAt: 2026-10-05          # optional
coverImage: https://...        # optional
coverImageAlt: Describe the image
author: aman-adhikari          # key in src/constants/site.js
draft: true                    # optional, hidden from production builds
---
```

`##` and `###` headings become the "On this page" navigation automatically. Fenced code blocks accept a file name: ```` ```js title="app.js" ````.

`npm run build` prerenders every blog page to static HTML (meta tags, Open Graph, JSON-LD) and also writes `sitemap.xml`, `robots.txt`, `rss.xml`, a JSON API under `/api/blogs.json` and `/api/blogs/<slug>.json`, and its OpenAPI 3.0 spec at `/openapi.json`. Set `SITE_URL` (e.g. `https://example.com`) so canonical URLs are absolute; on Vercel it defaults to the project's production domain.
