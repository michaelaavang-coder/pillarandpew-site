# Pillar & Pew

Static site for [pillarandpew.com](https://pillarandpew.com). Astro builds plain `.html` files, so the existing URLs stay put (`/index.html`, `/philosophy.html`, `/articles/….html`, and the rest). Essays live in Markdown. The header, footer, navigation, and CSS come from one layout.

## Add or edit an essay

1. Create `src/content/articles/your-essay-slug.md`. The filename is the URL: `/articles/your-essay-slug.html`.
2. Start with this frontmatter, then write Markdown.

```md
---
title: "A New Essay"
date: 2026-12-18
category: philosophy
excerpt: "One or two sentences for cards, search, and the RSS feed."
readTime: "6 min read"
featured: true
commentsEnabled: true
author: "Your Name"
subtitle: "Optional deck under the title."
icon: book-open
---

Opening paragraph.

## A section

A claim that needs a note.[^1]

[^1]: The citation.
```

`category` is `philosophy`, `culture`, `mysticism`, or `tradition`. That choice places the essay on the matching pillar page. `featured: true` also puts it on the homepage. `commentsEnabled: true` turns on the existing Google Apps Script comment form. `icon` is a [Feather](https://feathericons.com/) name.

Optional `socialImage` overrides the generated Open Graph card. Optional `socialDescription` overrides `excerpt` in share previews.

Set `draft: true` to keep an essay out of the build. Optional `paymentLink` is a Stripe Payment Link (`https://buy.stripe.com/…`) for that essay only. A site-wide link can live in `stripePaymentLink` inside `src/config.ts`; leave it empty until checkout is ready.

Tables, footnotes, and emphasis are normal Markdown. The older essays keep a few HTML blocks (the footnote tooltips in *The Limits of Liberal Democracy* and the callout in *The Artificial Body*). New essays do not need that.

`essentially-human.html` stays at that exact URL. It is a standalone page in `src/pages/`, not part of the essay collection.

## Run locally

Requires Node 20 or newer.

```bash
npm install
npm run dev
```

The dev server prints a local URL. Production output:

```bash
npm run build
npm run preview
```

`npm run build` writes `dist/`. Before Astro builds, `scripts/generate-social.mjs` draws Open Graph cards (`/social/<slug>-og.png`, `/social/site-og.png`) and Instagram Story cards (`/social/<slug>-story.png`) with locally bundled fonts. `npm run verify` checks that every expected page, the social images, the sitemap, `rss.xml`, and `robots.txt` are present and that internal `.html` links resolve.

## Hostinger auto-deploy

The site is static. Hostinger should publish the contents of `dist/`, not the repository root. GitHub Actions already builds the site on every pull request and on every push to `main` (`.github/workflows/ci.yml`). The upload step runs only on `main`, and it does nothing until these repository secrets exist, so CI stays green before Hostinger is connected.

In the GitHub repo: **Settings → Secrets and variables → Actions → New repository secret**.

| Secret | Value |
| --- | --- |
| `HOSTINGER_FTP_HOST` | FTP/SFTP hostname from hPanel → Files → FTP Accounts |
| `HOSTINGER_FTP_USERNAME` | FTP username |
| `HOSTINGER_FTP_PASSWORD` | FTP password |
| `HOSTINGER_FTP_REMOTE_DIR` | Optional. Defaults to `public_html` |
| `HOSTINGER_FTP_PROTOCOL` | Optional. `ftps` (default) or `sftp` |
| `HOSTINGER_FTP_PORT` | Optional. `21` for FTPS, or Hostinger’s SFTP port (often `65002`) |
| `CONTACT_EMAIL` | Address that receives the contact and submission forms. The deploy job writes it into `dist/api/config.php` only. Do not commit it. |

After the secrets are saved, a push to `main` builds `dist/` and mirrors it to that directory. The mirror does not delete other files already on the server. Confirm the remote directory is the site’s document root before the first upload.

hPanel’s own Git deployment is a separate option if you would rather have Hostinger pull the repo. Point it at `main` and set the output directory to `dist` only if the panel runs `npm run build`. Otherwise keep using this workflow, which builds first and uploads the finished files.
