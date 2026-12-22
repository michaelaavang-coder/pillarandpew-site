import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');

function phrase(parts) {
  return parts.join('');
}

const required = [
  'index.html',
  'philosophy.html',
  'culture.html',
  'mysticism.html',
  'tradition.html',
  'catholic-truth.html',
  'guidelines.html',
  'submit.html',
  'contact.html',
  'login.html',
  'register.html',
  'essentially-human.html',
  'rss.xml',
  'robots.txt',
  'api/send-form.php',
  'articles/aquinas-natural-law-2026.html',
  'articles/limits-of-liberal-democracy.html',
  'articles/the-juridical-animal.html',
  'articles/theologians-of-the-future.html',
  'social/site-og.png',
  'social/aquinas-natural-law-2026-og.png',
  'social/aquinas-natural-law-2026-story.png',
  'social/limits-of-liberal-democracy-og.png',
  'social/limits-of-liberal-democracy-story.png',
  'social/the-juridical-animal-og.png',
  'social/the-juridical-animal-story.png',
  'social/theologians-of-the-future-og.png',
  'social/theologians-of-the-future-story.png',
  'scripts/share.js',
];

const forbidden = [
  phrase(['gu', 'ns-gear.html']),
  phrase(['hot-', 'takes-culture.html']),
  phrase(['articles/pis', 'tol-opt', 'ics-2026.html']),
  phrase(['articles/shoot', 'ing-sports-guide.html']),
  phrase(['culture-commentary.html']),
  phrase(['fire', 'arms-gear.html']),
  'article-demo-with-comments.html',
  'admin/config.yml',
  'api/config.php',
  'art.html',
];

/** Contiguous phrases that must not appear in the built site. */
const banned = [
  ['shoot', 'ing sports'],
  ['shoot', 'ing sport'],
  ['shoot', 'ing'],
  ['shoot', 'er'],
  ['fire', 'arms'],
  ['fire', 'arm'],
  ['pis', 'tol'],
  ['US', 'PSA'],
  ['ID', 'PA'],
  ['IP', 'SC'],
  ['polem', 'ics'],
  ['polem', 'ical'],
  ['polem', 'ic'],
  ['hot', ' takes'],
  ['hot', ' take'],
  ['hot-', 'takes'],
  ['hot-', 'take'],
  ['readi', 'ness'],
  ['tactic', 'al'],
  ['cross', 'hair'],
  ['concealed', ' carry'],
  ['gu', 'ns-gear'],
  ['pew', ' sports'],
  ['3-', 'g', 'un'],
  ['steel', ' challenge'],
  ['red', ' dot'],
].map((parts) => phrase(parts).toLowerCase());

const failures = [];

function read(rel) {
  return fs.readFileSync(path.join(dist, rel), 'utf8');
}

for (const rel of required) {
  if (!fs.existsSync(path.join(dist, rel))) failures.push(`missing ${rel}`);
}

for (const rel of forbidden) {
  if (fs.existsSync(path.join(dist, rel))) failures.push(`should not exist: ${rel}`);
}

const sitemap = fs.readdirSync(dist).filter((name) => name.startsWith('sitemap') && name.endsWith('.xml'));
if (sitemap.length === 0) failures.push('missing sitemap xml');

if (failures.length === 0) {
  const index = read('index.html');
  const philosophy = read('philosophy.html');
  const culture = read('culture.html');
  const mysticism = read('mysticism.html');
  const tradition = read('tradition.html');
  const catholic = read('catholic-truth.html');
  const guidelines = read('guidelines.html');
  const submit = read('submit.html');
  const aquinas = read('articles/aquinas-natural-law-2026.html');
  const limits = read('articles/limits-of-liberal-democracy.html');
  const juridical = read('articles/the-juridical-animal.html');
  const theologians = read('articles/theologians-of-the-future.html');
  const login = read('login.html');
  const register = read('register.html');
  const robots = read('robots.txt');
  const rss = read('rss.xml');

  const expect = (haystack, needle, label) => {
    if (!haystack.includes(needle)) failures.push(`${label} missing ${needle}`);
  };
  const reject = (haystack, needle, label) => {
    if (haystack.includes(needle)) failures.push(`${label} still contains ${needle}`);
  };

  expect(index, 'Philosophy, Culture, Mysticism, and Tradition', 'index hero');
  expect(index, 'What topics are accepted?', 'faq');
  expect(index, 'How do I submit an essay?', 'faq');
  expect(index, 'How do I reach the editors?', 'faq');
  expect(index, '/submit.html', 'faq submit');
  expect(index, '/contact.html', 'faq contact');
  reject(index, 'published weekly', 'faq');
  expect(index, 'Philosophy, Culture, Mysticism &amp; Tradition', 'index title');
  expect(index, 'articles/theologians-of-the-future.html', 'index');
  expect(index, '/essentially-human.html', 'index');
  expect(index, '/philosophy.html', 'index pillars');
  expect(index, '/culture.html', 'index pillars');
  expect(index, '/mysticism.html', 'index pillars');
  expect(index, '/tradition.html', 'index pillars');
  expect(index, '/index.html#about', 'index header');
  expect(index, '/index.html#articles', 'index header');
  expect(philosophy, 'articles/aquinas-natural-law-2026.html', 'philosophy');
  reject(philosophy, 'articles/limits-of-liberal-democracy.html', 'philosophy');
  expect(philosophy, 'articles/the-juridical-animal.html', 'philosophy');
  expect(philosophy, '/essentially-human.html', 'philosophy');
  reject(philosophy, 'articles/theologians-of-the-future.html', 'philosophy');
  expect(culture, 'articles/limits-of-liberal-democracy.html', 'culture');
  expect(tradition, 'articles/theologians-of-the-future.html', 'tradition');
  expect(mysticism, 'Essays coming soon', 'mysticism');
  expect(catholic, 'url=/tradition.html', 'catholic redirect');
  expect(catholic, 'href="/tradition.html"', 'catholic redirect link');
  expect(guidelines, '>Philosophy<', 'guidelines');
  expect(guidelines, '>Culture<', 'guidelines');
  expect(guidelines, '>Mysticism<', 'guidelines');
  expect(guidelines, '>Tradition<', 'guidelines');
  expect(submit, 'Philosophy, culture, mysticism, or tradition', 'submit');
  expect(submit, '>Culture<', 'submit pillar');
  reject(index, '/art.html', 'index');
  expect(submit, 'id="submissionForm"', 'submit form');
  expect(submit, '/api/send-form.php', 'submit form');
  expect(read('contact.html'), 'id="contactForm"', 'contact form');
  expect(read('contact.html'), '/api/send-form.php', 'contact form');
  expect(read('api/send-form.php'), 'noreply@pillarandpew.com', 'mail handler');
  reject(index, 'Catholic Truth', 'index');
  reject(index, 'Philosophy &amp; Reason', 'index');
  reject(philosophy, 'article-demo-with-comments.html', 'philosophy');
  reject(index, 'yourdomain.com/misty-forest.avif', 'index');
  expect(index, 'property="og:image" content="https://pillarandpew.com/social/site-og.png"', 'index og image');
  expect(index, 'property="og:image:width" content="1200"', 'index og width');
  expect(index, 'property="og:image:height" content="630"', 'index og height');
  expect(index, 'property="og:site_name" content="Pillar &amp; Pew"', 'index og site name');
  expect(index, 'name="twitter:card" content="summary_large_image"', 'index twitter card');
  expect(index, 'name="twitter:image" content="https://pillarandpew.com/social/site-og.png"', 'index twitter image');
  reject(index, phrase(['gu', 'ns-gear.html']), 'index');
  reject(index, phrase(['hot-', 'takes-culture.html']), 'index');
  expect(aquinas, 'https://pillarandpew.com/articles/aquinas-natural-law-2026.html', 'aquinas canonical');
  expect(aquinas, 'id="newCommentForm"', 'aquinas comments');
  expect(aquinas, 'id="commentText"', 'aquinas comments');
  expect(aquinas, 'id="submitComment"', 'aquinas comments');
  expect(aquinas, 'id="commentsList"', 'aquinas comments');
  expect(aquinas, 'PILLAR_ARTICLE_ID', 'aquinas comment script');
  expect(limits, 'id="fn1"', 'limits footnotes');
  expect(limits, 'class="fn"', 'limits footnote markers');
  expect(limits, 'id="fnTooltip"', 'limits tooltip');
  expect(juridical, '<sup>1</sup>', 'juridical notes');
  expect(juridical, 'property="og:image" content="https://pillarandpew.com/social/the-juridical-animal-og.png"', 'juridical og image');
  expect(juridical, 'name="twitter:card" content="summary_large_image"', 'juridical twitter card');
  expect(juridical, 'name="twitter:title"', 'juridical twitter title');
  expect(juridical, 'name="twitter:description"', 'juridical twitter description');
  expect(juridical, 'name="twitter:image" content="https://pillarandpew.com/social/the-juridical-animal-og.png"', 'juridical twitter image');
  expect(juridical, 'property="article:published_time"', 'juridical published time');
  reject(juridical, 'article:author', 'juridical author');
  reject(juridical, 'name="author"', 'juridical author meta');
  reject(juridical, 'Michael Aavang', 'juridical author name');
  reject(juridical, 'Aavang', 'juridical author surname');
  reject(juridical, 'essay-byline', 'juridical byline');
  reject(limits, 'article:author', 'limits author');
  reject(limits, 'Michael Aavang', 'limits author name');
  reject(limits, 'Aavang', 'limits author surname');
  reject(aquinas, 'article:author', 'aquinas author');
  reject(theologians, 'article:author', 'theologians author');
  expect(juridical, 'data-share-bar', 'juridical share bar');
  expect(juridical, '/social/the-juridical-animal-story.png', 'juridical story card');
  expect(juridical, '/scripts/share.js', 'juridical share script');
  expect(aquinas, 'property="og:image" content="https://pillarandpew.com/social/aquinas-natural-law-2026-og.png"', 'aquinas og image');
  expect(limits, 'property="og:image" content="https://pillarandpew.com/social/limits-of-liberal-democracy-og.png"', 'limits og image');
  expect(theologians, 'Theologians of the Future', 'theologians');
  expect(theologians, 'property="og:image" content="https://pillarandpew.com/social/theologians-of-the-future-og.png"', 'theologians og image');
  expect(login, 'id="loginForm"', 'login');
  expect(login, 'id="email"', 'login');
  expect(login, 'id="password"', 'login');
  expect(login, 'id="rememberMe"', 'login');
  expect(login, 'id="submitBtn"', 'login');
  expect(login, '/scripts/login.js', 'login');
  expect(register, 'id="registrationForm"', 'register');
  expect(register, 'id="firstName"', 'register');
  expect(register, 'id="confirmPassword"', 'register');
  expect(register, 'id="passwordStrengthBar"', 'register');
  expect(register, '/scripts/register.js', 'register');
  expect(read('scripts/login.js'), 'AUTH_SCRIPT_URL', 'login script');
  expect(read('scripts/register.js'), 'AUTH_SCRIPT_URL', 'register script');
  expect(read('scripts/comments.js'), 'COMMENTS_SCRIPT_URL', 'comments script');
  expect(robots, 'Sitemap: https://pillarandpew.com/sitemap-index.xml', 'robots');
  expect(rss, 'Aquinas on Natural Law in 2026', 'rss');
  reject(rss, phrase(['pis', 'tol-opt', 'ics']), 'rss');
  reject(rss, phrase(['shoot', 'ing-sports']), 'rss');

  const pngSize = (rel, width, height) => {
    const buf = fs.readFileSync(path.join(dist, rel));
    if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') {
      failures.push(`${rel} is not a PNG`);
      return;
    }
    const actualWidth = buf.readUInt32BE(16);
    const actualHeight = buf.readUInt32BE(20);
    if (actualWidth !== width || actualHeight !== height) {
      failures.push(`${rel} is ${actualWidth}×${actualHeight}, expected ${width}×${height}`);
    }
  };

  pngSize('social/site-og.png', 1200, 630);
  pngSize('social/the-juridical-animal-og.png', 1200, 630);
  pngSize('social/the-juridical-animal-story.png', 1080, 1920);
  pngSize('social/aquinas-natural-law-2026-story.png', 1080, 1920);
  pngSize('social/limits-of-liberal-democracy-og.png', 1200, 630);
  pngSize('social/theologians-of-the-future-story.png', 1080, 1920);

  const textFiles = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|xml|txt|js|css|svg|mjs|json)$/i.test(entry.name)) textFiles.push(full);
    }
  };
  walk(dist);

  for (const file of textFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(dist, file);
    if (html.includes('yourdomain.com')) failures.push(`${rel} contains yourdomain.com`);
    if (html.includes('hello@pillarandpew.com')) failures.push(`${rel} still exposes the public mailbox`);
    if (/\.(html|xml|json)$/i.test(file)) {
      if (html.includes('Michael Aavang')) failures.push(`${rel} still contains an author name`);
      if (html.includes('Aavang')) failures.push(`${rel} still contains an author surname`);
      if (html.includes('article:author')) failures.push(`${rel} still emits article:author`);
      if (html.includes('name="author"')) failures.push(`${rel} still emits name="author"`);
    }
    const lowered = html.toLowerCase();
    for (const needle of banned) {
      if (lowered.includes(needle)) failures.push(`${rel} contains removed phrase "${needle}"`);
    }
    if (!file.endsWith('.html')) continue;
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    for (const href of hrefs) {
      if (
        href.startsWith('mailto:') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('#') ||
        href === '/'
      ) {
        continue;
      }
      const clean = href.split('#')[0].split('?')[0];
      if (!clean || !clean.endsWith('.html')) continue;
      const target = clean.startsWith('/')
        ? path.join(dist, clean)
        : path.resolve(path.dirname(file), clean);
      if (!fs.existsSync(target)) failures.push(`${rel} broken link ${href}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`Verified ${required.length} pages, internal links, and sitemap (${sitemap.join(', ')}).`);
