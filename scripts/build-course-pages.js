/**
 * Public course pages: /revise/gcse-biology-aqa and so on, one per subject and
 * exam board, plus one per subject (/revise/gcse-biology) listing its boards.
 *
 * The app itself is behind sign-in, so without these a search engine sees no
 * page about any course. Each page shows that course's real topic list and a
 * few questions from its free practice bank. Notes stay behind sign-in and no
 * Pro content is used.
 *
 * Runs at the end of the Cloudflare build and writes straight into dist/, so
 * the pages always match subjects-config.js, topics-config.js and the banks
 * and there is nothing to regenerate by hand. It also writes dist/sitemap.xml:
 * the pages in the repo's sitemap.xml plus every page made here.
 *
 * Nav, footer and styles are taken from subjects.html.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://www.raglearning.uk';
const SAMPLES = 5;

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function loadConfig() {
  const ctx = { localStorage: { getItem: () => null }, console };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['level-config.js', 'subjects-config.js', 'topics-config.js', 'practice-bank-config.js', 'pretty-text.js']) {
    vm.runInContext(read(f), ctx, { filename: f });
  }
  return ctx;
}

function loadBank(cfg, key, level) {
  const files = cfg.levelLookup(cfg.PRACTICE_BUNDLE_MAP, key, level);
  const getter = cfg.levelLookup(cfg.PRACTICE_GLOBAL_MAP, key, level);
  const name = getter && (getter.toString().match(/\?\s*(\w+)/) || [])[1];
  if (!files || !name) throw new Error(`build-course-pages: no practice bank for ${key} (${level})`);
  const ctx = {};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(read(f), ctx, { filename: f });
  return vm.runInContext(name, ctx);
}

const topicQuestions = (bank, id) => {
  const d = bank[id];
  return (Array.isArray(d) ? d : (d && d.questions) || []).filter(q => q && q.q);
};

// A question that reads properly on its own as plain text: no drawing, audio
// or LaTeX, and short enough for a sample.
const PLAIN = new Set(['q', 'marks', 'command', 'markScheme']);
const isSample = (q) => Object.keys(q).every(k => PLAIN.has(k)) && q.markScheme && q.marks >= 2
  && q.q.length >= 50 && q.q.length <= 450 && q.markScheme.length <= 2500
  && !/\\\(|\\\[|\$|<|\|/.test(q.q + q.markScheme);

// Best on a public page: no exam-paper furniture and a mark scheme that isn't a wall of text.
const isNeat = (q) => isSample(q) && q.markScheme.length <= 900 && !/\b(Figure|Fig\.|Table \d|Section [A-D]\b|Extract)/.test(q.q);

// One question per topic, spread across the course.
function pickSamples(topics, bank) {
  const usable = topics.map(t => {
    const qs = topicQuestions(bank, t.id);
    return { t, q: qs.find(isNeat) || qs.find(isSample) };
  }).filter(x => x.q);
  if (usable.length <= SAMPLES) return usable;
  return Array.from({ length: SAMPLES }, (_, i) => usable[Math.floor(i * usable.length / SAMPLES)]);
}

const SHORT = { 'Mathematics': 'Maths', 'Further Mathematics': 'Further Maths', 'Business Studies': 'Business' };

// "AQA GCSE Biology", "Edexcel IGCSE Maths", "AQA GCSE Religious Studies (Catholic)",
// "AQA A Level Business (last exams 2027)", "OCR A Level Chemistry A".
function courseName(subject, label, level) {
  const short = SHORT[subject] || subject;
  const lv = level === 'gcse' ? 'GCSE' : 'A Level';
  let m;
  if ((m = label.match(/^(.*) IGCSE$/))) return `${m[1]} IGCSE ${short}`;
  if ((m = label.match(/^(.*) Catholic$/))) return `${m[1]} ${lv} ${short} (Catholic)`;
  if ((m = label.match(/^(.*) (20\d\d)$/))) return `${m[1]} ${lv} ${short} (last exams ${m[2]})`;
  // The boards put the letter last: "OCR A Level Chemistry A", not "OCR A A Level Chemistry".
  if ((m = label.match(/^(.*) ([AB])$/))) return `${m[1]} ${lv} ${short} ${m[2]}${/Maths/.test(short) && m[2] === 'B' ? ' (MEI)' : ''}`;
  return `${label} ${lv} ${short}`;
}

function between(html, from, to) {
  const a = html.indexOf(from);
  const b = html.indexOf(to, a + 1);
  if (a === -1 || b === -1) throw new Error(`build-course-pages: subjects.html no longer has ${from} … ${to}`);
  return html.slice(a, b + to.length);
}

const CSS = `
    .crumbs { font-size: 13px; color: var(--muted); margin-bottom: 18px; }
    .crumbs a { color: var(--accent-dark); text-decoration: none; }
    .page-header { padding-bottom: 48px; }
    .page-header .cta-btns { justify-content: flex-start; margin-top: 26px; }
    .section { padding: 52px 0; }
    .section-h { margin-bottom: 14px; font-weight: 400; }
    .section-p { max-width: 680px; margin-bottom: 24px; }
    .topic-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .topic-list li { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; }
    .topic-list h3, .topic-list a { font-size: 14px; font-weight: 600; color: var(--text); text-decoration: none; }
    .topic-list a:hover { color: var(--accent); text-decoration: underline; }
    .topic-list p { font-size: 13px; color: var(--muted); line-height: 1.55; margin-top: 4px; }
    .sample { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px; margin-bottom: 14px; }
    .sample h3 { font-size: 12px; font-weight: 600; color: var(--accent-dark); margin-bottom: 8px; }
    .sample p, .sample .ms { font-size: 15px; line-height: 1.65; white-space: pre-line; overflow-wrap: anywhere; }
    .sample summary { cursor: pointer; font-size: 13.5px; font-weight: 600; color: var(--accent-dark); margin-top: 12px; }
    .sample .ms { font-size: 14px; color: var(--muted); margin-top: 10px; }
    @media (max-width: 640px) { .topic-list { grid-template-columns: 1fr; } }
`;

function buildCoursePages(outDir) {
  const cfg = loadConfig();
  const C = cfg.SUBJECTS_CONFIG;
  const GRID = require(path.join(ROOT, 'subject-grid.js'));

  // Every link in the borrowed nav and footer becomes root-absolute.
  const rooted = (html) => html.replace(/\b(href|src)="(?!https?:|\/|#|mailto:)([^"]+)"/g, (m, a, u) =>
    `${a}="/${u === 'index.html' ? '' : u.replace(/\.html$/, '')}"`);
  const shell = read('subjects.html');
  const style = between(shell, '<style>', '</style>').replace('</style>', CSS + '  </style>');
  const nav = rooted(between(shell, '<nav>', '</script>')).replace('nav-anchor active', 'nav-anchor');
  const footer = rooted(between(shell, '<footer', '</footer>'));

  const page = ({ url, title, desc, crumbs, body }) => {
    const abs = SITE + url;
    const ld = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.url })),
    };
    return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${abs}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="RAG Learning">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${abs}">
  <meta property="og:locale" content="en_GB">
  <meta property="og:image" content="${SITE}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap" rel="stylesheet">
  ${style}
  <link rel="stylesheet" href="/responsive.css">
  <script src="/theme.js"></script>
</head>
<body>
${nav}
${body(`<div class="crumbs">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c.url}">${esc(c.name)}</a> › ` : esc(c.name)).join('')}</div>`)}
<section class="cta">
  <div class="wrap"><div class="cta-box">
    <h2>Find out what to revise first</h2>
    <p>Make a free account, take a short test on a topic, and see it rated red, amber or green.</p>
    <div class="cta-btns"><a href="/auth/register" class="btn btn-blue">Create free account</a></div>
  </div></div>
</section>
${footer}
<script src="/fit-to-screen.js"></script>
</body>
</html>
`;
  };

  const urls = [];
  const write = (p) => {
    const file = path.join(outDir, p.url + '.html');
    if (urls.includes(p.url)) throw new Error(`build-course-pages: two pages want ${p.url}`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, page(p));
    urls.push(p.url);
  };

  for (const level of ['gcse', 'alevel']) {
    const lv = level === 'gcse' ? 'GCSE' : 'A Level';
    for (const { name: subject } of C.getSubjectsFor(level === 'gcse' ? 'gcse' : 'a-level')) {
      if (C.isComingSoonAlevel(subject, level)) continue;
      const short = SHORT[subject] || subject;
      const hub = { name: `${lv} ${short}`, url: GRID.courseUrl(C, level, subject) };
      const home = [{ name: 'Subjects', url: '/subjects' }];

      const courses = C.getBoardsFor(subject, level).map(board => {
        const key = `${subject}_${board}`;
        const entry = cfg.levelLookup(cfg.DIAG_TOPICS, key, level);
        if (!entry) throw new Error(`build-course-pages: no topics for ${key} (${level})`);
        const bank = loadBank(cfg, key, level);
        return {
          board, entry, bank,
          name: courseName(subject, C.boardLabel(subject, board, level), level),
          url: GRID.courseUrl(C, level, subject, board),
          count: entry.topics.reduce((n, t) => n + topicQuestions(bank, t.id).length, 0),
        };
      });

      for (const c of courses) {
        const topics = c.entry.topics;
        const pretty = (s) => cfg.prettyText(esc(s), subject);
        const samples = pickSamples(topics, c.bank);
        const hasOptions = c.entry.optionGroups || c.entry.examinedTotal < topics.length;
        const others = courses.filter(o => o !== c);
        write({
          url: c.url,
          title: `${c.name} Revision: Topics & Questions | RAG Learning`,
          desc: `Revise ${c.name} topic by topic: ${topics.length} topics with free notes, quick tests and ${c.count} practice questions with mark schemes, written for the ${c.name.split(' ')[0]} course.`,
          crumbs: [...home, hub, { name: c.name, url: c.url }],
          body: (crumbs) => `
<section class="page-header"><div class="wrap">
  ${crumbs}
  <h1>${esc(c.name)} <em>revision</em></h1>
  <p class="page-sub">All ${topics.length} topics, with notes, a quick test on each one and ${c.count} practice questions with mark schemes. Each topic you test is rated red, amber or green, so you know what to revise next. All of that is free with an account.</p>
  <div class="cta-btns"><a href="/auth/register" class="btn btn-blue">Start revising free</a><a href="#questions" class="btn btn-white">Try some questions</a></div>
</div></section>
<section class="section section-white"><div class="wrap">
  <h2 class="section-h">${esc(c.name)} topics</h2>
  <p class="section-p">Use this as a checklist.${hasOptions ? ' Some topics are options, so you only need the ones your school teaches.' : ''}</p>
  <ul class="topic-list">
${topics.map(t => `    <li><h3>${esc(t.name)}</h3>${t.sub ? `<p>${esc(t.sub)}</p>` : ''}</li>`).join('\n')}
  </ul>
</div></section>
${samples.length ? `<section class="section" id="questions"><div class="wrap">
  <h2 class="section-h">${esc(c.name)} practice questions</h2>
  <p class="section-p">Have a go, then open the mark scheme to check your answer.</p>
${samples.map(({ t, q }) => `  <div class="sample"><h3>${esc(t.name)} · ${q.marks} marks</h3><p>${pretty(q.q.trim())}</p><details><summary>Show mark scheme</summary><div class="ms">${pretty(q.markScheme.trim())}</div></details></div>`).join('\n')}
</div></section>` : ''}
${others.length ? `<section class="section section-white"><div class="wrap">
  <h2 class="section-h">On a different exam board?</h2>
  <ul class="topic-list">
${others.map(o => `    <li><a href="${o.url}">${esc(o.name)}</a></li>`).join('\n')}
  </ul>
</div></section>` : ''}`,
        });
      }

      write({
        url: hub.url,
        title: `${hub.name} Revision by Exam Board | RAG Learning`,
        desc: `${hub.name} revision for ${courses.map(c => C.boardLabel(subject, c.board, level)).join(', ')}. Topic lists, free notes, quick tests and practice questions for your exam board.`,
        crumbs: [...home, hub],
        body: (crumbs) => `
<section class="page-header"><div class="wrap">
  ${crumbs}
  <h1>${esc(hub.name)} <em>revision</em></h1>
  <p class="page-sub">Pick your exam board to see its topics and try some questions. Not sure which one you're on? Ask your teacher, or look at the front of a past paper from school.</p>
</div></section>
<section class="section section-white"><div class="wrap">
  <h2 class="section-h">Choose your exam board</h2>
  <ul class="topic-list">
${courses.map(c => `    <li><a href="${c.url}">${esc(c.name)}</a><p>${c.entry.topics.length} topics and ${c.count} practice questions, including ${esc(c.entry.topics.slice(0, 3).map(t => t.name).join('; '))}.</p></li>`).join('\n')}
  </ul>
</div></section>`,
      });
    }
  }

  const map = read('sitemap.xml').replace('</urlset>',
    urls.map(u => `  <url><loc>${SITE}${u}</loc></url>\n`).join('') + '</urlset>');
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), map);
  console.log(`build-course-pages: ${urls.length} pages, sitemap.xml written`);
  return urls;
}

module.exports = { buildCoursePages };

if (require.main === module) buildCoursePages(process.argv[2] || path.join(ROOT, 'dist'));
