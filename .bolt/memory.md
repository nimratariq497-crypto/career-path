# Project memory

## Product intent & audience

- "Career Path" — university career-guidance web app, built incrementally in parts; user treats it as production-quality.
- Part 2 (dashboards) delivered: role-based dashboards for Student, Counselor, and Admin, entered via login-page role buttons (demo auth).
- Part 3 (database) delivered: Supabase schema mirroring the app's data model, seeded with existing demo data.

## Brand personality & voice

- Established university branding; prototype logo is the brand anchor — never alter proportions or colors.
- Voice is plain, helpful, and transparent (e.g., career matches explain *why* they matched).

## Visual design & UX direction

- Palette: Slate Blue, Sage Green, Off White — preserved across dashboards and public pages.
- Shared visual system: existing navbar, typography, spacing, card/button styles; central `Logo` component (~40px height, original colors, works on dark footer).
- Dashboard pattern: per-role layouts with sidebar navigation, "Back to website" link, entry via login-page role buttons.
- Fully responsive with empty states and search/filter patterns (career library, student/counselor tables).

## Decisions, constraints & rationale

- Rule-based recommendations only: keyword matching against careers' recorded skills/interests; no AI/ML/chatbots (explicit user constraint).
- Demo auth only (any email/password per role) — but data now lives in Supabase, no longer purely in-memory.
- Supabase schema created and seeded from demo data: careers (16), blog posts (5), students (5: Yusuf, Fatima, Omar, Hiba, Khalid), counselors (3), appointments (5 with pending/accepted/completed/declined statuses), saved careers (with notes), assessments (interest/skill results used by matching), website content (5 admin items) + settings list.
- RLS currently open (read/write) because app uses demo sign-in with no real accounts; locking down per-user access planned for when real auth lands.
- Dashboards still read from in-memory/demo data, not yet wired to the Supabase tables.
- Appointment workflow: student requests → counselor accepts/declines → complete; statuses on both sides.
- Public pages and routes unchanged; single `Logo` component; `@/` alias (per `.bolt/prompt`).
- Build verified passing after each increment.

## Open questions & assumptions

- Real authentication expected later; then dashboards should load from Supabase tables and RLS should restrict each student to their own data.
- Logo image alt text/accessibility not yet confirmed.
- Whether new data changes should write through to Supabase (currently app still uses seeded demo data) is not yet decided.