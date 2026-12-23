# Architecture & Design — Powjan Community & Sports Platform

## Product architecture

Powjan is a bilingual public website backed by a secure management platform. The public frontend uses React 19, TypeScript, Vite 7, Wouter and Tailwind CSS 4. The repository contains an Express/tRPC server and a Drizzle ORM/MySQL data layer. The current production Vercel configuration builds only static frontend assets; it does not deploy the Express API. Therefore the full platform requires a deliberate API hosting and authentication decision before live writes can be enabled.

Keep the public website usable during the transition. Develop backend and admin features on a feature branch, and do not merge unfinished or mock-only admin behavior into production. All privileged operations must be checked server-side through role-aware procedures. Public routes read only approved/published records. Admin routes require an authenticated user and a server-verified role.

### Core domains

- Identity and access: users, roles, sessions, controlled Owner bootstrap, audit log.
- Membership: member profiles, applications, verification, committee terms and positions.
- Publishing: notices, events, gallery/media assets, bilingual content and publish status.
- Sports: sports, seasons, teams, players, team memberships, fixtures, match results and scoring rules. Standings are calculated from approved results.
- Community: donor profiles with explicit consent and private-by-default visibility, institutions, verified emergency contacts and volunteer opportunities.

Use normalized relational tables and migrations. Avoid browser localStorage as the source of truth. Record author IDs and timestamps. Use soft-delete/archive for historical records where appropriate. Validate and normalize every server write. Restrict public access to private member/donor fields. Audit role changes, publishing, result edits, donor visibility changes and destructive actions.

### Content data model foundation

The first Drizzle schema foundation is in `drizzle/schema.ts`; its detailed table map, relationships, publication rules and migration status are documented in `docs/DATABASE_MODULES.md`.

The schema retains the existing `users` table and adds these domain tables:

- Media: `media_assets` stores object-storage metadata and storage keys, not binary files or permanent public URLs.
- Members/committee: `members`, `committee_terms`, `committee_positions`, `committee_assignments`.
- Publishing: `notices`, `events`.
- Sports: `sports`, `sports_seasons`, `sports_teams`, `sports_season_teams`, `sports_team_members`, `sports_fixtures`.
- Gallery: `gallery_albums`, `gallery_items`.

This is a schema-only foundation. SQL migration generation/application, repository services, tRPC CRUD procedures, production database provisioning and API deployment remain separate tasks. Member contact fields are private by default. Public read models must explicitly select safe fields, and published sports standings must be derived only from approved completed fixtures.

### Deployment architecture — decision required

The current static Vercel deployment can continue to serve the public frontend. The Express/tRPC API must be deployed to a Node-compatible host, with a managed MySQL database reachable from that host, unless the deployment strategy is intentionally changed. The existing Manus OAuth implementation is coupled to Manus platform configuration and must not be assumed to be a ready-to-use standalone Powjan login. Confirm the intended identity provider and API/database hosting before exposing sign-in or admin writes.

### Design direction

**Design Movement:** contemporary South Asian sports editorial, grounded in grassroots football culture and community notice-board ephemera.

**Core Principles:** (1) football energy without a generic professional-club template; (2) community benefit is as prominent as sport; (3) Bangla is a first-class reading experience, not a translated afterthought; (4) clear calls to action and honest, editable content.

**Color Philosophy:** deep evergreen and warm ivory evoke the local playing field and paper ephemera; a vivid lime accent gives the interface match-day energy; restrained burnt-orange cues add human warmth. Use high-contrast text and avoid national/team colors being used to imply official affiliation.

**Layout Paradigm:** desktop uses an editorial, asymmetric journey with an oversized sideline hero, scorecard-like panels, announcement strip and staggered photo cards. On phones, content becomes short, single-section views reached from a fixed bottom dock.

**Signature Elements:** a hand-drawn pitch-line motif; match-ticket/fixture-card details with small numbered indices; a custom shield/ball monogram built from simple geometric strokes.

**Interaction Philosophy:** direct and calm—language toggle stays visible, navigation is clear, filters provide instant feedback, and reduced-motion preferences are respected.

**Animation:** restrained entrances and hover lift only; no continuous distracting loops; honor `prefers-reduced-motion`.

**Typography System:** expressive display face for Latin headlines and a readable Bengali family (Hind Siliguri) for Bengali headings/body, with system fallbacks; generous line-height and spacing for Bengali script.

**Brand Essence:** a neighborhood club where sport builds stronger community; **energetic, welcoming, dependable**.

**Brand Voice:** warm, proud, and action-oriented; not corporate or boastful. Example: “মাঠে একসাথে, এলাকায় একসাথে।” / “A stronger neighborhood starts together.”

**Wordmark & Logo:** a compact evergreen shield containing a pitch/ball monogram, paired with a two-line club name.

**Signature Brand Color:** POWJAN Evergreen `#123B2E`.

## Source structure and quality

- Public page: `client/src/pages/Home.tsx`; styles: `client/src/index.css`.
- Global shell: `client/src/App.tsx`.
- Public assets: `client/public/images/`.
- SEO and no-JS fallback: `client/index.html`; crawler files: `client/public/robots.txt` and `client/public/sitemap.xml`.
- Server entry: `server/_core/index.ts`; tRPC procedures: `server/_core/trpc.ts` and `server/routers.ts`.
- Database helper/schema: `server/db.ts`, `drizzle/schema.ts`, `drizzle/`.
- Validate TypeScript with `pnpm check`, static build with `pnpm build:static`, and server build with `pnpm build` after deployment configuration is updated. Run tests and authorization tests before release.
