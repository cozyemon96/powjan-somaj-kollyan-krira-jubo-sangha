# Powjan Community & Sports Platform — Implementation Plan

## Product decision

The product is now a bilingual public website plus a full community and sports management platform. An authenticated Admin Dashboard is required. The existing public website remains available while the platform is developed on a feature branch.

## Current repository baseline (verified)

- Public frontend: React 19, TypeScript, Vite 7, Wouter, Tailwind CSS 4.
- Public content and navigation currently live primarily in `client/src/pages/Home.tsx`; visual system is in `client/src/index.css`.
- A Node/Express + tRPC server scaffold exists under `server/`.
- Drizzle ORM and a MySQL connection helper exist. The current schema contains only the `users` table.
- Existing auth is coupled to the Manus OAuth service and Manus session/JWT configuration. The current `adminProcedure` checks the application's `users.role`.
- The current Vercel configuration explicitly runs `pnpm run build:static` and publishes `dist/public`. It does not deploy the Express API.
- The written requirements and architecture documents describe a static-only site and explicitly defer sign-in, persistence and membership intake. That is no longer the selected product scope.

## Non-negotiable safety and data rules

1. Never create fictional people, committee members, donor details, phone numbers, match scores, fixtures, rankings, achievements or emergency contacts.
2. Member and donor personal information is private by default. Public display requires an explicit publication/consent state.
3. Admin permissions are enforced on the server for every write; hiding a button in the browser is not authorization.
4. Use role-based access and least privilege. Suggested roles: Owner, Admin, Editor, Sports Manager and Community Moderator.
5. Keep an audit trail for sensitive administrative actions (role changes, publishing, match result edits, donor visibility, deletions).
6. Validate and normalize all inputs on the server; rate-limit authentication and public submission endpoints; protect cookies and state-changing requests against CSRF.
7. Keep secrets in deployment environment variables. Never commit credentials, live donor data or production database dumps.
8. Do not run database migrations against production until the database provider, backup and deployment target are confirmed.

## Product modules

### Public experience
- Home, club profile/history, committee (verified entries only), notices, events, gallery and contact.
- Sports hub: sports, teams, players, seasons, fixtures, match results and automatically calculated standings.
- Community hub: consent-based blood donor directory, institutions, verified emergency/service directory, volunteer opportunities and community initiatives.
- Bangla and English content for all public-facing records.
- Public records are only visible when their status is Published/Approved.

### Admin Dashboard
- Overview with pending approvals and recent activity.
- Member directory, membership requests and verification.
- Committee and role management.
- Notices, events and gallery publishing.
- Sports management: seasons, sports, teams, players, fixtures, results and standings rules.
- Community services: donor submissions/consent, institution directory and emergency contacts.
- Audit log, staff roles and site settings.

## Data model direction

Add normalized tables through Drizzle migrations rather than storing the platform in browser localStorage:
- `members`, `membership_requests`, `committee_terms`, `committee_positions`
- `notices`, `events`, `media_assets`
- `sports`, `seasons`, `teams`, `players`, `team_memberships`, `fixtures`, `match_results`, `standings_rules`
- `blood_donor_profiles` (private by default, explicit consent and publication fields)
- `institutions`, `emergency_contacts`, `volunteer_opportunities`
- `audit_logs`

All publishable records should carry status, created/updated timestamps and author IDs. Use soft-delete/archive where historical records matter. Standings should be derived from approved match results and a season's approved scoring rules, not manually invented.

## Delivery sequence

### Phase 0 — Platform foundation (current)
- Keep work isolated on `feat/community-platform-foundation`.
- Record the chosen product scope and verified technical baseline.
- Resolve deployment/auth/database decisions before wiring live admin mutations.
- Add environment and deployment documentation; preserve the static public site during the transition.

### Phase 1 — Secure admin access and core content
- Confirm the production hosting target can run the API and the configured MySQL database is reachable.
- Confirm whether the existing Manus OAuth is the intended sign-in provider or replace it with a club-owned provider.
- Establish the first Owner account through a controlled server-side bootstrap; never let public signup self-assign admin.
- Implement server-enforced RBAC, audit logging, admin shell, members, notices and events.

### Phase 2 — Sports management
- Implement sports/seasons/teams/players/fixtures/results and validated standings calculation.
- Require authorized approval before results and tables become public.

### Phase 3 — Community services
- Implement consent-first donor registration and private moderation, institutions, emergency contacts and volunteer opportunities.
- Publish only verified, approved records.

### Phase 4 — Public integration and launch hardening
- Connect public pages to published data; retain useful empty states.
- Test mobile, accessibility, authorization boundaries, rate limits, backup/restore and deployment rollback.
- Publish only after club review and approval.

## Blocking decisions / required setup before live admin writes

The repository alone does not establish:
- A production API hosting target for the Express server.
- A production MySQL `DATABASE_URL` and a tested backup/restore path.
- Whether Manus OAuth is still available and desired for Powjan administrators.
- The verified first Owner identity and the people who should receive each admin role.

Until these are confirmed, development must not expose a pretend login, seed fabricated records, or claim that browser-only data is securely saved.
