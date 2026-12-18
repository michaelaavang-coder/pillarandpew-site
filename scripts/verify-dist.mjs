import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const required = [
  'index.html',
  'philosophy.html',
  'catholic-truth.html',
  'guns-gear.html',
  'hot-takes-culture.html',
  'guidelines.html',
  'submit.html',
  'contact.html',
  'login.html',
  'register.html',
  'essentially-human.html',
  'rss.xml',
  'robots.txt',
  'articles/aquinas-natural-law-2026.html',
  'articles/limits-of-liberal-democracy.html',
  'articles/pistol-optics-2026.html',
  'articles/shooting-sports-guide.html',
  'articles/the-juridical-animal.html',
  'articles/theologians-of-the-future.html',
];
const forbidden = [
  'culture-commentary.html',
  'firearms-gear.html',
  'article-demo-with-comments.html',
  'admin/config.yml',
];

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
  const aquinas = read('articles/aquinas-natural-law-2026.html');
  const limits = read('articles/limits-of-liberal-democracy.html');
  const juridical = read('articles/the-juridical-animal.html');
  const shooting = read('articles/shooting-sports-guide.html');
  const pistol = read('articles/pistol-optics-2026.html');
  const login = read('login.html');
  const register = read('register.html');
  const robots = read('robots.txt');

  const expect = (haystack, needle, label) => {
    if (!haystack.includes(needle)) failures.push(`${label} missing ${needle}`);
  };
  const reject = (haystack, needle, label) => {
    if (haystack.includes(needle)) failures.push(`${label} still contains ${needle}`);
  };

  expect(index, 'articles/theologians-of-the-future.html', 'index');
  expect(index, '/index.html#about', 'index header');
  expect(index, '/index.html#articles', 'index header');
  expect(philosophy, 'articles/theologians-of-the-future.html', 'philosophy');
  expect(philosophy, 'articles/aquinas-natural-law-2026.html', 'philosophy');
  reject(philosophy, 'article-demo-with-comments.html', 'philosophy');
  reject(index, 'yourdomain.com/misty-forest.avif', 'index');
  reject(index, 'og:image', 'index');
  expect(aquinas, 'https://pillarandpew.com/articles/aquinas-natural-law-2026.html', 'aquinas canonical');
  expect(limits, 'id="fn1"', 'limits footnotes');
  expect(limits, 'class="fn"', 'limits footnote markers');
  expect(limits, 'id="fnTooltip"', 'limits tooltip');
  expect(juridical, '<sup>1</sup>', 'juridical notes');
  expect(shooting, 'comparison-table', 'shooting table');
  expect(pistol, 'id="newCommentForm"', 'pistol comments');
  expect(pistol, 'id="commentText"', 'pistol comments');
  expect(pistol, 'id="submitComment"', 'pistol comments');
  expect(pistol, 'id="commentsList"', 'pistol comments');
  expect(pistol, 'PILLAR_ARTICLE_ID', 'pistol comment script');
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

  const htmlFiles = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  };
  walk(dist);

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(dist, file);
    if (html.includes('yourdomain.com')) failures.push(`${rel} contains yourdomain.com`);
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

console.log(`Verified ${required.length} pages plus sitemap (${sitemap.join(', ')}).`);
