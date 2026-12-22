# Architecture & Design — POWJAN Club Website

## Product architecture

A responsive public-facing bilingual (Bangla/English) website for Powjan Somaj Kallyan Krira Jubo Sangha, built in the initialized React + Vite + TypeScript web project. The current request needs no sign-in, database, or server-backed submissions; the site remains a static frontend. Language selection is client-side. Desktop keeps the editorial home page with separate Club, Rankings, Village Info, and Contact destinations; phone layouts show one focused destination at a time through a persistent five-item bottom navigation. The sports rankings view offers client-side tabs for football, cricket, badminton, and other sports, with sport-specific column headers and a clear empty state. It contains no fabricated teams, players, positions, or results; administrative editing and persistence wait until the club confirms data and requests that capability. Contact actions use only details later confirmed by the club; unknown phone, address, history dates, match results, member names, and statistics must not be fabricated.

The home update list has client-side category filters and clearly labeled illustrative samples until confirmed notices or event details are supplied. Club history, committee, player profiles, achievements, donor contacts, and local directories remain explicit verification placeholders. Link only the confirmed official Facebook group as the club channel; identify Powjan TV separately as a local resident's page.

Keep sample/event copy visibly provisional where it supplies illustrative content, and distinguish generated editorial images as representative visuals rather than documentary club photographs. The club should replace these with approved photographs and verified details before public launch.

## Design direction

**Design Movement:** contemporary South Asian sports editorial, grounded in grassroots football culture and community notice-board ephemera.

**Core Principles:** (1) football energy without a generic professional-club template; (2) community benefit is as prominent as sport; (3) Bangla is a first-class reading experience, not a translated afterthought; (4) clear calls to action and honest, editable content.

**Color Philosophy:** deep evergreen and warm ivory evoke the local playing field and paper ephemera; a vivid lime accent gives the interface match-day energy; restrained burnt-orange cues add human warmth. Use high-contrast text and avoid national/team colors being used to imply official affiliation.

**Layout Paradigm:** desktop uses an editorial, asymmetric one-page journey with an oversized sideline hero, scorecard-like panels, announcement strip, and staggered photo cards. On phones, content becomes short, single-section views reached from a fixed bottom dock; the gallery groups tournament scenes separately from the older team photo.

**Signature Elements:** a hand-drawn pitch-line motif; match-ticket/fixture-card details with small numbered indices; a custom shield/ball monogram built from simple geometric strokes.

**Interaction Philosophy:** direct and calm—language toggle stays visible, desktop anchors are clear, phone section changes are one tap away, filters provide instant feedback, and reduced-motion preferences are respected.

**Animation:** restrained entrances and hover lift only; no continuous distracting loops; honor `prefers-reduced-motion`.

**Typography System:** expressive display face for Latin headlines and a readable Bengali family (Hind Siliguri) for Bengali headings/body, with system fallbacks; generous line-height and spacing for Bengali script. Keep tiny labels legible and avoid all-caps-only navigation.

**Brand Essence:** a neighborhood club where sport builds stronger community; **energetic, welcoming, dependable**.

**Brand Voice:** warm, proud, and action-oriented; not corporate or boastful. Example: “মাঠে একসাথে, এলাকায় একসাথে।” / “A stronger neighborhood starts together.” CTA example: “পরের আয়োজন দেখুন” / “See what’s next”.

**Wordmark & Logo:** a compact evergreen shield containing a pitch/ball monogram, paired with a two-line club name; the Latin club name uses bold condensed lettering, with Bangla retained in the lockup.

**Signature Brand Color:** POWJAN Evergreen `#123B2E`.

## Structure and quality

- Main source: `client/src/pages/Home.tsx` and `client/src/index.css`.
- Global shell and language state: `client/src/App.tsx`.
- Static public assets: `client/public/images/`.
- SEO metadata and meaningful no-JS fallback: `client/index.html`; crawler files: `client/public/robots.txt` and `client/public/sitemap.xml`; site route manifest: `client/public/manus-routes.json`.
- Static runtime (`pnpm dev:static`) on port 3000; no API/backend or persistence is required for this phase.
- Validate TypeScript with `pnpm check`, static build with `pnpm build:static`, and inspect the running HTTP response plus `/manus-routes.json`.
