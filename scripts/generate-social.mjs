/**
 * Build-time social cards for Pillar & Pew.
 *
 * Writes:
 *   public/social/site-og.png
 *   public/social/<slug>-og.png
 *   public/social/<slug>-story.png
 *
 * Fonts come from npm packages so GitHub Actions never fetches Google Fonts.
 * Artwork is the same SVG used on the site, rasterized locally with Sharp.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const articlesDir = path.join(root, 'src/content/articles');
const imagesDir = path.join(root, 'public/images');
const outDir = path.join(root, 'public/social');

const OG = { width: 1200, height: 630 };
const STORY = { width: 1080, height: 1920 };

const palette = {
  obsidian: '#141218',
  parchment: '#f7f3eb',
  gold: '#c5a059',
  goldSoft: '#e4c98a',
  oxblood: '#8b1e2d',
  muted: '#d9d0c4',
  ink: '#1e1a17',
};

const articleArtwork = {
  'aquinas-natural-law-2026': 'aquinas.svg',
  'limits-of-liberal-democracy': 'liberal-democracy.svg',
  'the-juridical-animal': 'artificial-body.svg',
  'theologians-of-the-future': 'theologians.svg',
};

const pillarArtwork = {
  philosophy: 'pillar-philosophy.svg',
  culture: 'pillar-culture.svg',
  mysticism: 'pillar-mysticism.svg',
  tradition: 'pillar-tradition.svg',
};

const categoryLabel = {
  philosophy: 'Philosophy',
  culture: 'Culture',
  mysticism: 'Mysticism',
  tradition: 'Tradition',
};

function fontFile(pkg, file) {
  return fs.readFileSync(path.join(root, 'node_modules', pkg, 'files', file));
}

const fonts = [
  {
    name: 'Cormorant Garamond',
    data: fontFile('@fontsource/cormorant-garamond', 'cormorant-garamond-latin-600-normal.woff'),
    weight: 600,
    style: 'normal',
  },
  {
    name: 'Cormorant Garamond',
    data: fontFile('@fontsource/cormorant-garamond', 'cormorant-garamond-latin-500-italic.woff'),
    weight: 500,
    style: 'italic',
  },
  {
    name: 'Source Serif 4',
    data: fontFile('@fontsource/source-serif-4', 'source-serif-4-latin-400-normal.woff'),
    weight: 400,
    style: 'normal',
  },
  {
    name: 'Source Serif 4',
    data: fontFile('@fontsource/source-serif-4', 'source-serif-4-latin-400-italic.woff'),
    weight: 400,
    style: 'italic',
  },
  {
    name: 'Inter',
    data: fontFile('@fontsource/inter', 'inter-latin-400-normal.woff'),
    weight: 400,
    style: 'normal',
  },
  {
    name: 'Inter',
    data: fontFile('@fontsource/inter', 'inter-latin-500-normal.woff'),
    weight: 500,
    style: 'normal',
  },
];

function h(type, props = {}, ...children) {
  const flat = children.flat(Infinity).filter((child) => child != null && child !== false);
  return {
    type,
    props: {
      ...props,
      children: flat.length === 0 ? undefined : flat.length === 1 ? flat[0] : flat,
    },
  };
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (value === 'true') data[key] = true;
    else if (value === 'false') data[key] = false;
    else data[key] = value;
  }
  return data;
}

function loadArticles() {
  return fs
    .readdirSync(articlesDir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const slug = name.replace(/\.md$/, '');
      const data = parseFrontmatter(fs.readFileSync(path.join(articlesDir, name), 'utf8'));
      return { slug, data };
    })
    .filter((article) => article.data.draft !== true);
}

function artworkFile(slug, category) {
  return articleArtwork[slug] || pillarArtwork[category] || 'pillar-philosophy.svg';
}

async function rasterizeArtwork(filename, width, height) {
  const svg = fs.readFileSync(path.join(imagesDir, filename));
  return sharp(svg, { density: 160 })
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .png()
    .toBuffer();
}

function pngDataUrl(buffer) {
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

async function renderPng(element, size) {
  const svg = await satori(element, { ...size, fonts });
  const rendered = new Resvg(svg, {
    fitTo: { mode: 'width', value: size.width },
    font: { loadSystemFonts: false },
  }).render();
  return rendered.asPng();
}

function titleSize(title, large, medium, small) {
  if (title.length > 42) return small;
  if (title.length > 28) return medium;
  return large;
}

function wordmark(size = 28) {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        fontFamily: 'Cormorant Garamond',
        fontWeight: 600,
        fontSize: size,
        color: palette.parchment,
        letterSpacing: '0.01em',
      },
    },
    'Pillar ',
    h('span', { style: { color: palette.goldSoft, fontStyle: 'italic', fontWeight: 500 } }, '&'),
    ' Pew',
  );
}

function goldRule(width = 72) {
  return h('div', {
    style: {
      width,
      height: 1,
      backgroundColor: palette.gold,
      opacity: 0.9,
    },
  });
}

function ogCard({ kicker, title, subtitle, author, artSrc, footer }) {
  return h(
    'div',
    {
      style: {
        width: OG.width,
        height: OG.height,
        display: 'flex',
        position: 'relative',
        boxSizing: 'border-box',
        backgroundColor: palette.obsidian,
        color: palette.parchment,
        overflow: 'hidden',
      },
    },
    h('img', {
      src: artSrc,
      width: OG.width,
      height: OG.height,
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: OG.width,
        height: OG.height,
        objectFit: 'cover',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: OG.width,
        height: OG.height,
        background:
          'linear-gradient(90deg, rgba(20,18,24,0.92) 0%, rgba(20,18,24,0.78) 46%, rgba(20,18,24,0.42) 100%)',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: OG.width,
        height: OG.height,
        background:
          'linear-gradient(180deg, rgba(20,18,24,0.28) 0%, rgba(20,18,24,0.08) 42%, rgba(20,18,24,0.55) 100%)',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 28,
        left: 28,
        width: OG.width - 56,
        height: OG.height - 56,
        border: '1px solid rgba(197,160,89,0.38)',
      },
    }),
    h(
      'div',
      {
        style: {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: OG.width,
          height: OG.height,
          boxSizing: 'border-box',
          padding: '58px 68px 52px',
        },
      },
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', maxWidth: 860 } },
        wordmark(30),
        h('div', { style: { display: 'flex', marginTop: 18, marginBottom: 22 } }, goldRule(78)),
        kicker &&
          h(
            'div',
            {
              style: {
                display: 'flex',
                fontFamily: 'Inter',
                fontWeight: 500,
                fontSize: 15,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: palette.goldSoft,
                marginBottom: 14,
              },
            },
            kicker,
          ),
        h(
          'div',
          {
            style: {
              fontFamily: 'Cormorant Garamond',
              fontWeight: 600,
              fontSize: titleSize(title, 68, 58, 50),
              lineHeight: 1.05,
              letterSpacing: '-0.015em',
              color: palette.parchment,
            },
          },
          title,
        ),
        subtitle &&
          h(
            'div',
            {
              style: {
                marginTop: 16,
                fontFamily: 'Source Serif 4',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 26,
                lineHeight: 1.35,
                color: palette.goldSoft,
                maxWidth: 820,
              },
            },
            subtitle,
          ),
      ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              width: '100%',
            },
          },
          h(
            'div',
            {
              style: {
                display: 'flex',
                fontFamily: 'Inter',
                fontWeight: 500,
                fontSize: 18,
                letterSpacing: '0.04em',
                color: palette.muted,
              },
            },
            author || 'Pillar & Pew',
          ),
          h(
            'div',
            {
              style: {
                display: 'flex',
                fontFamily: 'Inter',
                fontWeight: 500,
                fontSize: 15,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: palette.goldSoft,
              },
            },
            footer,
          ),
        ),
    ),
  );
}

function storyCard({ kicker, title, subtitle, author, artSrc }) {
  return h(
    'div',
    {
      style: {
        width: STORY.width,
        height: STORY.height,
        display: 'flex',
        position: 'relative',
        backgroundColor: palette.obsidian,
        color: palette.parchment,
        overflow: 'hidden',
      },
    },
    // Artwork lives only in the header band, then dissolves into the reading field.
    h('img', {
      src: artSrc,
      width: STORY.width,
      height: 860,
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: STORY.width,
        height: 860,
        objectFit: 'cover',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: STORY.width,
        height: 860,
        background:
          'linear-gradient(180deg, rgba(20,18,24,0.55) 0%, rgba(20,18,24,0.42) 28%, rgba(20,18,24,0.78) 68%, #141218 100%)',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 620,
        left: 0,
        width: STORY.width,
        height: STORY.height - 620,
        backgroundColor: palette.obsidian,
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        top: 36,
        left: 36,
        width: STORY.width - 72,
        height: STORY.height - 72,
        border: '1px solid rgba(197,160,89,0.28)',
      },
    }),
    // Compact editorial header, below the Instagram header safe zone.
    h(
      'div',
      {
        style: {
          position: 'absolute',
          top: 268,
          left: 88,
          width: STORY.width - 176,
          display: 'flex',
          flexDirection: 'column',
        },
      },
      wordmark(34),
      h('div', { style: { display: 'flex', marginTop: 18, marginBottom: 20 } }, goldRule(64)),
      kicker &&
        h(
          'div',
          {
            style: {
              display: 'flex',
              fontFamily: 'Inter',
              fontWeight: 500,
              fontSize: 18,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: palette.goldSoft,
              marginBottom: 16,
            },
          },
          kicker,
        ),
      h(
        'div',
        {
          style: {
            fontFamily: 'Cormorant Garamond',
            fontWeight: 600,
            fontSize: titleSize(title, 64, 56, 48),
            lineHeight: 1.06,
            letterSpacing: '-0.015em',
            color: palette.parchment,
          },
        },
        title,
      ),
      subtitle &&
        h(
          'div',
          {
            style: {
              marginTop: 14,
              fontFamily: 'Source Serif 4',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 26,
              lineHeight: 1.35,
              color: palette.goldSoft,
            },
          },
          subtitle,
        ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            marginTop: 18,
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: 18,
            letterSpacing: '0.04em',
            color: palette.muted,
          },
        },
        author || 'Pillar & Pew',
      ),
    ),
    // Quiet reading field: even, low-contrast, empty of ornament so a Story quote can sit on top.
    h('div', {
      style: {
        position: 'absolute',
        top: 708,
        left: 72,
        width: STORY.width - 144,
        height: 1,
        backgroundColor: 'rgba(197,160,89,0.22)',
      },
    }),
  );
}

async function writePng(filename, buffer) {
  const dest = path.join(outDir, filename);
  fs.writeFileSync(dest, buffer);
  const meta = await sharp(buffer).metadata();
  console.log(`Wrote ${path.relative(root, dest)} (${meta.width}×${meta.height})`);
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  const siteArt = pngDataUrl(await rasterizeArtwork('pillar-philosophy.svg', OG.width, OG.height));
  const siteOg = await renderPng(
    ogCard({
      kicker: 'A contemplative journal',
      title: 'Pillar & Pew',
      subtitle: 'Philosophy, Culture, Mysticism, and Tradition',
      author: 'Serious ideas without the academic theatre.',
      artSrc: siteArt,
      footer: 'pillarandpew.com',
    }),
    OG,
  );
  await writePng('site-og.png', siteOg);

  for (const article of loadArticles()) {
    const { slug, data } = article;
    const artName = artworkFile(slug, data.category);
    const kicker = categoryLabel[data.category] || data.badge || '';
    const ogArt = pngDataUrl(await rasterizeArtwork(artName, OG.width, OG.height));
    const storyArt = pngDataUrl(await rasterizeArtwork(artName, STORY.width, 860));

    const og = await renderPng(
      ogCard({
        kicker,
        title: data.title,
        subtitle: data.subtitle,
        author: data.author,
        artSrc: ogArt,
        footer: 'pillarandpew.com',
      }),
      OG,
    );
    await writePng(`${slug}-og.png`, og);

    const story = await renderPng(
      storyCard({
        kicker,
        title: data.title,
        subtitle: data.subtitle,
        author: data.author,
        artSrc: storyArt,
      }),
      STORY,
    );
    await writePng(`${slug}-story.png`, story);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
