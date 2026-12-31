# DevNear — devnear.com

Next.js 14 (App Router) + TypeScript + Tailwind CSS. One codebase for the public website, the client portal and the admin area.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Node.js 18.17+ is required. To deploy, push to GitHub and import the repo on Vercel. Copy `.env.example` to `.env.local` first.

---

## Folder structure

```
devnear/
├── public/                     static files, served as-is
│   ├── images/{hero,services,work,team,blog,clients,og}/
│   ├── models/  textures/      3D assets (.glb, .ktx2) if the village gets real models later
│   ├── logo/  icons/  videos/
│
├── src/
│   ├── app/                    ROUTES ONLY: each folder = a URL. Keep these files thin.
│   │   ├── layout.tsx          root: fonts, day/night boot, icon sprite
│   │   ├── globals.css         imports src/styles/* then Tailwind
│   │   ├── (marketing)/        public site (navbar + footer layout)
│   │   │   ├── page.tsx        HOMEPAGE (18 sections)
│   │   │   ├── services/  services/[slug]/
│   │   │   ├── solutions/  solutions/[slug]/      startups, small businesses, e-commerce, organizations
│   │   │   ├── industries/  industries/[slug]/    education, healthcare, fintech…
│   │   │   ├── work/  work/[slug]/                case studies
│   │   │   ├── insights/  insights/[slug]/        blog
│   │   │   ├── company/{about,how-we-work,team,careers}/
│   │   │   ├── pricing/  tools/  contact/  start-a-project/  legal/{privacy,terms}/
│   │   ├── (auth)/             login, register, forgot-password (centered card layout)
│   │   ├── (portal)/portal/    client portal (sidebar layout)
│   │   ├── (admin)/admin/      DevNear team admin (sidebar layout)
│   │   ├── api/                inquiries, contact, projects, requests
│   │   ├── sitemap.ts  robots.ts  not-found.tsx  error.tsx  loading.tsx
│   │
│   ├── components/             SHARED building blocks (used on many pages)
│   │   ├── ui/                 design system in Tailwind: Section, Head, Card, Tile, Pill, Btn, Icon…
│   │   │                       import from '@/components/ui'
│   │   ├── layout/             navbar/ (terminal navbar + mega menus), Footer, WhatsAppButton, AppShell, LogoMark
│   │   ├── three/              VillageStage (the box the 3D village draws into)
│   │   └── shared/             PageHeader, ComingSoon, ModeController…
│   │
│   ├── features/               ONE FOLDER PER PRODUCT AREA (its sections, scripts, data)
│   │   ├── home/sections/      the homepage sections, one file each
│   │   ├── home/components/    pieces only the homepage uses
│   │   ├── home/scripts/       homepage behaviour (picker, finder, cost explorer, AI demo, planner)
│   │   ├── project-inquiry/    the 5-question planner (templates + notes)
│   │   ├── auth/               login/register form
│   │   ├── client-portal/  admin/  insights/     grow here as screens are built
│   │
│   ├── content/                TEXT & LISTS: services, case studies, industries, articles, FAQ
│   │                           used by the homepage AND the inner pages (one source of truth; CMS-ready)
│   ├── config/                 site.ts (contact, stats), nav.ts (menus, footer), routes.ts (all paths)
│   ├── lib/                    logic without UI
│   │   ├── three/village.js    3D village + Neer (three.js, lazy-loaded)
│   │   ├── mode.ts             day/night
│   │   ├── validations/        form checks for the API
│   │   ├── db/  auth/          connect database + login here (server only)
│   │   ├── utils.ts  constants.ts
│   ├── hooks/                  useMode()
│   ├── types/                  shared TypeScript types
│   ├── styles/                 tokens.css (colours day+night), base.css (reset), three.css (3D skies)
│   └── middleware.ts           protects /portal and /admin (AUTH_ENABLED=true)
│
├── tailwind.config.ts          colours/fonts/shadows → CSS variables, `night:` variant, breakpoints
├── .env.example
└── package.json
```

### Where do I put…?

| I want to… | Put it in |
|---|---|
| Add a new page | `src/app/(marketing)/<name>/page.tsx` (keep it short, compose sections) |
| Build sections for that page | `src/features/<area>/sections/` |
| Add/edit a service, case study, article, FAQ | `src/content/*.ts` — the homepage and inner pages update together |
| Change phone, email, address, stats | `src/config/site.ts` |
| Change navbar / footer links | `src/config/nav.ts` |
| Change a colour (day or night) | `src/styles/tokens.css` |
| A reusable button/card/etc. | `src/components/ui/` |
| Connect a database / login | `src/lib/db`, `src/lib/auth`, then set `AUTH_ENABLED=true` |

## Styling (Tailwind)

- Everything is Tailwind. Plain CSS is used only where Tailwind is not a good fit: the design tokens, the base reset, and the 3D sky gradients (`src/styles/`).
- Colours point to CSS variables, so `bg-surface`, `text-ink`, `bg-gold`, `border-line`… switch between day and night automatically. For a one-off night value use the `night:` variant (`night:bg-[#070B14]`).
- Breakpoints follow the design: `max-sm` (≤640px), `max-md` (≤980px), `max-xl` (≤1180px).
- To override a size or padding that comes from a UI-kit class, use `!` (`<Card className="!p-6">`).
- `leading-[normal]` (not `leading-normal`) when you need the browser's normal line-height.

## Day / night

`src/lib/mode.ts` sets `<html data-mode="day|night">` from the visitor's clock (6am–6pm = day) unless they pick one with the navbar toggle. It fires a `dn:mode` event; the 3D village and the clocks listen to it.

## Homepage hooks (don't rename)

`features/home/scripts/home.js` and `lib/three/village.js` find elements by id/class:
`heroStage`, `jStage`, `.stage`, `.gl-host`, `.jstep`, `#rail a`, `clock1/2`, `heroSay`, `jSay`, `.opt-row`, `ideaForm`, `probChips`, `solName/solFit/solList/solGo`, `costChk/costRange/costWeeks`, `aiChips/aiName/aiList`, `cc/ccBody/ccStep/ccBar/ccBack/ccNext`, `form.ask`.

## Before going live

- Replace every placeholder in `src/config/site.ts` → `placeholdersToReplace` (`[YOUR NUMBER]`, `[PRICE]`, `[Client logo]`, `[Name]`, `[Photo]` …) and check that stats and case-study numbers are real.
- Point the planner and contact form at `POST /api/inquiries` and `POST /api/contact`, then connect `src/lib/db` to send them to email/CRM.
- Fill the inner pages (they show a "being designed" card with the planned sections).
- Done
- Done
- Done
- Done
- All Done
- Done
- Done 31 Dec
