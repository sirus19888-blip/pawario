# Da Nang Guide

A travel companion for Da Nang, Vietnam, built around the first hour after
landing: get online, get out of the airport without being overcharged, and know
what the ride should cost before agreeing to anything.

Four languages, English as the primary: **English · 简体中文 · 한국어 · Русский**.

Responsive for phone, tablet and desktop, installable as a PWA, and it keeps
working with no signal once loaded — which is the point, because the traveller
who needs the fare table is usually the one who does not yet have data.

Live at https://sirus19888-blip.github.io/pawario/

**Why these four languages, and where the money is:** see
[`docs/RESEARCH.md`](docs/RESEARCH.md).

## Running it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build into dist/
npm run typecheck
```

Deployment is automatic: pushing to `main` builds and publishes to GitHub Pages
via `.github/workflows/deploy.yml`.

## Configuring the partner links

Every outbound booking link is built from a single file,
[`src/config/affiliates.ts`](src/config/affiliates.ts). Drop your ids in and the
whole app becomes tracked; leave them empty and the links still work, just
untagged. Nothing else needs editing.

```ts
twelveGo: { id: 'YOUR_ID', param: 'z' },
saily:    { id: 'YOUR_ID', param: 'ref' },
agoda:    { id: 'YOUR_ID', param: 'cid' },
```

The affiliate disclosure appears automatically as soon as any id is set.

## Photos and licensing

The app ships with original vector artwork for every place — drawn for this
project, so there is no third-party licence to honour and nothing that can be
withdrawn.

To use real photography instead:

```bash
npm run fetch-photos
```

This pulls images from Wikimedia Commons and **only accepts licences that permit
commercial use and derivatives** — CC0, public domain, CC BY and CC BY-SA.
CC BY-NC, CC BY-ND and anything without a machine-readable licence are skipped
rather than guessed at. Author, licence name and the link back to the Commons
file page all come from the Commons API itself and are written into
`src/data/photos.generated.json`, which the app renders as a visible credit on
every photo. Attribution is never typed by hand, so it cannot drift from what
the licence actually requires.

Photo files themselves are gitignored; the manifest is committed, because that
is the attribution record.

> The script needs outbound access to `commons.wikimedia.org` and
> `upload.wikimedia.org`. If your network blocks them it exits without changing
> anything and the app keeps using its own artwork.

To hand-pick better shots than the script finds, [`docs/PHOTOS.md`](docs/PHOTOS.md)
specifies exactly what image each place needs — composition, crop safety, search
terms — and how to drop them in manually.

## How the content is kept honest

Every price, fee, phone number and opening time in the app points at an entry in
[`src/data/sources.ts`](src/data/sources.ts) carrying a URL and the date it was
last verified. Both are rendered under the relevant card, so a traveller can see
where a number came from and how old it is. A fact that cannot name a source
does not ship.

Prices were verified **29 July 2026**. When you re-check one, bump its `checked`
date and the UI updates itself.

## Layout

```
src/
  config/affiliates.ts     all partner ids and link builders
  data/                    places, routes, eSIM plans, essentials, sources
  i18n/                    UI strings — en is the source of truth, others typed against it
  components/              nav, cards, artwork, shared bits
  pages/                   home, arrival, transport, places, essentials
  lib/router.ts            hash routing (GitHub Pages cannot rewrite paths)
scripts/fetch-photos.mjs   Commons fetcher with licence filtering
docs/RESEARCH.md           market research and monetisation analysis
```

Content strings live with their data (`Localised` bundles keyed by language),
UI chrome lives in `src/i18n/`. Adding a language means adding one file in
`src/i18n/`, one entry in `src/i18n/types.ts`, and one key per `Localised`
bundle — TypeScript will list every place you missed.
