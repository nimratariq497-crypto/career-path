# Project memory

## Product intent & audience

- "Career Path" — university career-guidance web app, built incrementally; user treats it as production-quality.
- Delivered: role-based dashboards (Student, Counselor, Admin) via login-page role buttons; Supabase schema mirroring the app's data model; app now partially wired to Supabase.

## Brand personality & voice

- Established university branding; prototype logo is the brand anchor — never alter proportions or colors.
- Voice is plain, helpful, and transparent (e.g., career matches explain *why* they matched).

## Visual design & UX direction

- Palette: Slate Blue, Sage Green, Off White — across dashboards and public pages.
- Shared visual system: existing navbar, typography, spacing, card/button styles; central `Logo` component (~40px height, works on dark footer).
- Dashboard pattern: per-role sidebar layouts, "Back to website" link, entry via login-page role buttons.
- Fully responsive; empty states and search/filter patterns (career library, student/counselor tables).

## Decisions, constraints & rationale

- Rule-based recommendations only: keyword matching against careers' skills/interests; no AI/ML/chatbots (explicit constraint).
- Demo auth only (any email/password per role); Supabase holds the data.
- Supabase schema seeded: careers (16), blog posts (5), students (5: Yusuf, Fatima, Omar, Hiba, Khalid), counselors (3), appointments (5, pending/accepted/completed/declined), saved careers (with notes), assessments, website content (5 items) + settings.
- RLS open for now (demo sign-in, no real accounts); per-user lockdown planned with real auth.
- App↔Supabase wiring (new): student saved careers (load/remove) and counseling (request/cancel, counselor list) persist to DB; counselor appointments (accept/decline/complete) persist too — student and counselor views stay in sync via shared data. Duplicate-proof request numbers; explicit row mapping instead of casting generated join types; loading/error states shown.
- Still on demo data: career library, admin screens, public pages.
- Appointment workflow: student requests → counselor accepts/declines → complete; statuses on both sides.
- Public routes unchanged; single `Logo` component; `@/` alias (per `.bolt/prompt`).
- Build verified passing after each increment.

## Open questions & assumptions

- Remaining pages to be wired to Supabase (career library, admin, public pages) — flagged as next step.
- Real authentication later; then RLS restricts each student to their own data.
- Logo alt text/accessibility not yet confirmed.