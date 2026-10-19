# Project inquiry

The 5-question planner on the homepage (`#start`).

- `templates.ts` – HTML snippets the planner renders (Tailwind classes from the UI kit)
- Logic currently lives in `features/home/scripts/home.js` (section "CONCIERGE")
- Submissions should go to `POST /api/inquiries` (see `src/app/api/inquiries/route.ts`)

Next step: move the planner into a React component here so `/start-a-project` can reuse it.
