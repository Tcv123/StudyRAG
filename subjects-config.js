/* ═══════════════════════════════════════════════════════════════════
   SHARED SUBJECT + EXAM-BOARD CONFIG
   Single source of truth for setup.html and practice.html (and any
   other page that needs the full list of supported subject/board
   combinations). Keep this in sync with SUBJECT_TOPICS in practice.html.
═══════════════════════════════════════════════════════════════════ */
(function () {
  const subjects = [
    { name: 'Mathematics',         emoji: '🔢' },
    { name: 'Further Mathematics', emoji: '∑'  },
    { name: 'Chemistry',           emoji: '🧪' },
    { name: 'Biology',             emoji: '🧬' },
    { name: 'Combined Science',    emoji: '🔬' },
    { name: 'Computer Science',    emoji: '💻' },
    { name: 'Physics',             emoji: '⚛️' },
    { name: 'Economics',           emoji: '📈' },
    { name: 'Geography',           emoji: '🌍' },
    { name: 'Politics',            emoji: '🏛️' },
    { name: 'Business Studies',    emoji: '💼' },
    { name: 'English Language',    emoji: '📝' },
    { name: 'English Literature',  emoji: '📖' },
    { name: 'History',             emoji: '📜' },
    { name: 'Psychology',          emoji: '🧠' },
    { name: 'Sociology',           emoji: '👥' },
    { name: 'Law',                 emoji: '⚖️' },
    { name: 'Media Studies',       emoji: '🎬' },
    { name: 'Statistics',          emoji: '📊' },
    { name: 'Physical Education',  emoji: '🏃' },
    { name: 'Religious Studies',   emoji: '🕊️' },
    { name: 'French',              emoji: '🇫🇷' },
    { name: 'German',              emoji: '🇩🇪' },
    { name: 'Spanish',             emoji: '🇪🇸' },
  ];

  // Boards each subject is offered under. Every entry listed here should
  // also have a SUBJECT_TOPICS entry in practice.html — otherwise the
  // practice page will show a "Topics coming soon" placeholder card.
  const boards = {
    'Mathematics':         ['AQA', 'OCR', 'Edexcel', 'Edexcel IGCSE', 'Eduqas', 'OCR B'],
    'Further Mathematics': ['AQA', 'Edexcel', 'OCR A', 'OCR B'],
    'Chemistry':           ['AQA', 'Edexcel', 'OCR A', 'OCR B', 'Eduqas'],
    'Biology':             ['AQA', 'Edexcel', 'Edexcel IGCSE', 'Edexcel A', 'Edexcel B', 'OCR A', 'OCR B', 'Eduqas'],
    // GCSE only. AQA is Trilogy (8464), Edexcel is 1SC0, OCR A is Gateway (J250),
    // OCR B is Twenty First Century (J260).
    'Combined Science':    ['AQA', 'Edexcel', 'OCR A', 'OCR B'],
    'Computer Science':    ['AQA', 'Edexcel', 'OCR', 'Eduqas'],
    'Physics':             ['AQA', 'Edexcel', 'OCR A', 'OCR B', 'Eduqas'],
    'Economics':           ['AQA', 'Edexcel A', 'Edexcel B', 'OCR', 'Eduqas'],
    'Geography':           ['AQA', 'Edexcel A', 'Edexcel', 'Eduqas A', 'Eduqas', 'OCR A', 'OCR'],
    'Politics':            ['AQA', 'Edexcel'],
    'English Language':    ['AQA', 'Edexcel', 'Edexcel IGCSE', 'OCR', 'Eduqas'],
    // At A-level AQA has two English Literature courses: A (7712) and B (7717).
    'English Literature':  ['AQA', 'AQA A', 'AQA B', 'Edexcel', 'Edexcel IGCSE', 'OCR', 'Eduqas'],
    // Add a board here only when its content is built.
    'History':             ['AQA', 'Edexcel', 'OCR', 'OCR A', 'OCR B', 'Eduqas'],
    // GCSE: AQA is 8182, Edexcel is 1PS0, OCR is J203.
    'Psychology':          ['AQA', 'Edexcel', 'OCR', 'Eduqas'],
    // GCSE: AQA is 8192, Eduqas is C200.
    'Sociology':           ['AQA', 'OCR', 'Eduqas'],
    // A-level only: AQA is 7162, OCR is H418, Eduqas is A150.
    'Law':                 ['AQA', 'OCR', 'Eduqas'],
    // A-level only: AQA is 7572, OCR is H409, Eduqas is A680. The set products are the ones for summer 2027.
    'Media Studies':       ['AQA', 'OCR', 'Eduqas'],
    // GCSE only: AQA is 8382, Edexcel is 1ST0.
    'Statistics':          ['AQA', 'Edexcel'],
    // GCSE: AQA is 8582, Edexcel is 1PE0, OCR is J587, Eduqas is C550.
    // A-level: AQA is 7582, Edexcel is 9PE0, OCR is H555, Eduqas is A550.
    'Physical Education':  ['AQA', 'Edexcel', 'OCR', 'Eduqas'],
    // AQA is 7138 and OCR is H436 (first exams 2028). AQA 2027 (7132) and OCR 2027
    // (H431) are the old courses, last sat in summer 2027: remove them after that.
    // GCSE: AQA is 8132, Edexcel is 1BS0, OCR is J204, Eduqas is C510.
    'Business Studies':    ['AQA', 'AQA 2027', 'Edexcel', 'OCR', 'OCR 2027', 'Eduqas'],
    // A-level: AQA is 7062, Edexcel is 9RS0, OCR is H573, Eduqas is A120. Christianity is the religion covered
    // (plus New Testament for Edexcel). GCSE: AQA is A (8062), Edexcel is B (1RB0), OCR is J625, Eduqas is C120 Route A.
    // The Catholic boards are separate GCSE courses: AQA B (8063), Edexcel A (1RA0) and Eduqas C120 Route B.
    'Religious Studies':   ['AQA', 'AQA Catholic', 'Edexcel', 'Edexcel Catholic', 'OCR', 'Eduqas', 'Eduqas Catholic'],
    // Eduqas does not offer GCSE French, German or Spanish in England.
    'French':              ['AQA', 'Edexcel'],
    'German':              ['AQA', 'Edexcel'],
    'Spanish':             ['AQA', 'Edexcel'],
  };

  // Subject names where the plain "Edexcel" board entry is not offered at
  // A-Level / AS. Biology A-Level uses "Edexcel A" and "Edexcel B" instead,
  // so plain "Edexcel" is GCSE-only for Biology.
  const noEdexcelAlevel = ['Computer Science', 'Biology'];

  // Boards that are GCSE-only for a given subject (hidden at A-Level / AS).
  // "Edexcel IGCSE" is the International GCSE: Biology (4BI1), Mathematics A (4MA1), English Language A (4EA1) and English Literature (4ET1). GCSE-level only.
  const gcseOnlyBoards = {
    'Biology': ['Edexcel IGCSE'],
    'Mathematics': ['Edexcel IGCSE', 'Eduqas'],
    'Geography': ['Edexcel A', 'Eduqas A', 'OCR A'],
    'English Language': ['Edexcel IGCSE'],
    // Eduqas has no A-level History; OCR's A-level is listed as plain "OCR".
    'History': ['OCR A', 'OCR B', 'Eduqas'],
    'English Literature': ['AQA', 'Edexcel IGCSE'],
    'Religious Studies': ['AQA Catholic', 'Edexcel Catholic', 'Eduqas Catholic'],
  };

  // Boards that are A-Level-only for a given subject (hidden at GCSE).
  // Biology "Edexcel A"/"Edexcel B" are the 9BN0/9BI0 A-Level specs, and
  // Maths "OCR B" is the MEI A-Level spec — none has a GCSE equivalent.
  // Eduqas has no GCSE sciences in England.
  const alevelOnlyBoards = {
    'Biology':     ['Edexcel A', 'Edexcel B', 'Eduqas'],
    'Chemistry':   ['Eduqas'],
    'Physics':     ['Eduqas'],
    'Mathematics': ['OCR B'],
    // A-level History is one OCR course (H505); at GCSE it is OCR A and OCR B.
    'History':     ['OCR'],
    'English Literature': ['AQA A', 'AQA B'],
    // The old A-level courses, last sat in summer 2027.
    'Business Studies': ['AQA 2027', 'OCR 2027'],
    // Eduqas has no GCSE Psychology.
    'Psychology': ['Eduqas'],
    // OCR has no GCSE Sociology.
    'Sociology': ['OCR'],
    // GCSE Economics is AQA 8136 and OCR J205 only.
    'Economics': ['Edexcel A', 'Edexcel B', 'Eduqas'],
  };

  // Subjects that are visible at A-Level / AS but not yet ready — render
  // as locked "Coming soon" cards on the picker and on subject pages.
  const comingSoonAlevel = [];

  // GCSE subjects that are listed but have no notes or diagnostics yet.
  // Live at GCSE: Maths, Physics, Biology, Chemistry, Combined Science, Geography,
  // Computer Science, English Language, English Literature, History,
  // Religious Studies, French, German, Spanish, Business Studies, Psychology, Sociology,
  // Economics, Statistics, Physical Education.
  const comingSoonGcse = [];

  // Despite the name (kept for existing callers), this checks the list for
  // whichever level is passed: A-Level/AS or GCSE.
  function isComingSoonAlevel(subjectName, level) {
    if (window.levelSuffix(level || '') === 'alevel') return comingSoonAlevel.includes(subjectName);
    return comingSoonGcse.includes(subjectName);
  }

  // Subject set restricted to GCSE. Further Maths is not
  // offered at GCSE on this platform; the
  // MFL subjects are GCSE-only for now (no A-Level content yet).
  const gcseSubjectNames = [
    'Mathematics',
    'Physics',
    'Biology',
    'Chemistry',
    'Combined Science',
    'Geography',
    'Computer Science',
    'English Literature',
    'English Language',
    'History',
    'Religious Studies',
    'French',
    'German',
    'Spanish',
    'Business Studies',
    'Psychology',
    'Sociology',
    'Economics',
    'Statistics',
    'Physical Education',
  ];

  // Subjects that only have GCSE content — hidden at AS / A-Level.
  const gcseOnlySubjectNames = [
    'Combined Science',
    'French',
    'German',
    'Spanish',
    'Statistics',
  ];

  function getSubjectsFor(level) {
    if (level === 'gcse') {
      return gcseSubjectNames
        .map(name => subjects.find(s => s.name === name))
        .filter(Boolean);
    }
    // A-Level / AS: hide GCSE-only subjects until content is ready.
    return subjects.filter(s => !gcseOnlySubjectNames.includes(s.name));
  }

  // The board's own name for a course, where the stored name is shorter. GCSE
  // Geography "Edexcel" (1GB0) and "OCR" (J384) were built as B courses before
  // the A courses were added, and students' accounts hold the stored names.
  const gcseBoardLabels = {
    'Geography': { 'Edexcel': 'Edexcel B', 'Eduqas': 'Eduqas B', 'OCR': 'OCR B' },
  };
  function boardLabel(subjectName, board, level) {
    if (window.levelSuffix(level || '') === 'alevel') return board;
    return (gcseBoardLabels[subjectName] || {})[board] || board;
  }

  function getBoardsFor(subjectName, level) {
    let list = boards[subjectName] || [];
    const isAlevel = window.levelSuffix(level || '') === 'alevel';
    if (isAlevel && noEdexcelAlevel.includes(subjectName)) {
      list = list.filter(b => b !== 'Edexcel');
    }
    if (isAlevel) {
      const banned = gcseOnlyBoards[subjectName] || [];
      if (banned.length) list = list.filter(b => !banned.includes(b));
    } else {
      const banned = alevelOnlyBoards[subjectName] || [];
      if (banned.length) list = list.filter(b => !banned.includes(b));
    }
    return list;
  }

  function emojiFor(subjectName) {
    const s = subjects.find(x => x.name === subjectName);
    return s ? s.emoji : '📚';
  }

  // Flag emojis fall back to regional-indicator letters on Windows, so
  // MFL subjects use a real flag image instead. Other subjects keep the
  // text emoji — callers that render via innerHTML can drop this in
  // directly; plain-text consumers should stick with emojiFor().
  const flagCodes = {
    'French':  'fr',
    'German':  'de',
    'Spanish': 'es',
  };
  function iconHtml(subjectName) {
    const code = flagCodes[subjectName];
    if (code) {
      return `<img src="https://flagcdn.com/${code}.svg" alt="" style="width:1.35em;height:1em;display:inline-block;vertical-align:middle;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.06);">`;
    }
    return emojiFor(subjectName);
  }

  function isSupported(subjectName, board) {
    return (boards[subjectName] || []).includes(board);
  }

  window.SUBJECTS_CONFIG = {
    subjects,
    boards,
    noEdexcelAlevel,
    gcseSubjectNames,
    gcseOnlySubjectNames,
    comingSoonAlevel,
    comingSoonGcse,
    isComingSoonAlevel,
    getSubjectsFor,
    getBoardsFor,
    boardLabel,
    emojiFor,
    iconHtml,
    isSupported,
  };
})();
