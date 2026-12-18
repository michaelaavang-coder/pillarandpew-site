export type CategoryId = 'philosophy' | 'art' | 'mysticism' | 'tradition';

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
  art: {
    id: 'art',
    title: 'Art',
    imageLabel: 'Art',
    badge: 'Art',
    href: '/art.html',
    pageTitle: 'Art | Pillar & Pew',
    metaDescription:
      'Essays on making, beauty, and the Catholic imagination at Pillar & Pew.',
    heroText:
      'The making of beautiful things, and what beauty discloses. Form, craft, and the Catholic imagination.',
    blurb: 'Beauty, making, and what the Catholic imagination sees.',
    emptyText: 'Essays on form, craft, image, and the Catholic imagination are on the way.',
    icon: 'feather',
    heroBackground: 'linear-gradient(135deg, #0a0a0a 0%, #1a1208 50%, #2d0d1a 100%)',
    titleLine1: 'Art',
    titleAccent: '',
    titleRest: '',
    ctaTitle: 'Write About Making',
    ctaText: 'If you can say what a work is doing, and why it matters, we want to read it.',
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

export const categoryOrder: CategoryId[] = ['philosophy', 'art', 'mysticism', 'tradition'];
