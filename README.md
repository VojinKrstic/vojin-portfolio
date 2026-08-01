# Vojin Krstić Portfolio

A clean, button-driven personal portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Lucide icons.
The app is fully client-rendered for the interactive topic navigation experience, with content sourced from a single data file.

## Features

- Landing page with topic cards for easy navigation
- Detail pages with dedicated content blocks for About, Skills, Work, Contact, and more
- Project carousel-style cards with manual next/previous controls
- Responsive layout with polished button, card, and scroll behavior
- Downloadable resume button using the public PDF asset

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production build

```bash
npm run build
npm run start
```

## Project structure

- `app/`
  - `layout.tsx` — global metadata and font setup
  - `page.tsx` — renders the main portfolio component
  - `globals.css` — base styles and Tailwind directives
- `components/`
  - `ChatPortfolio.tsx` — main interactive portfolio shell and navigation
  - `ChatBlocks.tsx` — content blocks for skills, projects, contact, and fun sections
- `lib/data.ts` — portfolio content, profile details, projects, experience, and metadata
- `public/` — static assets including the downloadable CV PDF

## Notes

- Content is driven by `lib/data.ts`, making it easy to update copy and project details.
- The portfolio is lightweight and statically rendered, with client-side navigation for the active topic panel.
- No backend or external API is required.

## Deployment

Deploy anywhere that supports Next.js apps. Recommended options:

- Vercel: connect the repo and deploy with zero configuration
- Any Node host: run `npm run build && npm run start`

## Contribution

This repo is designed as a personal portfolio, so changes are mostly focused on content updates and styling improvements.
If you're editing this project, keep the content data in `lib/data.ts` and the UI behavior in `components/`.
