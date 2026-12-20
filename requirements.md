# Product Requirements — POWJAN Club Website

## Goal

Create a distinctive, responsive official-style website for POWJAN Somaj Kallyan Krira Jubo Sangha, a local community and sports club. The experience should feel richer than a generic club template and put neighborhood service alongside sport.

## Required features

1. Switch between Bangla and English from the main navigation; present Bangla content as a first-class layout.
2. Memorable homepage with the club name, identity, message, and clear next actions.
3. Club introduction and history section.
4. Sports and social/community activity overview.
5. Events and notices listing, with useful category filtering.
6. Team/player and achievement showcase.
7. Photo/activity gallery.
8. Contact/location section.
9. Responsive, keyboard-usable navigation and clear mobile presentation.

## Truth and content boundaries

- Do not invent a precise founding year, location/address, phone, social handle, officers, player identities, match score, trophy, fixture date, or club statistic.
- Use clearly provisional sample event/activity content where needed to make the design tangible, and label generated imagery as representative. Replace with verified club content before public launch.
- For unknown contact/location values, show an obvious “add confirmed details” placeholder, not a false map or invented link.
- Do not implement membership intake, account login, or server-backed forms until requested and their data handling details are known.

## Platform constraints

- Static React/Vite frontend for the current scope; server and database stay disabled.
- The verified production URL is `https://powjan-somaj-kollyan-krira-jubo-san.vercel.app/`; use it for canonical, social-sharing, and sitemap URLs.


## Added product direction (user-provided)

- Official Bengali name: **পৌজান সমাজ কল্যাণ ক্রীড়া যুব সংঘ**. In English, transliterate the local name as **Powjan** (not POWJAN or Pojan).
- Link the official club Facebook group: https://www.facebook.com/share/g/1GX3j5CGCy/ .
- Link Powjan TV separately as a local resident's page; it is **not** the club's page: https://www.facebook.com/share/1cnGVDbbAq/ .
- Provide a dedicated, bilingual sports rankings view for football, cricket, badminton, and other sports, accessible from desktop and the persistent mobile navigation. Sport-specific table columns and empty states are shown, but no teams, players, positions, or results are invented. Await the club's confirmed participants, results, and scoring rules before publishing standings.
- Contact details, logo, and more photos will be provided later.
- Use **Powjan** as the short website/brand name, with the official Bengali club name as its subtitle; keep the longer English transliteration in explanatory copy and metadata where useful.
- On phones, present the site as focused sections with persistent section navigation rather than one long page; keep the full editorial landing-page layout on larger screens.
- Group the actual photos by their filenames/content: tournament-ground photos together and the older team photo in a separate archive/team group. Do not imply unverified event names or dates.
