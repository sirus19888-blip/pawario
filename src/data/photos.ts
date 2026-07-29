import generated from './photos.generated.json';

/**
 * Photo manifest.
 *
 * This file is written by `npm run fetch-photos`, which pulls freely-licensed
 * images from Wikimedia Commons and records the licence and author reported by
 * the Commons API itself — attribution is never hand-typed, so it cannot drift
 * from what the licence actually requires.
 *
 * Until the script has been run the manifest is empty and every place falls
 * back to the original artwork in <PlaceArt>. That keeps the app legal by
 * construction: it never ships an image whose licence it cannot cite.
 */

export interface PhotoCredit {
  /** Path under public/, e.g. 'photos/golden-bridge.jpg'. */
  file: string;
  /** Author string exactly as Commons reports it. */
  author: string;
  /** Short licence name, e.g. 'CC BY-SA 4.0'. */
  license: string;
  /** Canonical licence url. */
  licenseUrl: string;
  /** Commons file description page — the required link back. */
  sourceUrl: string;
  /**
   * Intrinsic size, used to reserve layout space. Optional because a manifest
   * written by hand from a credits list does not know it — better to omit the
   * attributes than to invent numbers.
   */
  width?: number;
  height?: number;
  /**
   * CSS object-position, for photos whose subject is not centred — a portrait
   * shot of a tall statue needs '50% 30%' or it crops to the robe. Omitted
   * means centre, which is right for most landscape photos.
   */
  focus?: string;
}

interface Manifest {
  generatedAt: string | null;
  photos: Record<string, PhotoCredit>;
}

const manifest = generated as Manifest;

export function getPhoto(placeId: string): PhotoCredit | undefined {
  return manifest.photos[placeId];
}

export const PHOTOS_GENERATED_AT = manifest.generatedAt;
export const HAS_PHOTOS = Object.keys(manifest.photos).length > 0;
