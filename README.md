# Abhishek Muralidharan - Portfolio

Personal portfolio website built with **React + Vite**, set as an "engineering journal": an editorial page in serif and mono type, a day and a night edition, and one small drawing beside each project. The design follows `PRODUCT.md` (calm, competent, meticulous) and all copy lives in `src/data/content.js`.

## Sections

- **Masthead** - Name, status line, section links, night-edition toggle and résumé
- **Hero** - "Systems > models." and a grid of the system parts around the model, each linking to the project that built it
- **Experience** - Current and past roles
- **Selected work** - RAG Framework, Link Forge and Vouch, then Market Research Engine, Causal Recommender and Project Aegis, each with a small SVG drawing with a quiet looping animation (`src/components/drawings/`; off under reduced motion)
- **About** - Short bio, photo and education facts
- **Results** - Hackathons, ideathons, competitive wins and leadership
- **Contact** - Email and profile links, plus a colophon

## Tech Stack

- React 19
- Vite (the build date feeds the masthead's "updated" line via `__BUILD_DATE__`)
- Plain CSS with custom properties; one breakpoint at 600px
- Local font packages: Newsreader and IBM Plex Mono
- Day/night theme set before first paint (inline script in `index.html`), following the system setting until toggled
- JSON-LD `Person` metadata in `index.html`

## Editing content

Change text, projects, roles or results in `src/data/content.js`. Keep every claim traceable to a repo README, a test log or LinkedIn.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`. Netlify builds from `main` (see `netlify.toml`).
