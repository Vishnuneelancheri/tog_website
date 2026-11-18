# TOG Pictures — React + Vite

A proper multi-file React project for the TOG Pictures site, built with [Vite](https://vitejs.dev/).

## Getting started

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build      # production build -> dist/
npm run preview    # preview the production build locally
```

## Project structure

```
tog-vite/
├── index.html                  entry HTML (Google Fonts loaded here)
├── public/
│   └── config.json             ← EDIT THIS to change video links after deploying (see below)
├── src/
│   ├── main.jsx                app bootstrap
│   ├── App.jsx                 page routing (home / services / about / projects)
│   ├── data/
│   │   └── siteData.js         all site copy: services, projects, team, testimonials, etc.
│   ├── hooks/
│   │   └── useSiteConfig.js    fetches public/config.json at runtime
│   ├── styles/
│   │   ├── global.css          resets, keyframes, hover-animation utility classes
│   │   └── tokens.js           color palette + shared button styles
│   ├── assets/images/          real brand photography (from the client's guideline PDF)
│   ├── components/             Nav, Footer, Reveal, Buttons, Tag, ServiceRow,
│   │                           TestimonialCard, ProjectCard — reused across pages
│   └── pages/
│       ├── HomePage.jsx        hero, showreel, process grid, video types, testimonials
│       ├── ServicesPage.jsx
│       ├── AboutPage.jsx
│       └── ProjectsPage.jsx
```

## Editing videos without a rebuild

The showreel video and each project's video link are **not hardcoded** — they're read
from `public/config.json` at page load. Once this site is deployed, whoever hosts it
can open that one file on the server and edit it directly:

```json
{
  "showreelUrl": "https://youtu.be/K_ffJVoX2ig",
  "projectVideos": {
    "1": "https://youtu.be/xxxxxxxxxxx",
    "2": ""
  }
}
```

- `showreelUrl` — any standard YouTube URL (`youtu.be/...`, `watch?v=...`, or `embed/...`).
  Powers the autoplaying, looping showreel on the home page.
- `projectVideos` — keyed by each project's `id` (see `src/data/siteData.js`
  `allProjects` array for the IDs). If a project has a URL here, its card on the
  Projects page becomes a link that opens that video in a new tab. Leave a project's
  entry empty (`""`) and its card stays as a plain thumbnail.

No code changes, no `npm run build`, no redeploy — just edit the JSON and refresh the
page (the app fetches it fresh, uncached, on every load).

If `config.json` is missing or fails to load, the site falls back to sensible
defaults defined in `src/data/siteData.js` (`DEFAULT_CONFIG`), so it never breaks.

## Images

Every image on the site (except the 5 real TOG Pictures brand photos) is served
from `public/images.json`, resolved at runtime by `src/hooks/useSiteImages.js`:

- **`brand`** — the 5 real client photos (hero, about, photographer, editorial,
  logo), stored locally in `public/images/brand/`.
- **`services`** — one photo per service card, keyed by service title.
- **`videoTypes`** — one photo per video-type card on the home page, keyed by
  the two-digit `n` (`"01"`–`"15"`).
- **`projects`** — one thumbnail per portfolio project, keyed by project `id`
  (`"1"`–`"9"`).

`images.json` ships with real, working Unsplash photo URLs by default (not
placeholders) — pick whatever's thematically closest, or swap in your own
photography by editing the URLs directly. No rebuild needed, same as
`config.json`.

**Built-in fallback:** every image that reads from `images.json` also has an
`onError` handler that swaps to a locally-bundled placeholder
(`public/images/placeholder/`) if the configured URL ever fails to load — so a
dead link or blocked host never shows a broken image, it just falls back
silently. Those placeholder files are also the values in `DEFAULT_IMAGES`
inside `useSiteImages.js`, used if `images.json` itself can't be fetched at
all.

