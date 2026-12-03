# Project memory

## Product intent & audience

- "Career Path" — university career-guidance web app, built incrementally in parts; user treats it as production-quality.
- Part 2 (dashboards) delivered: role-based dashboards for Student, Counselor, and Admin, entered via login-page role buttons (any email/password works with demo auth).

## Brand personality & voice

- Established university branding; prototype logo is the brand anchor — never alter proportions or colors.
- Voice is plain, helpful, and transparent (e.g., career matches explain *why* they matched in plain language).

## Visual design & UX direction

- Palette: Slate Blue, Sage Green, Off White — established and preserved across dashboards and public pages.
- Shared visual system: existing navbar, typography, spacing, card and button styles reused everywhere; central `Logo` component (~40px height, original colors, works on dark footer).
- Dashboard pattern: separate layouts per role with sidebar/section navigation, a "Back to website" link, and entry via login-page role buttons.
- Fully responsive dashboards with empty states (e.g., saved careers) and search/filter patterns (career library, student/counselor tables).

## Decisions, constraints & rationale

- Rule-based recommendations only: predefined keyword matching against each career's recorded skills/interests; no AI/ML/chatbots (explicit user constraint).
- Demo data only: all dashboard data held in memory; no Supabase, no payments (explicit user constraint).
- Three dashboards implemented: Student (overview, assessments, recommended careers, saved careers, explore, counseling requests), Counselor (overview, appointments with accept/reject/complete, students), Admin (overview, students, counselors, career CRUD, website content CRUD, settings).
- Appointment workflow: student requests → counselor accepts/declines → complete; statuses managed on both sides.
- Existing public pages and routes unchanged; single `Logo` component; `@/` alias (per `.bolt/prompt`).
- Build verified passing after each increment; routes, nav links, and public pages checked for errors.

## Open questions & assumptions

- Demo auth (any email/password per role) will presumably be replaced later by real authentication.
- Logo image alt text/accessibility not yet confirmed.
- Persistence strategy for future parts (beyond in-memory demo data) not yet decided by user.