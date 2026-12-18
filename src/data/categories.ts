export type CategoryId = 'philosophy' | 'culture' | 'mysticism' | 'tradition';

export interface Category {
  id: CategoryId;
  title: string;
  imageLabel: string;
  badge: string;
  href: string;
  pageTitle: string;
  metaDescription: string;
  heroText: string;
  blurb: string;
  emptyText: string;
  icon: string;
  heroBackground: string;
  titleLine1: string;
  titleAccent: string;
  titleRest: string;
  ctaTitle: string;
  ctaText: string;
}

export const categories: Record<CategoryId, Category> = {
  philosophy: {
    id: 'philosophy',
    title: 'Philosophy',
    imageLabel: 'Philosophy',
    badge: 'Philosophy',
    href: '/philosophy.html',
    pageTitle: 'Philosophy | Pillar & Pew',
    metaDescription:
      'Essays on being, knowledge, and the good, read with the classical tradition at Pillar & Pew.',
    heroText:
      'Questions of being, knowledge, and the good, read with Aristotle, Augustine, and Aquinas and brought to bear on the present.',
    blurb: 'Reason in the service of truth: being, the good, and how to live.',
    emptyText: 'Essays on metaphysics, ethics, and natural law will be published here.',
    icon: 'book-open',
    heroBackground: 'linear-gradient(135deg, #000 0%, #1a0a0a 50%, #2d0d1a 100%)',
    titleLine1: 'Philosophy',
    titleAccent: '',
    titleRest: '',
    ctaTitle: 'Have Something to Say?',
    ctaText: 'Rigorous thinking presented accessibly. That is what we publish.',
  },
  culture: {
    id: 'culture',
    title: 'Culture',
    imageLabel: 'Culture',
    badge: 'Culture',
    href: '/culture.html',
    pageTitle: 'Culture | Pillar & Pew',
    metaDescription:
      'Essays on governance, justice, the common good, and what enduring works reveal about human life.',
    heroText:
      'Governance, justice, and the common good, together with the literature and arts that still show us what human beings are.',
    blurb: 'The common good, great letters, and what enduring works reveal.',
    emptyText: 'Essays on political order, literature, and the arts will be published here.',
    icon: 'globe',
    heroBackground: 'linear-gradient(135deg, #0a0a0a 0%, #12100a 50%, #1a1208 100%)',
    titleLine1: 'Culture',
    titleAccent: '',
    titleRest: '',
    ctaTitle: 'Write on the Common Good',
    ctaText: 'Governance, justice, literature, and the arts. If the piece has a real argument, send it.',
  },
  mysticism: {
    id: 'mysticism',
    title: 'Mysticism',
    imageLabel: 'Mysticism',
    badge: 'Mysticism',
    href: '/mysticism.html',
    pageTitle: 'Mysticism | Pillar & Pew',
    metaDescription:
      'Essays on prayer, contemplation, and the knowledge of God that comes by love at Pillar & Pew.',
    heroText:
      'Prayer, contemplation, and the knowledge of God that comes by love rather than by argument alone.',
    blurb: 'Prayer and the knowledge of God that comes by love.',
    emptyText: 'Essays on prayer, the mystics, and the interior life of the Church are on the way.',
    icon: 'sun',
    heroBackground: 'linear-gradient(135deg, #0a0a1a 0%, #0d0a2d 50%, #1a0a0a 100%)',
    titleLine1: 'Mysticism',
    titleAccent: '',
    titleRest: '',
    ctaTitle: 'Write from Prayer',
    ctaText: 'The interior life, written with clarity. Submit work that has been lived, not only quoted.',
  },
  tradition: {
    id: 'tradition',
    title: 'Tradition',
    imageLabel: 'Tradition',
    badge: 'Tradition',
    href: '/tradition.html',
    pageTitle: 'Tradition | Pillar & Pew',
    metaDescription:
      'Essays on Scripture, the Fathers, the liturgy, and the teaching handed on in the Church at Pillar & Pew.',
    heroText:
      'What has been handed on: Scripture, the Fathers, the liturgy, and the teaching of the Church.',
    blurb: 'The faith received: Scripture, the Fathers, and the liturgy.',
    emptyText: 'Essays on Scripture, the Fathers, the liturgy, and doctrine will be published here.',
    icon: 'anchor',
    heroBackground: 'linear-gradient(135deg, #0a0a0a 0%, #14080c 50%, #1a0a0a 100%)',
    titleLine1: 'Tradition',
    titleAccent: '',
    titleRest: '',
    ctaTitle: 'Hand Something On',
    ctaText: 'Doctrine and history, received rather than invented. If you can write that way, send the piece.',
  },
};

export const categoryOrder: CategoryId[] = ['philosophy', 'culture', 'mysticism', 'tradition'];
