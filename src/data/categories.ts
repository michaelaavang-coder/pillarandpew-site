export type CategoryId = 'philosophy' | 'catholic-truth' | 'guns-gear' | 'hot-takes';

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
  'guns-gear': {
    id: 'guns-gear',
    title: 'Guns, Gear & Shooting Sports',
    imageLabel: 'Guns & Gear',
    badge: 'Shooting Sports',
    href: '/guns-gear.html',
    pageTitle: 'Guns, Gear & Shooting Sports | Pillar & Pew',
    metaDescription: 'Practical takes on firearms, gear, and shooting sports at Pillar & Pew.',
    heroText: 'Practical reviews, training advice, range reports, and hot takes on firearms culture.',
    icon: 'crosshair',
    heroBackground: 'linear-gradient(135deg, #0a0a0a 0%, #1a1200 50%, #0d0a00 100%)',
    titleLine1: 'Guns, Gear',
    titleAccent: '&',
    titleRest: ' Shooting Sports',
    ctaTitle: 'Know Your Guns?',
    ctaText: 'Technical expertise welcome — but write for engaged enthusiasts, not just operators.',
    placeholders: [
      {
        icon: 'plus-circle',
        title: 'More Articles Coming',
        text: 'Range reports, gear reviews & hot takes',
        linkLabel: 'View Guidelines →',
      },
      {
        icon: 'edit-3',
        title: 'Write for Us',
        text: 'Practical expertise from the range',
        linkLabel: 'Submit →',
      },
    ],
  },
  'hot-takes': {
    id: 'hot-takes',
    title: 'Hot Takes & Culture',
    imageLabel: 'Hot Takes & Culture',
    badge: 'Culture',
    href: '/hot-takes-culture.html',
    pageTitle: 'Hot Takes & Culture | Pillar & Pew',
    metaDescription: 'Bold commentary on current events, culture, media, and politics at Pillar & Pew.',
    heroText:
      'Sharp analysis of current events, media critique, and principled takes on politics and society. No NPC energy allowed.',
    icon: 'zap',
    heroBackground: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a00 50%, #2d1800 100%)',
    titleLine1: 'Hot Takes',
    titleAccent: '&',
    titleRest: ' Culture',
    ctaTitle: "Don't Sound Like an NPC",
    ctaText:
      'Original insight is valued over rehashing mainstream talking points. Have something real to say? We want it.',
    placeholders: [
      {
        icon: 'plus-circle',
        title: 'First Take Coming Soon',
        text: 'Original insight over talking points',
        linkLabel: 'View Guidelines →',
      },
      {
        icon: 'edit-3',
        title: 'Have a Take?',
        text: "Make an argument. Don't bury the lead.",
        linkLabel: 'Submit →',
      },
      {
        icon: 'trending-up',
        title: 'Cultural Commentary',
        text: 'Media, politics, society — with a point of view',
        linkLabel: 'Learn More →',
      },
    ],
  },
};

export const categoryOrder: CategoryId[] = [
  'philosophy',
  'catholic-truth',
  'guns-gear',
  'hot-takes',
];
