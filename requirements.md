# Product Requirements — Powjan Community & Sports Platform

## Goal

Build a bilingual public website and a secure community/sports management platform for **পৌজান সমাজ কল্যাণ ক্রীড়া যুব সংঘ (Powjan)**. Authorized club administrators must be able to maintain verified information without editing source code.

## Public experience

1. Bangla and English across navigation, content and records.
2. Club identity, history, committee, activities and approved photo archive.
3. Published notices and events with categories and dates.
4. Sports hub for football, cricket, badminton and other sports: teams, players, seasons, fixtures, results and standings.
5. Community services: consent-based blood donor directory, institutions, verified emergency/service contacts and volunteer opportunities.
6. Contact/location details only when confirmed by the club.
7. Responsive, keyboard-accessible desktop and mobile layouts.

## Admin Dashboard

- Secure sign-in and server-enforced role-based access.
- Overview of pending approvals and recent changes.
- Manage members and membership requests.
- Manage committee terms, positions and authorized staff roles.
- Create, edit, preview, publish and archive notices, events and gallery items.
- Manage sports, seasons, teams, players, fixtures, results and scoring rules.
- Moderate donor profiles and community directory submissions.
- Review audit logs and site settings.

## Roles

Use least-privilege roles: Owner, Admin, Editor, Sports Manager and Community Moderator. Only an existing Owner may grant elevated permissions. Public signup must never grant administrative access.

## Truth, consent and privacy boundaries

- Never invent a founding year, address, phone, officers, member identities, donor information, player identities, fixtures, scores, trophies, standings or club statistics.
- Public content must be verified and explicitly published/approved.
- Member and donor personal data is private by default. Donor publication requires explicit consent and a clear opt-in state.
- Keep sensitive administrative actions auditable.
- Use placeholders for unknown official details; do not publish false links or contacts.
- Validate all writes on the server. UI visibility is not authorization.

## Platform and deployment constraints

- Existing frontend: React/Vite/TypeScript, deployed as a static site on Vercel.
- Existing repository also contains an Express/tRPC server scaffold and Drizzle/MySQL helper. The Drizzle schema now includes the existing auth `users` table plus an initial normalized schema for members, committee history, notices, events, sports and gallery/media metadata. See `docs/DATABASE_MODULES.md`.
- The current Vercel configuration only builds static assets. The Express API, persistent database provisioning, generated SQL migrations and API-to-frontend routing are not yet deployed or verified.
- Full platform scope supersedes the earlier static-only constraint. A production API host, database connection, authentication provider and initial Owner identity must be confirmed before live admin writes are enabled.
- Do not run production migrations until database backup/restore is established.
- Keep the existing public website working during the transition; develop on a feature branch and merge only after validation.
- Canonical public URL remains `https://powjan-somaj-kollyan-krira-jubo-san.vercel.app/`.

## Product direction already confirmed

- Official Bengali name: **পৌজান সমাজ কল্যাণ ক্রীড়া যুব সংঘ**; short brand name: **Powjan**.
- Official club Facebook group: https://www.facebook.com/share/g/1GX3j5CGCy/ .
- Powjan TV is a separate local resident's page, not the club's official page: https://www.facebook.com/share/1cnGVDbbAq/ .
- Sports rankings must not show invented teams, players, results or positions. Standings must be derived from approved results and approved sport/season scoring rules.
- Club logo, more photos and verified contact details may be supplied later.
- On phones, keep focused sections with persistent section navigation; retain the editorial landing-page feel on larger screens.
- Keep tournament-ground photos and older team photos in separate archive groupings without inventing event names or dates.
