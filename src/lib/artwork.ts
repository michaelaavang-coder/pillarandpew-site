import type { CategoryId } from '../data/categories';

export interface Artwork {
  src: string;
  alt: string;
}

export const pillarArtwork: Record<CategoryId, Artwork> = {
  philosophy: {
    src: '/images/pillar-philosophy.svg',
    alt: 'Gold-line engraving of a column, an open book, and a small constellation',
  },
  culture: {
    src: '/images/pillar-culture.svg',
    alt: 'Gold-line engraving of a classical arcade beneath a crescent moon',
  },
  mysticism: {
    src: '/images/pillar-mysticism.svg',
    alt: 'A rose window and candle flame drawn in antique gold on a twilight field',
  },
  tradition: {
    src: '/images/pillar-tradition.svg',
    alt: 'A gothic arch and small anchor engraved in antique gold line',
  },
};

export const articleArtwork: Record<string, Artwork> = {
  'aquinas-natural-law-2026': {
    src: '/images/aquinas.svg',
    alt: 'A branching tree in gold line, like a diagram of natural law, on a midnight field',
  },
  'limits-of-liberal-democracy': {
    src: '/images/liberal-democracy.svg',
    alt: 'A classical temple front with a cracked pediment under a field of stars',
  },
  'the-juridical-animal': {
    src: '/images/artificial-body.svg',
    alt: 'A classical torso, half contour and half measured grid',
  },
  'theologians-of-the-future': {
    src: '/images/theologians.svg',
    alt: 'An armillary sphere and star chart above the lines of a manuscript',
  },
};

export const essentiallyHumanArt: Artwork = {
  src: '/images/essentially-human.svg',
  alt: 'A classical profile facing a faint geometric lattice',
};

export function artworkForArticle(id: string, category: CategoryId): Artwork {
  return articleArtwork[id] ?? pillarArtwork[category];
}
