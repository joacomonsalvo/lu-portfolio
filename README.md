# Luciana Vazquez

Portfolio website. Next.js (App Router, Turbopack), React, TypeScript and CSS Modules.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Development server              |
| `npm run build`     | Production build                |
| `npm run start`     | Serves the production build     |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript                      |

## Deploy

Push the repository to GitHub and import it in Vercel. It detects Next.js, so there is nothing to configure.

## Structure

```
public/images/projects/   Images, one folder per project
src/
  app/                    Layout, page and global styles
  components/
    layout/               Navbar and the color of the page
    hero/                 Name and first screen
    work/                 Projects
    offer/                Price, deliverables and steps
    contact/              Closing section
    ui/                   Button and picture
  data/                   All the texts, prices and projects
  hooks/                  Page color on scroll
  types/                  Shared types
```

## Edit the content

- Texts, availability and contact link: `src/data/site.ts`
- Price, deliverables and steps: `src/data/offer.ts`
- Projects: `src/data/projects.ts`. Images go in `public/images/projects/<project>/`, with a lighter `-mobile` version for phones.
