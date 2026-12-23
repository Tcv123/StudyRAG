/* Phone layout for subject-notes/*.html.
 *
 * Those pages are a three-column desktop layout: sidebar, topic list, note
 * viewer. Under 768px the sidebar already slides off-canvas, but the topic
 * list and the viewer stayed side by side, so the note squeezed into a strip
 * a few pixels wide and wrapped one letter per line.
 *
 * On a phone this shows one column at a time: the topic list, or the open
 * note with a "← Topics" button to go back (the same idea as the Topics
 * button on practice.html). A "☰" button opens the sidebar, which had no
 * way to be opened on these pages.
 *
 * It also opens the topic named in ?topic= (see the end of init).
 */
(function () {
  'use strict';

  var css = [
    '@media (max-width: 768px) {',
    '  .app { flex-direction: column; }',
    '  .topics-panel { width: 100% !important; flex: 1 1 auto; min-height: 0; border-right: none !important; }',
    '  .viewer { display: none !important; }',
    '  body.nm-open .topics-panel { display: none !important; }',
    '  body.nm-open .viewer { display: flex !important; flex: 1 1 auto; width: 100%; min-height: 0; }',
    '  .viewer-header { flex-wrap: wrap; gap: 10px; padding: 14px 16px !important; }',
    '  .nm-bar { display: flex; align-items: center; gap: 8px; padding: 10px 12px;',
    '            background: var(--surface, #fff); border-bottom: 1px solid var(--border, #B8D0E8); flex-shrink: 0; }',
    '  .nm-btn { white-space: nowrap; flex-shrink: 0; height: 36px; min-width: 36px; padding: 0 12px; border-radius: 10px; cursor: pointer;',
    '            background: var(--surface, #fff); border: 1px solid var(--border, #B8D0E8);',
    '            color: var(--text, #0B1E3F); font: 500 14px var(--font-body, sans-serif); }',
    '  .nm-back { display: none; }',
    '  body.nm-open .nm-back { display: inline-block; }',
    '  .nm-title { font: 600 14px var(--font-body, sans-serif); color: var(--text, #0B1E3F);',
    '              overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '}',
    '@media (min-width: 769px) { .nm-bar { display: none; } }'
  ].join('\n');

  function init() {
    var app = document.querySelector('.app');
    var panel = document.querySelector('.topics-panel');
    if (!app || !panel) return;

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.className = 'nm-bar';
    bar.innerHTML =
      '<button type="button" class="nm-btn nm-menu" aria-label="Open menu">☰</button>' +
      '<button type="button" class="nm-btn nm-back">← Topics</button>' +
      '<span class="nm-title"></span>';
    app.insertBefore(bar, app.firstChild);

    var title = bar.querySelector('.nm-title');
    var subject = panel.querySelector('.topics-subject');
    var listTitle = (subject ? subject.textContent.trim() + ' ' : '') + 'notes';
    title.textContent = listTitle;

    var overlay = document.querySelector('.mobile-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'mobile-overlay';
      document.body.appendChild(overlay);
    }
    var sidebar = document.querySelector('.sidebar');
    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('open');
      overlay.classList.remove('active');
    }
    overlay.addEventListener('click', closeSidebar);
    bar.querySelector('.nm-menu').addEventListener('click', function () {
      if (!sidebar) return;
      var open = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', open);
      overlay.classList.toggle('active', open);
    });

    bar.querySelector('.nm-back').addEventListener('click', function () {
      document.body.classList.remove('nm-open');
      title.textContent = listTitle;
    });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.topic-btn');
      if (!btn) return;
      document.body.classList.add('nm-open');
      var name = btn.querySelector('.topic-name');
      if (name) title.textContent = name.textContent.trim();
      window.scrollTo(0, 0);
    });

    // subject-notes/x-notes.html?topic=3.1.2 opens that topic's note.
    var wanted = new URLSearchParams(location.search).get('topic');
    var target = wanted && document.getElementById('topicBtn-' + wanted);
    if (target) {
      target.click();
      target.scrollIntoView({ block: 'center' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
