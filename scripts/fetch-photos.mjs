#!/usr/bin/env node
/**
 * Pull freely-licensed photos for each place from Wikimedia Commons.
 *
 *   npm run fetch-photos
 *
 * For every place it searches Commons, walks the candidates newest-first and
 * takes the first one whose licence is on the allow-list below. Author, licence
 * and the file description page all come straight out of the Commons API's
 * `extmetadata`, so the attribution the app renders is whatever Commons says it
 * must be — nothing here is typed by hand or inferred.
 *
 * A candidate with no machine-readable licence, or one carrying a
 * non-commercial or no-derivatives term, is skipped rather than guessed at.
 *
 * Requires outbound access to commons.wikimedia.org and upload.wikimedia.org.
 * If your network blocks them the script exits non-zero and changes nothing;
 * the app keeps using its own artwork.
 */

import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public', 'photos');
const MANIFEST = join(ROOT, 'src', 'data', 'photos.generated.json');
const API = 'https://commons.wikimedia.org/w/api.php';

// Commons asks every API consumer to identify itself.
const UA = 'DaNangGuide/1.0 (https://github.com/sirus19888-blip/pawario)';

/**
 * Licences we will ship. Everything here permits commercial use and
 * derivative works; attribution is rendered in the UI for all of them.
 * Deliberately excludes CC BY-NC*, CC BY-ND* and "fair use" tags.
 */
const ALLOWED = [
  /^cc0/i,
  /^public domain/i,
  /^pd-/i,
  /^cc[\s-]?by([\s-]?sa)?[\s-]?[1-4](\.\d)?$/i,
];

const LICENSE_URLS = {
  cc0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'cc by 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'cc by-sa 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'cc by-sa 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'cc by 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'cc by-sa 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
};

/**
 * Exact Commons files, when you have already picked one.
 *
 * Paste the file title exactly as it appears on the Commons page, including the
 * "File:" prefix — e.g. 'File:Golden Bridge Ba Na Hills.jpg'. The script then
 * fetches that specific file and reads its author and licence from the API,
 * skipping the search entirely. This is the reliable path: no guessing which
 * image the search meant, and attribution still comes from Commons rather than
 * being transcribed by hand.
 *
 * Anything left empty falls back to the QUERIES search below.
 */
const FILES = {
  'hai-van-pass': 'File:Hai Van Pass ocean view.jpg',
  'my-khe-beach': 'File:My Khe Beach 5.jpg',
  'dragon-bridge': 'File:Dragon Bridge at night (Danang) - DSC02093.JPG',
  'han-market': 'File:Han Market - Da Nang, Vietnam - DSC02375.JPG',

  // The other five places keep their illustration on purpose — a mediocre photo
  // reads worse than deliberate artwork, and a half-cropped one reads worse
  // still. Add an entry here when a shot that actually works turns up:
  //
  //   golden-bridge     the available shot is not the two-hands view, and the
  //                     cable-car station crowds the left of the frame
  //   marble-mountains  too dark to read at card size, and the roof opening
  //                     that makes the light shaft sits at the frame edge
  //   hoi-an            portrait; the content is excellent, so a landscape
  //                     re-crop would promote it immediately
  //   cham-museum       portrait, flat lighting, blown-out white wall
  //   son-tra           portrait, and the foreground is filled with close,
  //                     recognisable faces — a commercial-use problem that
  //                     cropping cannot fix, since the crop keeps them
};

/**
 * Crop focal point, as a CSS object-position value.
 *
 * The layout crops every photo to 16:10, 16:11 and 21:9, centring by default.
 * That is wrong for a portrait shot whose subject is not in the middle — a tall
 * statue centres onto its robe, losing the head. Naming a focal point here
 * keeps the subject in frame at every aspect ratio.
 *
 * Declared in the script rather than typed into the manifest so it survives
 * the next regeneration.
 */
const FOCUS = {
  // Empty: all four selected photos are landscape with a centred subject, so
  // the default centre crop is correct. Needed the moment a portrait shot is
  // promoted — e.g. 'hoi-an': '50% 58%' to hold the lantern boat rather than
  // the black sky above it.
};

/** Search terms per place id, ordered most- to least-specific. */
const QUERIES = {
  'golden-bridge': ['Cầu Vàng Golden Bridge Ba Na Hills', 'Golden Bridge Da Nang'],
  'marble-mountains': ['Marble Mountains Da Nang', 'Ngũ Hành Sơn'],
  'my-khe-beach': ['My Khe Beach Da Nang', 'Mỹ Khê beach'],
  'dragon-bridge': ['Dragon Bridge Da Nang', 'Cầu Rồng'],
  'son-tra': ['Linh Ung Pagoda Son Tra', 'Lady Buddha Da Nang'],
  'hoi-an': ['Hoi An Ancient Town lanterns', 'Hội An old town'],
  'hai-van-pass': ['Hai Van Pass', 'Đèo Hải Vân'],
  'cham-museum': ['Museum of Cham Sculpture Da Nang', 'Cham sculpture Da Nang'],
  'han-market': ['Han Market Da Nang', 'Chợ Hàn'],
};

async function api(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries({ format: 'json', origin: '*', ...params })) {
    url.searchParams.set(k, String(v));
  }
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Commons API ${res.status} for ${params.gsrsearch ?? params.titles}`);
  return res.json();
}

function plain(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function licenseOk(name) {
  return Boolean(name) && ALLOWED.some((re) => re.test(name.trim()));
}

/** Pulls one named Commons file and reads its licence off the API. */
async function fetchNamedFile(title) {
  const data = await api({
    action: 'query',
    titles: title,
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: 1600,
  });

  const page = Object.values(data?.query?.pages ?? {})[0];
  if (!page || page.missing !== undefined) throw new Error(`no such file on Commons: ${title}`);

  const info = page.imageinfo?.[0];
  const meta = info?.extmetadata;
  if (!info || !meta) throw new Error(`no image info for ${title}`);

  const license = plain(meta.LicenseShortName?.value);
  // A named file is an explicit choice, so an unusable licence is an error the
  // operator needs to see — not something to quietly skip past.
  if (!licenseOk(license)) {
    throw new Error(`licence "${license || 'unknown'}" is not usable for ${title}`);
  }

  return {
    title: page.title,
    downloadUrl: info.thumburl ?? info.url,
    author: plain(meta.Artist?.value) || plain(meta.Credit?.value) || 'Unknown author',
    license,
    licenseUrl:
      plain(meta.LicenseUrl?.value) ||
      LICENSE_URLS[license.toLowerCase()] ||
      'https://commons.wikimedia.org/wiki/Commons:Licensing',
    sourceUrl: info.descriptionurl,
    width: info.thumbwidth ?? info.width,
    height: info.thumbheight ?? info.height,
  };
}

/** Returns the first acceptable candidate for a search term, or null. */
async function findPhoto(term) {
  const data = await api({
    action: 'query',
    generator: 'search',
    gsrsearch: `filetype:bitmap ${term}`,
    gsrnamespace: 6,
    gsrlimit: 25,
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: 1600,
  });

  const pages = Object.values(data?.query?.pages ?? {});
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    const meta = info?.extmetadata;
    if (!info || !meta) continue;

    const license = plain(meta.LicenseShortName?.value);
    if (!licenseOk(license)) continue;

    // Very small originals look bad blown up to a hero image.
    if ((info.width ?? 0) < 1000) continue;

    const author = plain(meta.Artist?.value) || plain(meta.Credit?.value) || 'Unknown author';

    return {
      title: page.title,
      downloadUrl: info.thumburl ?? info.url,
      author,
      license,
      licenseUrl:
        plain(meta.LicenseUrl?.value) ||
        LICENSE_URLS[license.toLowerCase()] ||
        'https://commons.wikimedia.org/wiki/Commons:Licensing',
      sourceUrl: info.descriptionurl,
      width: info.thumbwidth ?? info.width,
      height: info.thumbheight ?? info.height,
    };
  }
  return null;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`download ${res.status} ${url}`);
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const photos = {};
  let failures = 0;

  for (const [placeId, terms] of Object.entries(QUERIES)) {
    let hit = null;

    const named = FILES[placeId];
    if (named) {
      try {
        hit = await fetchNamedFile(named.startsWith('File:') ? named : `File:${named}`);
      } catch (err) {
        console.error(`  ! ${placeId}: ${err.message}`);
        failures++;
        continue;
      }
    }

    for (const term of hit ? [] : terms) {
      try {
        hit = await findPhoto(term);
      } catch (err) {
        console.error(`  ! ${placeId}: ${err.message}`);
        failures++;
        break;
      }
      if (hit) break;
    }

    if (!hit) {
      console.warn(`  – ${placeId}: no acceptably-licensed photo found, keeping illustration`);
      continue;
    }

    const ext = (hit.downloadUrl.match(/\.(jpe?g|png|webp)(?:$|\?)/i)?.[1] ?? 'jpg').toLowerCase();
    const file = `photos/${placeId}.${ext === 'jpeg' ? 'jpg' : ext}`;

    try {
      await download(hit.downloadUrl, join(ROOT, 'public', file));
    } catch (err) {
      console.error(`  ! ${placeId}: ${err.message}`);
      failures++;
      continue;
    }

    photos[placeId] = {
      file,
      author: hit.author,
      license: hit.license,
      licenseUrl: hit.licenseUrl,
      sourceUrl: hit.sourceUrl,
      width: hit.width,
      height: hit.height,
      ...(FOCUS[placeId] ? { focus: FOCUS[placeId] } : {}),
    };
    console.log(`  ✓ ${placeId}: ${hit.license} — ${hit.author}`);
  }

  const found = Object.keys(photos).length;

  // A run that fetched nothing must not overwrite the manifest: doing so would
  // wipe the attribution for photos already on disk from an earlier run, and
  // the app would then show images it can no longer credit.
  if (found === 0) {
    console.error('\nNothing was fetched — manifest left untouched.');
    console.error('If every request failed, check that commons.wikimedia.org and');
    console.error('upload.wikimedia.org are reachable from this network.');
    process.exit(1);
  }

  await writeFile(
    MANIFEST,
    JSON.stringify({ generatedAt: new Date().toISOString(), photos }, null, 2) + '\n',
  );

  console.log(`\n${found}/${Object.keys(QUERIES).length} places have a licensed photo.`);
  console.log(`Manifest written to ${MANIFEST}`);
  if (failures) console.log(`${failures} request(s) failed; those places keep their illustration.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
