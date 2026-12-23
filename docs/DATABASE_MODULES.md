# Powjan Content Database Modules

Status: schema foundation only. No production migration or API write routes are included in this change.

## Goals

Provide a normalized MySQL/Drizzle data model for the first five management domains:

- Members and committee history
- Notices
- Events
- Sports
- Gallery and media metadata

The existing `users` authentication table is retained. Content records reference a user row for authorship and approval where applicable, but this change does not change authentication, roles, or Admin authorization.

## Architecture

```text
React public site / Admin UI
           |
           v
      Express + tRPC
           |
   server/modules/<domain>
   (validation + service + repository)
           |
           v
    server/db.ts (Drizzle)
           |
           v
       MySQL database

Media upload/download:
API -> storage adapter -> S3-compatible / Firebase Storage / other object store
                          |
                          +-- MySQL stores provider, bucket and objectKey only
```

The domain service layer is the only intended path for content writes. tRPC procedures must validate input and apply server-side authorization before calling a service. Do not let browser components import or access Drizzle tables.

## Tables and relationships

| Domain | Tables | Purpose |
| --- | --- | --- |
| Identity | `users` | Existing login identity and current coarse role |
| Media | `media_assets` | Object-storage metadata; no binary data or permanent public URL |
| Members | `members` | Bilingual member profile, membership status, privacy visibility and portrait reference |
| Committee | `committee_terms`, `committee_positions`, `committee_assignments` | Historical committee terms and member-to-position assignments |
| Notices | `notices` | Bilingual announcement content, draft/published/archived workflow, pin and expiry |
| Events | `events` | Bilingual event details, venue, timing, registration window and cover media |
| Sports | `sports`, `sports_seasons`, `sports_teams`, `sports_season_teams`, `sports_team_members`, `sports_fixtures` | Extensible sports catalogue, seasons, participants, club rosters, schedule and approved results |
| Gallery | `gallery_albums`, `gallery_items` | Albums and published media items optionally linked to an event |

Important relationships:

- A member portrait, event cover, team logo, album cover and gallery item all reference `media_assets`.
- Committee assignments connect one member, one position and one committee term.
- Sports fixtures connect a season to home and away teams. Team rosters connect club members to a team.
- A gallery item can be associated with an event.
- Author, editor and result-approver fields reference `users.id`; deleting a user does not delete authored content.

## Privacy and publication rules

These rules must be enforced in server queries and mutations, not only in the UI:

1. Member `phone`, `email` and `address` are private fields. Public read models must use explicit column selection and must never return those fields. Members default to `status=pending` and `visibility=private`.
2. Public member reads may include only active members with `visibility=summary` or `visibility=public`. A summary profile should expose only the approved display fields.
3. Notices and events are public only when `status=published` and `publishedAt` is not in the future. Notices with an expired `expiresAt` must be hidden.
4. Gallery items and albums are public only when both relevant publication states allow it. Storage URLs should be resolved by the storage adapter; do not expose private object keys or bucket credentials.
5. Sports schedules must be read from active/completed seasons. Scores and standings must use only fixtures with `status=completed` and `resultStatus=approved`. Standings are derived from fixtures and the season's points rules; do not accept a client-supplied table position.
6. Every update/publish/archive/result-approval operation must be authorized server-side. Result approval must record `approvedBy` and `approvedAt`.

The current `users.role` enum remains `user/admin`. Owner, Editor, Sports Manager and Community Moderator permissions need a separately reviewed role migration and strict authorization middleware before the related write procedures are exposed.

## Validation responsibilities

Drizzle defines relational shape and foreign keys. The future service layer must additionally validate:

- At least one usable bilingual name for a member, notice, event, team, sport or album.
- Unique/normalized slugs before insert or update.
- Date ordering: end after start; registration close after open; committee end after start.
- A fixture cannot play a team against itself; both teams must be registered for the selected season and belong to the same sport.
- Scores and jersey numbers cannot be negative.
- A fixture result can be approved only after the match is completed and both scores are present.
- Published content requires its required title/body or title/description fields.
- Uploaded media type, byte size, dimensions and checksum must be verified by the API/storage adapter, not trusted from browser metadata.

## Suggested server module boundaries

Create these as separate server-only modules as API work proceeds:

- `server/modules/members/`: member profile service, privacy-safe public projections, committee read models.
- `server/modules/notices/`: draft editing, scheduled publishing, expiry and archive.
- `server/modules/events/`: calendar queries and event publication.
- `server/modules/sports/`: team rosters, fixtures, result approval and derived standings.
- `server/modules/gallery/`: album/item lifecycle and media-storage adapter calls.

Keep tRPC procedures thin: parse/validate input, enforce the relevant permission, call the domain service, and return a deliberately shaped response. Do not add public CRUD endpoints for private member or draft content.

## Migration and release status

This change updates the Drizzle schema only. It does **not** generate or execute a migration, alter a database, deploy the Express server, or enable Admin CRUD.

Before migration:

1. Provision a non-production MySQL database.
2. Take and verify a restorable backup of any existing database.
3. Set `DATABASE_URL` only in the local/server environment, never in the repository or Vite public variables.
4. Run `pnpm exec drizzle-kit generate` and inspect the generated SQL and snapshot.
5. Apply the migration to the development database with `pnpm exec drizzle-kit migrate`.
6. Run schema, repository, privacy-projection and authorization tests.
7. Repeat the reviewed migration against production only after a separate deployment approval.

Do not use `pnpm db:push` against production as a substitute for a reviewed migration. The current `vercel.json` still publishes static assets only; API hosting and frontend-to-API routing remain separate deployment work.
