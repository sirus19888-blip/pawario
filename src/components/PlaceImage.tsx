import { useState } from 'react';
import { PlaceArt } from './PlaceArt';
import { getPhoto } from '../data/photos';
import type { Place } from '../data/places';
import { useI18n } from '../i18n';

interface Props {
  place: Place;
  className?: string;
  /** Hero images load eagerly; cards below the fold do not. */
  eager?: boolean;
}

/**
 * Shows the licensed photo for a place when one has been fetched, and the
 * project's own artwork otherwise. Whenever a real photo is shown its author
 * and licence are rendered with it — that credit is not optional decoration,
 * it is the condition the CC licences are granted under.
 */
export function PlaceImage({ place, className, eager }: Props) {
  const { t, tr } = useI18n();
  const photo = getPhoto(place.id);
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div className={`media ${className ?? ''}`}>
        <PlaceArt art={place.art} className="media-art" />
        <span className="media-badge">{t.places.illustration}</span>
      </div>
    );
  }

  return (
    <figure className={`media ${className ?? ''}`}>
      <img
        src={`${import.meta.env.BASE_URL}${photo.file}`}
        alt={tr(place.name)}
        width={photo.width ?? undefined}
        height={photo.height ?? undefined}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
        onError={() => setFailed(true)}
      />
      <figcaption className="media-credit">
        {t.places.photoCredit}:{' '}
        <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">
          {photo.author}
        </a>{' '}
        ·{' '}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
          {photo.license}
        </a>
      </figcaption>
    </figure>
  );
}
