/**
 * Cloudflare Pages build: runs the content checks, then copies the site into
 * dist/, which is what Pages serves.
 *
 * The site lives at the repo root, but the build installs node_modules there
 * too, so serving the root would publish all of it. The site is copied out
 * instead, leaving behind everything that must stay private:
 *
 *   - server code: api/ and functions/ run as code, they are not files to serve
 *   - build scripts, tests, config and package files
 *   - SQL run by hand in the Supabase editor (db/, migrations/)
 *   - Claude Code settings, and dev mockups nothing links to
 *   - working files by type wherever they sit: Word docs, SQL seeds, Python,
 *     Markdown notes, text dumps (robots.txt aside), and anything under a
 *     dot-folder or dot-named (.idea/, .githooks/, .nojekyll — a leftover
 *     from GitHub Pages that Cloudflare doesn't need)
 *
 * Only files git tracks are copied, so local scratch (.pdfwork, tmp/) never
 * ships even when building on this machine.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { splitPapersConfig } = require('./split-papers-config');
const { fingerprintAssets } = require('./fingerprint-assets');
const { buildCoursePages } = require('./build-course-pages');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');

execSync('node scripts/check-bank.js && node scripts/check-guidance.js', { cwd: ROOT, stdio: 'inherit' });

const PRIVATE = [
  'api', 'functions', 'scripts', 'cron-worker', 'tests', 'db', 'migrations', '.claude',
  'wrangler.toml', 'package.json', 'package-lock.json', '.gitignore',
  'ai-feedback-mockup.html', 'flashcard-demo.html',
];

// Nothing a page fetches at runtime has these extensions — the only .json
// served (papers-data/) is written by splitPapersConfig after this copy.
const PRIVATE_EXT = ['.docx', '.sql', '.py', '.md', '.txt', '.iml'];
const PUBLIC_EXCEPTIONS = ['robots.txt'];

const isExcluded = (file) => {
  if (PUBLIC_EXCEPTIONS.includes(file)) return false;
  if (PRIVATE.some(p => file === p || file.startsWith(p + '/'))) return true;
  if (file.split('/').some(part => part.startsWith('.'))) return true;
  return PRIVATE_EXT.includes(path.extname(file).toLowerCase());
};

const files = execSync('git ls-files -z', { cwd: ROOT }).toString().split('\0').filter(Boolean);

fs.rmSync(OUT, { recursive: true, force: true });
let copied = 0;
for (const file of files) {
  if (isExcluded(file)) continue;
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) continue; // deleted in the working tree, not yet committed
  const dest = path.join(OUT, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  copied++;
}

console.log(`build-cloudflare: copied ${copied} files to dist/`);

/* Pro-only files move under dist/pro/, which functions/pro/[[path]].js serves
 * only to a signed-in Pro user or an admin. Patterns, not a list, so a new
 * course's answers are covered without anyone remembering to add them. Pages
 * load them with window.loadProScript (supabase-config.js). */
const PRO_FILES = [
  /^model-answers-[^/]+\.js$/,            // past-paper model answers
  /^questions\/.+-ai-feedback\.js$/,      // AI-feedback essay banks (with model answers)
];
let moved = 0;
for (const file of files) {
  if (!PRO_FILES.some(re => re.test(file))) continue;
  const src = path.join(OUT, file);
  if (!fs.existsSync(src)) continue;
  const dest = path.join(OUT, 'pro', file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(src, dest);
  moved++;
}
console.log(`build-cloudflare: moved ${moved} Pro-only files to dist/pro/`);

splitPapersConfig(OUT);
// Public page per course, for search engines, plus the full sitemap.
buildCoursePages(OUT);
// Last: it hashes files as they will ship, including the split papers-config.js.
fingerprintAssets(OUT);

// Fail the build rather than ship a Pro file outside pro/ (for instance if a
// page ever puts one in a <script src> and fingerprinting copies it to static/).
const leaked = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    const rel = path.relative(OUT, p).split(path.sep).join('/');
    if (e.isDirectory()) { if (rel !== 'pro') walk(p); continue; }
    if (/(^|\/)model-answers-[^/]+\.js$|-ai-feedback\.js$/.test(rel) || /^papers-data\//.test(rel)) leaked.push(rel);
  }
})(OUT);
if (leaked.length) throw new Error(`build-cloudflare: Pro-only files outside dist/pro/: ${leaked.slice(0, 5).join(', ')}`);
