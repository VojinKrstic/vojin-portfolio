# Vojin Krstic - Portfolio (Next.js)

A button-driven, light-themed portfolio built with Next.js 14 (App Router), TypeScript, Tailwind
CSS, and lucide-react icons. No chat, no input field - every section is reached by tapping a
topic button.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Push this folder to a GitHub repo and import it on [Vercel](https://vercel.com/new) (zero config -
it's a standard Next.js app), or run `npm run build && npm run start` on any Node host.

## Before you publish - 3 things to fill in

All content lives in one place: **`lib/data.ts`**.

1. **LinkedIn URL** - `profile.linkedin` is currently `"#"`. Replace it with your real profile link.
2. **Project links** - `projects[].link` for "RA Global" and "OS Zivomir Savkovic" are placeholders
   (`"#"`). Add the live URLs once you have them, or remove the `link` field to hide the button.
3. Everything else (skills, experience, projects, fun facts, contact copy) already reflects your
   CV - edit freely in `lib/data.ts` as your experience changes.

## Structure

```
app/
  layout.tsx        fonts + metadata
  page.tsx           renders the portfolio
  globals.css        light theme base styles
components/
  ChatPortfolio.tsx  landing view + detail view + topic buttons (client component)
  ChatBlocks.tsx      per-topic content: skill pills, project carousel, fun-fact grid, contact cards
  Footer.tsx
lib/
  data.ts             all CV content - the single source of truth
```

The page has two states, both driven by `components/ChatPortfolio.tsx`:

- **Landing** - monogram, "Hey, I'm Vojin", the role as a big headline, an avatar, and a row of
  topic buttons (About, Skills, Experience, Work, Education, Beyond Code, Contact).
- **Detail** - opened by tapping a topic button. "About" gets a profile-style header (name,
  location, intro, tag pills) followed by the full bio. Every other topic gets a section title
  plus its own layout from `ChatBlocks.tsx`:
  - **Skills** - tag categories as dark rounded pills
  - **Work** - a small carousel of gradient project cards plus a bullet summary
  - **Experience / Education** - a simple timeline / list
  - **Beyond Code** - a 2-column grid of fun facts
  - **Contact** - icon cards for email, phone, LinkedIn, and location

A "Home" button (top-left) returns to the landing view, and the topic row stays available at the
bottom of the detail view (collapsible via "Hide/show quick topics") so you can jump straight to
another section. Everything is static content - no API, no backend, no cost.
