export type CategoryId = 'philosophy' | 'catholic-truth';

export interface PlaceholderCard {
  icon: string;
  title: string;
  text: string;
  linkLabel: string;
}

export interface Category {
  id: CategoryId;
  title: string;
  imageLabel: string;
  badge: string;
  href: string;
  pageTitle: string;
  metaDescription: string;
  heroText: string;
  icon: string;
  heroBackground: string;
  titleLine1: string;
  titleAccent: string;
  titleRest: string;
  ctaTitle: string;
  ctaText: string;
  placeholders: PlaceholderCard[];
}

export const categories: Record<CategoryId, Category> = {
  philosophy: {
    id: 'philosophy',
    title: 'Philosophy & Reason',
    imageLabel: 'Philosophy & Reason',
    badge: 'Philosophy',
    href: '/philosophy.html',
    pageTitle: 'Philosophy & Reason | Pillar & Pew',
    metaDescription:
      'Deep dives into classical thought and modern applications of philosophy at Pillar & Pew.',
    heroText:
      'Deep dives into classical thought, natural law, metaphysics, and their applications to the modern world.',
    icon: 'book-open',
    heroBackground: 'linear-gradient(135deg, #000 0%, #1a0a0a 50%, #2d0d1a 100%)',
    titleLine1: 'Philosophy',
    titleAccent: '&',
    titleRest: ' Reason',
    ctaTitle: 'Have Something to Say?',
    ctaText: "Rigorous thinking presented accessibly. That's what we publish.",
    placeholders: [],
  },
  'catholic-truth': {
    id: 'catholic-truth',
    title: 'Catholic Truth',
    imageLabel: 'Catholic Truth',
    badge: 'Catholic Truth',
    href: '/catholic-truth.html',
    pageTitle: 'Catholic Truth | Pillar & Pew',
    metaDescription:
      'Unapologetic defense of the Faith. Catholic apologetics, theology, and spiritual writing at Pillar & Pew.',
    heroText:
      'Unapologetic defense of the Faith. Apologetics, theology, and principled engagement with modern heresies.',
    icon: 'heart',
    heroBackground: 'linear-gradient(135deg, #0a0a1a 0%, #0d0a2d 50%, #1a0a0a 100%)',
    titleLine1: 'Catholic',
    titleAccent: 'Truth',
    titleRest: '',
    ctaTitle: 'Defend the Faith',
    ctaText:
      'Catholic and Orthodox voices who know their theology — and can write. Submit your work.',
    placeholders: [
      {
        icon: 'plus-circle',
        title: 'First Article Coming Soon',
        text: 'Submit your theological work',
        linkLabel: 'View Guidelines →',
      },
      {
        icon: 'edit-3',
        title: 'Write for Us',
        text: 'Apologetics, Church history, spiritual writing',
        linkLabel: 'Submit →',
      },
      {
        icon: 'feather',
        title: 'Orthodoxy Without Dryness',
        text: "That's what we publish here",
        linkLabel: 'Learn More →',
      },
    ],
  },
};

export const categoryOrder: CategoryId[] = ['philosophy', 'catholic-truth'];
