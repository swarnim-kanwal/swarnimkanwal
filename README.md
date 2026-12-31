# Swarnim Kanwal, portfolio

A single-page portfolio, live at https://swarnim-kanwal.github.io/swarnimkanwal

Built with Next.js (static export) and plain CSS on top of Tailwind's reset.

## Run it

```bash
npm install
npm run dev
```

## Change the content

| What | Where |
|------|-------|
| Contact details, experience, skills, certifications | `content/site.ts` |
| Intro, project write-ups, about text | `app/page.tsx` |
| Colours, type and layout | `app/globals.css` |
| Project artwork (two widths each) and portrait | `assets/` |

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`).
