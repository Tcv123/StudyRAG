// ── Exam dates (May/June 2026) ──────────────────────────────────────────────
// MAINTENANCE: Update every year when boards publish timetables.
// Used by Dashboard.html and breakdown.html — edit here only.
// Last updated: June 2026

const EXAM_DATES = {
  'Computer Science_OCR': [
    { paper: 'Paper 1 — Computer Systems', date: '2026-06-10', time: 'PM', duration: '2h 30m' },
    { paper: 'Paper 2 — Algorithms & Programming', date: '2026-06-17', time: 'AM', duration: '2h 30m' },
  ],
  'Computer Science_AQA|gcse': [
    { paper: 'Paper 1 — On-screen', date: '2026-06-10', time: 'PM', duration: '2h 30m' },
    { paper: 'Paper 2 — Written', date: '2026-06-17', time: 'AM', duration: '2h' },
  ],
  // Politics is A-Level only. These are the MAY/JUNE 2027 dates from AQA's own
  // key-dates page for 7152 — 2027 because the 2026 series has already been sat.
  // Every other entry in this file is still 2026 and therefore in the past.
  // AQA 7182, from AQA's key-dates page for the May/June 2027 series.
  'Psychology_AQA|alevel': [
    { paper: 'Paper 1 — Introductory Topics in Psychology', date: '2027-05-18', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Psychology in Context', date: '2027-05-25', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Issues and Options in Psychology', date: '2027-06-09', time: 'AM', duration: '2h' },
  ],
  // Edexcel 1SC0, from Pearson's FINAL GCSE Summer 2027 timetable.
  'Combined Science_Edexcel|gcse': [
    { paper: 'Biology Paper 1 — Topics B1–B5', date: '2027-05-11', time: 'AM', duration: '1h 10m' },
    { paper: 'Chemistry Paper 1 — Topics C1–C4', date: '2027-05-17', time: 'AM', duration: '1h 10m' },
    { paper: 'Physics Paper 1 — Topics P1–P6', date: '2027-05-25', time: 'AM', duration: '1h 10m' },
    { paper: 'Biology Paper 2 — Topics B1 and B6–B9', date: '2027-06-10', time: 'AM', duration: '1h 10m' },
    { paper: 'Chemistry Paper 2 — Topics C1 and C6–C8', date: '2027-06-15', time: 'AM', duration: '1h 10m' },
    { paper: 'Physics Paper 2 — Topics P1, P8–P10 and P12–P15', date: '2027-06-18', time: 'AM', duration: '1h 10m' },
  ],
  // OCR J250, from OCR's June 2027 final exam timetable. Papers 1 to 6 are Foundation, 7 to 12 Higher.
  'Combined Science_OCR A|gcse': [
    { paper: 'Paper 1 (7 Higher) — Biology B1–B3', date: '2027-05-11', time: 'AM', duration: '1h 10m' },
    { paper: 'Paper 3 (9 Higher) — Chemistry C1–C3', date: '2027-05-17', time: 'AM', duration: '1h 10m' },
    { paper: 'Paper 5 (11 Higher) — Physics P1–P3', date: '2027-05-25', time: 'AM', duration: '1h 10m' },
    { paper: 'Paper 2 (8 Higher) — Biology B4–B6', date: '2027-06-10', time: 'AM', duration: '1h 10m' },
    { paper: 'Paper 4 (10 Higher) — Chemistry C4–C6', date: '2027-06-15', time: 'AM', duration: '1h 10m' },
    { paper: 'Paper 6 (12 Higher) — Physics P4–P6', date: '2027-06-18', time: 'AM', duration: '1h 10m' },
  ],
  // OCR J260, from OCR's June 2027 final exam timetable. Papers 1 to 4 are Foundation, 5 to 8 Higher.
  'Combined Science_OCR B|gcse': [
    { paper: 'Paper 1 (5 Higher) — Biology, B1–B6', date: '2027-05-11', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 (6 Higher) — Chemistry, C1–C6', date: '2027-05-17', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 3 (7 Higher) — Physics, P1–P6', date: '2027-05-25', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 4 (8 Higher) — Combined Science, all topics', date: '2027-06-10', time: 'AM', duration: '1h 45m' },
  ],
  // Edexcel 1EN0, from Pearson's June 2027 GCSE final timetable.
  'English Language_Edexcel|gcse': [
    { paper: 'Paper 1 — Fiction and Imaginative Writing', date: '2027-05-24', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Non-fiction and Transactional Writing', date: '2027-06-08', time: 'AM', duration: '2h 5m' },
  ],
  // OCR J351, from OCR's June 2027 final exam timetable.
  'English Language_OCR|gcse': [
    { paper: 'Paper 1 — Communicating Information and Ideas', date: '2027-05-24', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Exploring Effects and Impact', date: '2027-06-08', time: 'AM', duration: '2h' },
  ],
  // Eduqas C700, from Eduqas's summer 2027 timetable.
  'English Language_Eduqas|gcse': [
    { paper: 'Component 1 — 20th Century Literature Reading and Creative Prose Writing', date: '2027-05-24', time: 'AM', duration: '1h 45m' },
    { paper: 'Component 2 — 19th and 21st Century Non-Fiction Reading and Transactional Writing', date: '2027-06-08', time: 'AM', duration: '2h' },
  ],
  // Edexcel 9PS0, from Pearson's June 2027 GCE timetable. Papers 1 and 2 are 2h 15m since summer 2026.
  'Psychology_Edexcel|alevel': [
    { paper: 'Paper 1 — Foundations in Psychology', date: '2027-05-18', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Applications of Psychology', date: '2027-05-25', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Psychological Skills', date: '2027-06-09', time: 'AM', duration: '2h' },
  ],
  // OCR H567, from OCR's June 2027 final exam timetable. H567 is last assessed in June 2028.
  'Psychology_OCR|alevel': [
    { paper: 'Component 1 — Research Methods', date: '2027-05-18', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Psychological Themes through Core Studies', date: '2027-05-25', time: 'AM', duration: '2h' },
    { paper: 'Component 3 — Applied Psychology', date: '2027-06-09', time: 'AM', duration: '2h' },
  ],
  // Eduqas A290, from Eduqas's summer 2027 timetable.
  'Psychology_Eduqas|alevel': [
    { paper: 'Component 1 — Psychology: Past to Present', date: '2027-05-18', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 2 — Psychology: Investigating Behaviour', date: '2027-05-25', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 3 — Psychology: Implications in the Real World', date: '2027-06-09', time: 'AM', duration: '2h 15m' },
  ],
  // AQA 8145, from AQA's key-dates page for the May/June 2027 series.
  'History_AQA|gcse': [
    { paper: 'Paper 1 — Understanding the Modern World', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Shaping the Nation', date: '2027-05-28', time: 'AM', duration: '2h' },
  ],
  // Edexcel 1HI0, from Pearson's June 2027 GCSE final timetable.
  'History_Edexcel|gcse': [
    { paper: 'Paper 1 — Thematic Study and Historic Environment', date: '2027-05-20', time: 'AM', duration: '1h 20m' },
    { paper: 'Paper 2 — Period Study and British Depth Study', date: '2027-05-28', time: 'AM', duration: '1h 50m' },
    { paper: 'Paper 3 — Modern Depth Study', date: '2027-06-09', time: 'PM', duration: '1h 30m' },
  ],
  // OCR History A J410, from OCR's June 2027 final timetable.
  'History_OCR A|gcse': [
    { paper: 'Paper 1 — International Relations and Non-British Depth Study', date: '2027-05-20', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Thematic Study', date: '2027-05-28', time: 'AM', duration: '1h' },
    { paper: 'Paper 3 — British Depth Study and Historic Environment', date: '2027-06-09', time: 'PM', duration: '1h 15m' },
  ],
  // OCR History B J411, from OCR's June 2027 final timetable.
  'History_OCR B|gcse': [
    { paper: 'History Around Us', date: '2027-05-20', time: 'AM', duration: '1h' },
    { paper: 'British History', date: '2027-05-28', time: 'AM', duration: '1h 45m' },
    { paper: 'World History', date: '2027-06-09', time: 'PM', duration: '1h 45m' },
  ],
  // AQA 7192, from AQA's key-dates page for the May/June 2027 series.
  'Sociology_AQA|alevel': [
    { paper: 'Paper 1 — Education with Theory and Methods', date: '2027-05-14', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Topics in Sociology', date: '2027-05-21', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Crime and Deviance with Theory and Methods', date: '2027-06-10', time: 'AM', duration: '2h' },
  ],
  // OCR H580, from OCR's June 2027 final timetable.
  'Sociology_OCR|alevel': [
    { paper: 'Component 1 — Socialisation, Culture and Identity', date: '2027-05-14', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 2 — Researching and Understanding Social Inequalities', date: '2027-05-21', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 3 — Debates in Contemporary Society', date: '2027-06-10', time: 'AM', duration: '2h 15m' },
  ],
  // Eduqas History C100, from Eduqas's summer 2027 timetable.
  'History_Eduqas|gcse': [
    { paper: 'Component 1 — Studies in Depth', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Studies in Breadth', date: '2027-05-28', time: 'AM', duration: '2h' },
  ],
  // Eduqas A200, from Eduqas's final summer 2027 timetable.
  'Sociology_Eduqas|alevel': [
    { paper: 'Component 1 — Socialisation and Culture', date: '2027-05-14', time: 'PM', duration: '2h 30m' },
    { paper: 'Component 2 — Methods of Sociological Enquiry', date: '2027-05-21', time: 'AM', duration: '1h 45m' },
    { paper: 'Component 3 — Power and Stratification', date: '2027-06-10', time: 'AM', duration: '2h 30m' },
  ],
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA GCSE English Literature 8702, from AQA's June 2027 timetable.
  'English Literature_AQA|gcse': [
    { paper: 'Paper 1 — Shakespeare and the 19th-century Novel', date: '2027-05-12', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Modern Texts and Poetry', date: '2027-05-19', time: 'AM', duration: '2h 15m' },
  ],
  // Edexcel GCSE English Literature 1ET0, from Pearson's final June 2027 timetable.
  'English Literature_Edexcel|gcse': [
    { paper: 'Paper 1 — Shakespeare and Post-1914 Literature', date: '2027-05-12', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — 19th-century Novel and Poetry since 1789', date: '2027-05-19', time: 'AM', duration: '2h 15m' },
  ],
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR GCSE English Literature J352, from OCR's final June 2027 timetable.
  'English Literature_OCR|gcse': [
    { paper: 'Paper 1 — Exploring Modern and Literary Heritage Texts', date: '2027-05-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Exploring Poetry and Shakespeare', date: '2027-05-19', time: 'AM', duration: '2h' },
  ],
  // Eduqas GCSE English Literature C720, from Eduqas's final June 2027 timetable.
  'English Literature_Eduqas|gcse': [
    { paper: 'Component 1 — Shakespeare and Poetry', date: '2027-05-12', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Post-1914 Prose/Drama, 19th-century Prose and Unseen Poetry', date: '2027-05-19', time: 'AM', duration: '2h 30m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // AQA GCSE French 8652, from AQA's final June 2027 timetable. Speaking tests are held at school in April and May.
  'French_AQA|gcse': [
    { paper: 'Listening', date: '2027-05-26', time: 'AM', duration: '35m F / 45m H' },
    { paper: 'Reading', date: '2027-05-26', time: 'AM', duration: '45m F / 1h H' },
    { paper: 'Writing', date: '2027-06-08', time: 'PM', duration: '1h 10m F / 1h 15m H' },
  ],
  // Edexcel GCSE French 1FR1, from Pearson's final June 2027 timetable. Speaking tests are held at school in April and May.
  'French_Edexcel|gcse': [
    { paper: 'Paper 2 — Listening', date: '2027-05-26', time: 'AM', duration: '45m F / 1h H' },
    { paper: 'Paper 3 — Reading', date: '2027-06-08', time: 'PM', duration: '45m F / 1h H' },
    { paper: 'Paper 4 — Writing', date: '2027-06-14', time: 'PM', duration: '1h 15m F / 1h 20m H' },
  ],
  // AQA GCSE Spanish 8692, from AQA's final June 2027 timetable. Speaking tests are held at school in April and May.
  'Spanish_AQA|gcse': [
    { paper: 'Listening', date: '2027-06-09', time: 'AM', duration: '35m F / 45m H' },
    { paper: 'Reading', date: '2027-06-09', time: 'AM', duration: '45m F / 1h H' },
    { paper: 'Writing', date: '2027-06-16', time: 'PM', duration: '1h 10m F / 1h 15m H' },
  ],
  // Edexcel GCSE Spanish 1SP1, from Pearson's final June 2027 timetable. Speaking tests are held at school in April and May.
  'Spanish_Edexcel|gcse': [
    { paper: 'Paper 2 — Listening', date: '2027-06-09', time: 'AM', duration: '45m F / 1h H' },
    { paper: 'Paper 3 — Reading', date: '2027-06-16', time: 'PM', duration: '45m F / 1h H' },
    { paper: 'Paper 4 — Writing', date: '2027-06-17', time: 'PM', duration: '1h 15m F / 1h 20m H' },
  ],
  // AQA GCSE German 8662, from AQA's final June 2027 timetable. Speaking tests are held at school in April and May.
  'German_AQA|gcse': [
    { paper: 'Listening', date: '2027-05-10', time: 'PM', duration: '35m F / 45m H' },
    { paper: 'Reading', date: '2027-05-10', time: 'PM', duration: '45m F / 1h H' },
    { paper: 'Writing', date: '2027-05-18', time: 'PM', duration: '1h 10m F / 1h 15m H' },
  ],
  // Edexcel GCSE German 1GN1, from Pearson's final June 2027 timetable. Speaking tests are held at school in April and May.
  'German_Edexcel|gcse': [
    { paper: 'Paper 2 — Listening', date: '2027-05-10', time: 'PM', duration: '45m F / 1h H' },
    { paper: 'Paper 3 — Reading', date: '2027-05-18', time: 'PM', duration: '45m F / 1h H' },
    { paper: 'Paper 4 — Writing', date: '2027-05-20', time: 'PM', duration: '1h 15m F / 1h 20m H' },
  ],
  // Eduqas GCSE Religious Studies C120 Route A, from Eduqas's final June 2027 timetable.
  'Religious Studies_Eduqas|gcse': [
    { paper: 'Component 1 — Religious, Philosophical and Ethical Studies', date: '2027-05-13', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Study of Christianity', date: '2027-05-21', time: 'AM', duration: '1h' },
    { paper: 'Component 3 — Study of a World Faith', date: '2027-06-07', time: 'AM', duration: '1h' },
  ],
  // OCR GCSE Religious Studies J625, from OCR's final June 2027 timetable. Students take two of papers 01 to 05 and one of papers 06 to 10.
  'Religious Studies_OCR|gcse': [
    { paper: 'Papers 01 to 05 — Beliefs, Teachings and Practices (two religions, 1h each)', date: '2027-05-13', time: 'AM', duration: '2h' },
    { paper: 'Papers 06 to 10 — Religion, Philosophy and Ethics in the Modern World', date: '2027-05-21', time: 'AM', duration: '2h' },
  ],
  // Edexcel GCSE Religious Studies B 1RB0, from Pearson's June 2027 final timetable. Students take two of the three papers.
  'Religious Studies_Edexcel|gcse': [
    { paper: 'Paper 1 — Religion and Ethics', date: '2027-05-13', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Religion, Peace and Conflict', date: '2027-05-21', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 3 — Religion, Philosophy and Social Justice', date: '2027-06-07', time: 'AM', duration: '1h 45m' },
  ],
  // AQA GCSE Religious Studies A 8062, from AQA's key-dates page for June 2027.
  'Religious Studies_AQA|gcse': [
    { paper: 'Paper 1 — The Study of Religions', date: '2027-05-13', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Thematic Studies', date: '2027-05-21', time: 'AM', duration: '1h 45m' },
  ],
  // AQA A-level English Literature A 7712, from AQA's June 2027 key dates.
  // AQA A-level English Literature B 7717, from AQA's June 2027 key dates.
  'English Literature_AQA B|alevel': [
    { paper: 'Paper 1 — Literary Genres', date: '2027-05-13', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Texts and Genres', date: '2027-05-20', time: 'AM', duration: '3h' },
  ],
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  // OCR H472, from OCR's final June 2027 timetable.
  // Eduqas A720, from the Eduqas June 2027 timetable.
  // Pearson Edexcel International GCSE Mathematics A 4MA1, from Pearson's final summer 2027 timetable. Foundation and Higher sit at the same time. A calculator is allowed in both papers.
  'Mathematics_Edexcel IGCSE|gcse': [
    { paper: 'Paper 1 (1F or 1H)', date: '2027-05-14', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 (2F or 2H)', date: '2027-05-27', time: 'AM', duration: '2h' },
  ],
  // AQA 7702, from AQA's June 2027 key dates.
  'English Language_AQA|alevel': [
    { paper: 'Paper 1 — Language, the Individual and Society', date: '2027-05-10', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Language Diversity and Change', date: '2027-05-17', time: 'AM', duration: '2h 30m' },
  ],
  // OCR H470, from OCR's final June 2027 timetable.
  'English Language_OCR|alevel': [
    { paper: 'Paper 1 — Exploring Language', date: '2027-05-10', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Dimensions of Linguistic Variation', date: '2027-05-17', time: 'AM', duration: '2h 30m' },
  ],
  // Edexcel 9EN0, from Pearson's final June 2027 GCE timetable.
  'English Language_Edexcel|alevel': [
    { paper: 'Paper 1 — Language Variation', date: '2027-05-10', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Child Language', date: '2027-05-17', time: 'AM', duration: '1h 15m' },
    { paper: 'Paper 3 — Investigating Language', date: '2027-05-26', time: 'PM', duration: '1h 45m' },
  ],
  // Eduqas A700, from Eduqas's final summer 2027 timetable.
  'English Language_Eduqas|alevel': [
    { paper: 'Component 1 — Language Concepts and Issues', date: '2027-05-10', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Language Change Over Time', date: '2027-05-18', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 3 — Creative and Critical Use of Language', date: '2027-05-26', time: 'PM', duration: '1h 45m' },
  ],
  // Pearson Edexcel International GCSE English Language A 4EA1, from Pearson's final summer 2027 timetable. Schools that do coursework (Paper 3) do not sit Paper 2.
  'English Language_Edexcel IGCSE|gcse': [
    { paper: 'Paper 1: Non-fiction Texts and Transactional Writing', date: '2027-05-24', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2: Poetry and Prose Texts and Imaginative Writing', date: '2027-06-08', time: 'AM', duration: '1h 30m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7132 (last sat in 2027), from AQA's key-dates page for the May/June 2027 series.
  'Business Studies_AQA 2027|alevel': [
    { paper: 'Paper 1 — Business 1', date: '2027-05-13', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Business 2', date: '2027-05-19', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Business 3', date: '2027-06-08', time: 'PM', duration: '2h' },
  ],
  // OCR H431 (last sat in 2027), from OCR's final June 2027 timetable.
  'Business Studies_OCR 2027|alevel': [
    { paper: 'Paper 1 — Operating in a Local Business Environment', date: '2027-05-13', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — The UK Business Environment', date: '2027-05-19', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — The Global Business Environment', date: '2027-06-08', time: 'PM', duration: '2h' },
  ],
  // Eduqas A510, from Eduqas's final summer 2027 timetable.
  'Business Studies_Eduqas|alevel': [
    { paper: 'Component 1 — Business Opportunities and Functions', date: '2027-05-13', time: 'PM', duration: '2h 15m' },
    { paper: 'Component 2 — Business Analysis and Strategy', date: '2027-05-19', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 3 — Business in a Changing World', date: '2027-06-08', time: 'PM', duration: '2h 15m' },
  ],
  // Pearson Edexcel International GCSE English Literature 4ET1, from Pearson's final summer 2027 timetable. Schools that do coursework (Paper 3) do not sit Paper 2.
  'English Literature_Edexcel IGCSE|gcse': [
    { paper: 'Paper 1: Poetry and Modern Prose', date: '2027-05-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 2: Modern Drama and Literary Heritage Texts', date: '2027-05-19', time: 'AM', duration: '1h 30m' },
  ],
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // OCR H505, from OCR's final June 2027 timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  // AQA 7042, from AQA's key-dates page for the May/June 2027 series.
  'History_AQA|alevel': [
    { paper: 'Component 1 — Breadth Study', date: '2027-05-19', time: 'PM', duration: '2h 30m' },
    { paper: 'Component 2 — Depth Study', date: '2027-05-26', time: 'AM', duration: '2h 30m' },
  ],
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // Edexcel GCSE Religious Studies A 1RA0 (Catholic Christianity), from Pearson's June 2027 final timetable. Students take Paper 3 or Paper 4.
  'Religious Studies_Edexcel Catholic|gcse': [
    { paper: 'Paper 1 — Catholic Christianity', date: '2027-05-13', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Second Religion', date: '2027-05-21', time: 'AM', duration: '50m' },
    { paper: 'Paper 3 or 4 — Philosophy and Ethics, or Textual Studies', date: '2027-06-07', time: 'AM', duration: '50m' },
  ],
  // AQA GCSE Religious Studies B 8063, from AQA's key-dates page for June 2027.
  'Religious Studies_AQA Catholic|gcse': [
    { paper: 'Paper 1 — Catholic Christianity', date: '2027-05-13', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Perspectives on Faith', date: '2027-05-21', time: 'AM', duration: '1h 45m' },
  ],
  // Eduqas GCSE Religious Studies C120 Route B, from Eduqas's final June 2027 timetable.
  'Religious Studies_Eduqas Catholic|gcse': [
    { paper: 'Component 1 — Foundational Catholic Theology', date: '2027-05-13', time: 'AM', duration: '1h 30m' },
    { paper: 'Component 2 — Applied Catholic Theology', date: '2027-05-21', time: 'AM', duration: '1h 30m' },
    { paper: 'Component 3 — Study of Judaism', date: '2027-06-07', time: 'AM', duration: '1h' },
  ],
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  // OCR H505, from OCR's final June 2027 timetable.
  'History_OCR|alevel': [
    { paper: 'Unit 3 — Thematic Study and Historical Interpretations', date: '2027-05-19', time: 'PM', duration: '2h 30m' },
    { paper: 'Unit 1 — British Period Study and Enquiry', date: '2027-05-26', time: 'AM', duration: '1h 30m' },
    { paper: 'Unit 2 — Non-British Period Study', date: '2027-06-14', time: 'AM', duration: '1h' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Pearson Edexcel GCSE Computer Science 1CP2, from Pearson's final summer 2027 timetable. Paper 2 is on screen.
  'Computer Science_Edexcel|gcse': [
    { paper: 'Paper 1 — Principles of Computer Science', date: '2027-05-10', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 2 — Application of Computational Thinking (on screen)', date: '2027-05-19', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Eduqas GCSE Mathematics C300, from Eduqas's final summer 2027 timetable. Foundation and Higher sit at the same time.
  'Mathematics_Eduqas|gcse': [
    { paper: 'Component 1 — Non-calculator', date: '2027-05-14', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 2 — Calculator allowed', date: '2027-05-27', time: 'AM', duration: '2h 15m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Eduqas GCSE Computer Science C500, from Eduqas's final summer 2027 timetable. Component 2 is on screen.
  'Computer Science_Eduqas|gcse': [
    { paper: 'Component 1 — Understanding Computer Science', date: '2027-05-10', time: 'AM', duration: '1h 45m' },
    { paper: 'Component 2 — Computer Programming (on screen)', date: '2027-05-19', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Pearson Edexcel GCSE Geography A 1GA0, from Pearson's final summer 2027 timetable.
  'Geography_Edexcel A|gcse': [
    { paper: 'Paper 1 — The Physical Environment', date: '2027-05-18', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — The Human Environment', date: '2027-05-26', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 3 — Geographical Investigations: Fieldwork and UK Challenges', date: '2027-06-10', time: 'PM', duration: '1h 30m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // OCR GCSE Geography A J383, from OCR's final summer 2027 timetable.
  'Geography_OCR A|gcse': [
    { paper: 'Paper 1 — Living in the UK Today', date: '2027-05-18', time: 'AM', duration: '1h' },
    { paper: 'Paper 2 — The World Around Us', date: '2027-05-26', time: 'PM', duration: '1h' },
    { paper: 'Paper 3 — Geographical Skills', date: '2027-06-10', time: 'PM', duration: '1h 30m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  // Eduqas GCSE Geography A C111, from Eduqas's final summer 2027 timetable.
  'Geography_Eduqas A|gcse': [
    { paper: 'Component 1 — Changing Physical and Human Landscapes', date: '2027-05-18', time: 'AM', duration: '1h 30m' },
    { paper: 'Component 2 — Environmental and Development Issues', date: '2027-05-26', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 3 — Applied Fieldwork Enquiry', date: '2027-06-10', time: 'PM', duration: '1h 30m' },
  ],
  // Eduqas GCSE Geography A C111, from Eduqas's final summer 2027 timetable.
  'Geography_Eduqas A|gcse': [
    { paper: 'Component 1 — Changing Physical and Human Landscapes', date: '2027-05-18', time: 'AM', duration: '1h 30m' },
    { paper: 'Component 2 — Environmental and Development Issues', date: '2027-05-26', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 3 — Applied Fieldwork Enquiry', date: '2027-06-10', time: 'PM', duration: '1h 30m' },
  ],
  // Edexcel 9HI0, from Pearson's final June 2027 GCE timetable.
  'History_Edexcel|alevel': [
    { paper: 'Paper 1 — Breadth Study with Interpretations', date: '2027-05-19', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 2 — Depth Study', date: '2027-05-26', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 3 — Themes in Breadth with Aspects in Depth', date: '2027-06-14', time: 'AM', duration: '2h 15m' },
  ],
  // Eduqas A-level Biology A400, from Eduqas's final summer 2027 timetable.
  'Biology_Eduqas|alevel': [
    { paper: 'Component 1 — Energy for Life', date: '2027-06-07', time: 'PM', duration: '2h' },
    { paper: 'Component 2 — Continuity of Life', date: '2027-06-14', time: 'AM', duration: '2h' },
    { paper: 'Component 3 — Requirements for Life', date: '2027-06-18', time: 'AM', duration: '2h' },
  ],
  // AQA A-level English Literature A 7712, from AQA's June 2027 key dates.
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  // OCR H472, from OCR's final June 2027 timetable.
  // Eduqas A720, from the Eduqas June 2027 timetable.
  // AQA A-level English Literature A 7712, from AQA's June 2027 key dates.
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  // OCR H472, from OCR's final June 2027 timetable.
  // Eduqas A720, from the Eduqas June 2027 timetable.
  // Eduqas A-level Chemistry A410, from Eduqas's final summer 2027 timetable.
  'Chemistry_Eduqas|alevel': [
    { paper: 'Component 1 — Physical and Inorganic Chemistry', date: '2027-05-28', time: 'AM', duration: '2h 30m' },
    { paper: 'Component 2 — Organic Chemistry and Analysis', date: '2027-06-10', time: 'AM', duration: '2h 30m' },
    { paper: 'Component 3 — Chemistry in Practice', date: '2027-06-17', time: 'AM', duration: '1h 15m' },
  ],
  // AQA A-level English Literature A 7712, from AQA's June 2027 key dates.
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  // OCR H472, from OCR's final June 2027 timetable.
  // Eduqas A720, from the Eduqas June 2027 timetable.
  // AQA A-level English Literature A 7712, from AQA's June 2027 key dates.
  'English Literature_AQA A|alevel': [
    { paper: 'Paper 1 — Love through the Ages', date: '2027-05-13', time: 'AM', duration: '3h' },
    { paper: 'Paper 2 — Texts in Shared Contexts', date: '2027-05-20', time: 'AM', duration: '2h 30m' },
  ],
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  // OCR H472, from OCR's final June 2027 timetable.
  // Eduqas A720, from the Eduqas June 2027 timetable.
  'English Literature_Eduqas|alevel': [
    { paper: 'Component 1 — Poetry', date: '2027-05-13', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Drama', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Component 3 — Unseen Texts', date: '2027-05-28', time: 'AM', duration: '2h' },
  ],
  // Eduqas A-level Physics A420, from Eduqas's final summer 2027 timetable.
  'Physics_Eduqas|alevel': [
    { paper: 'Component 1 — Newtonian Physics', date: '2027-05-21', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 2 — Electricity and the Universe', date: '2027-05-27', time: 'PM', duration: '2h' },
    { paper: 'Component 3 — Light, Nuclei and Options', date: '2027-06-08', time: 'AM', duration: '2h 15m' },
  ],
  // Edexcel 9ET0, from Pearson's final June 2027 GCE timetable.
  'English Literature_Edexcel|alevel': [
    { paper: 'Paper 1 — Drama', date: '2027-05-13', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Prose', date: '2027-05-20', time: 'AM', duration: '1h 15m' },
    { paper: 'Paper 3 — Poetry', date: '2027-05-28', time: 'AM', duration: '2h 15m' },
  ],
  // OCR H472, from OCR's final June 2027 timetable.
  'English Literature_OCR|alevel': [
    { paper: 'Component 01 — Drama and Poetry pre-1900', date: '2027-05-13', time: 'AM', duration: '2h 30m' },
    { paper: 'Component 02 — Comparative and Contextual Study', date: '2027-05-20', time: 'AM', duration: '2h 30m' },
  ],
  // Eduqas A-level Computer Science A500, from Eduqas's final summer 2027 timetable. Component 3 is the project.
  'Computer Science_Eduqas|alevel': [
    { paper: 'Component 1 — Programming and System Development', date: '2027-06-07', time: 'PM', duration: '2h 45m' },
    { paper: 'Component 2 — Computer Architecture, Data, Communication and Applications', date: '2027-06-15', time: 'AM', duration: '2h 45m' },
  ],
  // Eduqas A-level Economics A520, from Eduqas's final summer 2027 timetable.
  'Economics_Eduqas|alevel': [
    { paper: 'Component 1 — Economic Principles', date: '2027-05-10', time: 'AM', duration: '1h 30m' },
    { paper: 'Component 2 — Exploring Economic Behaviour', date: '2027-05-17', time: 'PM', duration: '2h 30m' },
    { paper: 'Component 3 — Evaluating Economic Models and Policies', date: '2027-06-07', time: 'AM', duration: '2h 30m' },
  ],
  // AQA 8132, from the final summer 2027 timetable.
  'Business Studies_AQA|gcse': [
    { paper: 'Paper 1 — Operations and HRM', date: '2027-05-12', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Marketing and Finance', date: '2027-05-21', time: 'PM', duration: '1h 45m' },
  ],
  // Edexcel 1BS0, from the final summer 2027 timetable.
  'Business Studies_Edexcel|gcse': [
    { paper: 'Paper 1 — Investigating Small Business', date: '2027-05-12', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Building a Business', date: '2027-05-21', time: 'PM', duration: '1h 45m' },
  ],
  // OCR J204, from the final summer 2027 timetable.
  'Business Studies_OCR|gcse': [
    { paper: 'Paper 1 — Business Activity, Marketing and People', date: '2027-05-12', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 2 — Operations, Finance and Influences on Business', date: '2027-05-21', time: 'PM', duration: '1h 30m' },
  ],
  // Eduqas C510, from the final summer 2027 timetable.
  'Business Studies_Eduqas|gcse': [
    { paper: 'Component 1 — Business Dynamics', date: '2027-05-12', time: 'PM', duration: '2h' },
    { paper: 'Component 2 — Business Considerations', date: '2027-05-21', time: 'PM', duration: '1h 30m' },
  ],
  // AQA 7162, from the final summer 2027 timetable.
  'Law_AQA|alevel': [
    { paper: 'Paper 1 — Legal System and Criminal Law', date: '2027-05-20', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Legal System and Law of Tort', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Legal System and Contract or Human Rights', date: '2027-06-10', time: 'PM', duration: '2h' },
  ],
  // OCR H418, from the final summer 2027 timetable.
  'Law_OCR|alevel': [
    { paper: 'Component 1 — The Legal System and Criminal Law', date: '2027-05-20', time: 'PM', duration: '2h' },
    { paper: 'Component 2 — Law Making and the Law of Tort', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Component 3 or 4 — The Nature of Law, with Human Rights or Contract', date: '2027-06-10', time: 'PM', duration: '2h' },
  ],
  // Eduqas A150, from the final summer 2027 timetable.
  'Law_Eduqas|alevel': [
    { paper: 'Component 1 — The Nature of Law and the Legal System', date: '2027-05-20', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 2 — Substantive Law in Practice', date: '2027-05-27', time: 'AM', duration: '2h 15m' },
    { paper: 'Component 3 — Perspectives on Substantive Law', date: '2027-06-10', time: 'PM', duration: '2h 15m' },
  ],
  // AQA 7062, from the final summer 2027 timetable.
  'Religious Studies_AQA|alevel': [
    { paper: 'Component 1 — Philosophy of Religion and Ethics', date: '2027-05-27', time: 'AM', duration: '3h' },
    { paper: 'Component 2 — Study of Religion and Dialogues', date: '2027-06-08', time: 'AM', duration: '3h' },
  ],
  // Edexcel 9RS0, from the final summer 2027 timetable.
  'Religious Studies_Edexcel|alevel': [
    { paper: 'Paper 1 — Philosophy of Religion', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Religion and Ethics', date: '2027-06-08', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — New Testament Studies', date: '2027-06-16', time: 'AM', duration: '2h' },
    { paper: 'Paper 4 — Study of Religion', date: '2027-06-21', time: 'PM', duration: '2h' },
  ],
  // OCR H573, from the final summer 2027 timetable.
  'Religious Studies_OCR|alevel': [
    { paper: 'Component 1 — Philosophy of Religion', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Religion and Ethics', date: '2027-06-08', time: 'AM', duration: '2h' },
    { paper: 'Component 3 — Developments in Religious Thought', date: '2027-06-16', time: 'AM', duration: '2h' },
  ],
  // Eduqas A120, from the final summer 2027 timetable.
  'Religious Studies_Eduqas|alevel': [
    { paper: 'Component 1 — A Study of Religion', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Philosophy of Religion', date: '2027-06-08', time: 'AM', duration: '2h' },
    { paper: 'Component 3 — Religion and Ethics', date: '2027-06-16', time: 'AM', duration: '2h' },
  ],
  // AQA 8182, from the final summer 2027 timetable.
  'Psychology_AQA|gcse': [
    { paper: 'Paper 1 — Cognition and Behaviour', date: '2027-05-10', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Social Context and Behaviour', date: '2027-05-17', time: 'PM', duration: '1h 45m' },
  ],
  // Edexcel 1PS0, from the final summer 2027 timetable.
  'Psychology_Edexcel|gcse': [
    { paper: 'Paper 1 — Development, Memory, Problems, Brain, Social Influence', date: '2027-05-10', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Options and Research Methods', date: '2027-05-17', time: 'PM', duration: '1h 20m' },
  ],
  // OCR J203, from the final summer 2027 timetable.
  'Psychology_OCR|gcse': [
    { paper: 'Component 01 — Studies and Applications in Psychology 1', date: '2027-05-10', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 02 — Studies and Applications in Psychology 2', date: '2027-05-17', time: 'PM', duration: '1h 30m' },
  ],
  // AQA 8192, from the final summer 2027 timetable.
  'Sociology_AQA|gcse': [
    { paper: 'Paper 1 — The Sociology of Families and Education', date: '2027-05-11', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — The Sociology of Crime and Deviance and Social Stratification', date: '2027-05-18', time: 'PM', duration: '1h 45m' },
  ],
  // Eduqas C200, from the final summer 2027 timetable.
  'Sociology_Eduqas|gcse': [
    { paper: 'Component 1 — Understanding Social Processes', date: '2027-05-11', time: 'PM', duration: '1h 45m' },
    { paper: 'Component 2 — Understanding Social Structures', date: '2027-05-18', time: 'PM', duration: '1h 45m' },
  ],
  // AQA 8136, from the final summer 2027 timetable.
  'Economics_AQA|gcse': [
    { paper: 'Paper 1 — How Markets Work', date: '2027-05-13', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — How the Economy Works', date: '2027-05-25', time: 'PM', duration: '1h 45m' },
  ],
  // OCR J205, from the final summer 2027 timetable.
  'Economics_OCR|gcse': [
    { paper: 'Component 01 — Introduction to Economics', date: '2027-05-13', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 02 — National and International Economics', date: '2027-05-25', time: 'PM', duration: '1h 30m' },
  ],
  // AQA 8382, from the final summer 2027 timetable.
  'Statistics_AQA|gcse': [
    { paper: 'Paper 1', date: '2027-06-07', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2', date: '2027-06-16', time: 'AM', duration: '1h 45m' },
  ],
  // Edexcel 1ST0, from the final summer 2027 timetable.
  'Statistics_Edexcel|gcse': [
    { paper: 'Paper 1', date: '2027-06-07', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 2', date: '2027-06-16', time: 'AM', duration: '1h 30m' },
  ],
  // AQA 8582, from the final summer 2027 timetable.
  'Physical Education_AQA|gcse': [
    { paper: 'Paper 1 — The Human Body and Movement in Physical Activity and Sport', date: '2027-05-13', time: 'PM', duration: '1h 15m' },
    { paper: 'Paper 2 — Socio-cultural Influences and Well-being in Physical Activity and Sport', date: '2027-05-20', time: 'PM', duration: '1h 15m' },
  ],
  // Edexcel 1PE0, from the final summer 2027 timetable.
  'Physical Education_Edexcel|gcse': [
    { paper: 'Paper 1 — Fitness and Body Systems', date: '2027-05-13', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 2 — Health and Performance', date: '2027-05-20', time: 'PM', duration: '1h 15m' },
  ],
  // OCR J587, from the final summer 2027 timetable.
  'Physical Education_OCR|gcse': [
    { paper: 'Paper 1 — Physical Factors Affecting Performance', date: '2027-05-13', time: 'PM', duration: '1h' },
    { paper: 'Paper 2 — Socio-cultural Issues and Sports Psychology', date: '2027-05-20', time: 'PM', duration: '1h' },
  ],
  // Eduqas C550, from the final summer 2027 timetable.
  'Physical Education_Eduqas|gcse': [
    { paper: 'Component 1 — Introduction to Physical Education and Sport', date: '2027-05-13', time: 'PM', duration: '2h' },
  ],
  // AQA 7582, from the final summer 2027 timetable.
  'Physical Education_AQA|alevel': [
    { paper: 'Paper 1 — Factors Affecting Participation in Physical Activity and Sport', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Factors Affecting Optimal Performance in Physical Activity and Sport', date: '2027-05-27', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9PE0, from the final summer 2027 timetable.
  'Physical Education_Edexcel|alevel': [
    { paper: 'Component 1 — Scientific Principles of Physical Education', date: '2027-05-20', time: 'AM', duration: '2h 30m' },
    { paper: 'Component 2 — Psychological and Social Principles of Physical Education', date: '2027-05-27', time: 'PM', duration: '2h' },
  ],
  // OCR H555, from the final summer 2027 timetable.
  'Physical Education_OCR|alevel': [
    { paper: 'Component 01 — Physiological Factors Affecting Performance', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Component 02 — Psychological Factors Affecting Performance', date: '2027-05-27', time: 'PM', duration: '1h' },
    { paper: 'Component 03 — Socio-cultural Issues in Physical Activity and Sport', date: '2027-06-11', time: 'AM', duration: '1h' },
  ],
  // Eduqas A550, from the final summer 2027 timetable.
  'Physical Education_Eduqas|alevel': [
    { paper: 'Component 1 — Exploring Physical Education', date: '2027-05-20', time: 'AM', duration: '2h' },
    { paper: 'Component 2 — Evaluating Physical Education', date: '2027-05-27', time: 'PM', duration: '2h' },
  ],
  // AQA 7572, from the final summer 2027 timetable.
  'Media Studies_AQA|alevel': [
    { paper: 'Media One', date: '2027-05-12', time: 'PM', duration: '2h' },
    { paper: 'Media Two', date: '2027-05-21', time: 'PM', duration: '2h' },
  ],
  // OCR H409, from the final summer 2027 timetable.
  'Media Studies_OCR|alevel': [
    { paper: 'Component 01 — Media Messages', date: '2027-05-12', time: 'PM', duration: '2h' },
    { paper: 'Component 02 — Evolving Media', date: '2027-05-21', time: 'PM', duration: '2h' },
  ],
  // Eduqas A680, from the final summer 2027 timetable.
  'Media Studies_Eduqas|alevel': [
    { paper: 'Component 1 — Media Products, Industries and Audiences', date: '2027-05-12', time: 'PM', duration: '2h 15m' },
    { paper: 'Component 2 — Media Forms and Products in Depth', date: '2027-05-21', time: 'PM', duration: '2h 30m' },
  ],
  // AQA 7652, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'French_AQA|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Writing', date: '2027-06-07', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Writing', date: '2027-06-15', time: 'AM', duration: '2h' },
  ],
  // Edexcel 9FR0, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'French_Edexcel|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Translation', date: '2027-06-07', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Written Response to Works and Translation', date: '2027-06-15', time: 'AM', duration: '2h 40m' },
  ],
  // AQA 7692, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'Spanish_AQA|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Writing', date: '2027-05-27', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Writing', date: '2027-06-08', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9SP0, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'Spanish_Edexcel|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Translation', date: '2027-05-27', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Written Response to Works and Translation', date: '2027-06-08', time: 'PM', duration: '2h 40m' },
  ],
  // AQA 7662, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'German_AQA|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Writing', date: '2027-05-19', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Writing', date: '2027-05-26', time: 'AM', duration: '2h' },
  ],
  // Edexcel 9GN0, from the final summer 2027 timetable. The speaking test is held at school in April and May.
  'German_Edexcel|alevel': [
    { paper: 'Paper 1 — Listening, Reading and Translation', date: '2027-05-19', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Written Response to Works and Translation', date: '2027-05-26', time: 'AM', duration: '2h 40m' },
  ],
  'Politics_AQA|alevel': [
    { paper: 'Paper 1 — Government and Politics of the UK', date: '2027-05-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Government and Politics of the USA & Comparative', date: '2027-05-24', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Political Ideas', date: '2027-06-15', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9PL0, from Pearson's FINAL GCE Summer 2027 timetable. Paper 3 is
  // one slot: students sit either 3A (USA) or 3B (Global), both 15 June PM.
  'Politics_Edexcel|alevel': [
    { paper: 'Paper 1 — UK Politics and Core Political Ideas', date: '2027-05-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — UK Government and Non-core Political Ideas', date: '2027-05-24', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Comparative Politics (3A USA or 3B Global)', date: '2027-06-15', time: 'PM', duration: '2h' },
  ],
  // Edexcel 9BS0, from Pearson's FINAL GCE Summer 2027 timetable
  // (gce-summer-2027-final.pdf) — the by-date and by-subject tables agree.
  'Business Studies_Edexcel|alevel': [
    { paper: 'Paper 1 — Marketing, People & Global Businesses', date: '2027-05-13', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Business Activities, Decisions & Strategy', date: '2027-05-19', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Investigating Business in a Competitive Environment', date: '2027-06-08', time: 'PM', duration: '2h' },
  ],
  'Computer Science_AQA|alevel': [
    { paper: 'Paper 1 — On-screen Programming', date: '2026-06-11', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Written Theory', date: '2026-06-18', time: 'PM', duration: '2h 30m' },
  ],
  'Mathematics_OCR|gcse': [
    { paper: 'Paper 1 — Non-Calculator', date: '2026-06-04', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 2 — Calculator', date: '2026-06-09', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 3 — Calculator', date: '2026-06-18', time: 'AM', duration: '1h 30m' },
  ],
  // Edexcel 1MA1, from Pearson's FINAL GCSE Summer 2027 timetable
  // (gcse-summer-2027final.pdf) — the by-date and by-subject tables agree.
  // Foundation and Higher papers sit in the same slot.
  'Mathematics_Edexcel|gcse': [
    { paper: 'Paper 1 — Non-Calculator', date: '2027-05-14', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 2 — Calculator', date: '2027-05-27', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 3 — Calculator', date: '2027-06-14', time: 'AM', duration: '1h 30m' },
  ],
  'Mathematics_OCR|alevel': [
    { paper: 'Paper 1 — Pure Mathematics', date: '2026-06-03', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Pure Mathematics & Statistics', date: '2026-06-11', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Pure Mathematics & Mechanics', date: '2026-06-18', time: 'PM', duration: '2h' },
  ],
  'Mathematics_AQA': [
    { paper: 'Paper 1 — Pure Mathematics', date: '2026-06-03', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Pure & Mechanics', date: '2026-06-11', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Pure & Statistics', date: '2026-06-18', time: 'PM', duration: '2h' },
  ],
  'Mathematics_Edexcel': [
    { paper: 'Paper 1 — Pure Mathematics 1', date: '2026-06-03', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Pure Mathematics 2', date: '2026-06-11', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Statistics & Mechanics', date: '2026-06-18', time: 'PM', duration: '2h' },
  ],
  'Further Mathematics_Edexcel': [
    { paper: 'Paper 1 — Core Pure 1', date: '2026-06-12', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 2 — Core Pure 2', date: '2026-06-19', time: 'AM', duration: '1h 30m' },
    { paper: 'Paper 3 — Option (FM1/FS1/FP1/FD1)', date: '2026-06-23', time: 'PM', duration: '1h 30m' },
    { paper: 'Paper 4 — Option (FM2/FS2/FP2/FD2)', date: '2026-06-26', time: 'AM', duration: '1h 30m' },
  ],
  'Further Mathematics_AQA': [
    { paper: 'Paper 1 — Pure Core', date: '2026-06-11', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Pure Core', date: '2026-06-18', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Mechanics (or Statistics/Discrete)', date: '2026-06-24', time: 'PM', duration: '2h' },
  ],
  'Further Mathematics_OCR A': [
    { paper: 'Paper 1 (Y540) — Core Pure', date: '2026-06-11', time: 'AM', duration: '2h 40m' },
    { paper: 'Paper 2 — Option A (Y541 Stats / Y542 Mech / Y543 Discrete)', date: '2026-06-18', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Option B (Y541 Stats / Y542 Mech / Y543 Discrete)', date: '2026-06-24', time: 'PM', duration: '2h 15m' },
  ],
  'Further Mathematics_OCR B': [
    { paper: 'Paper 1 (Y420) — Core Pure', date: '2026-06-12', time: 'AM', duration: '2h 40m' },
    { paper: 'Paper 2 (Y421) — Core Pure', date: '2026-06-19', time: 'AM', duration: '2h 40m' },
    { paper: 'Paper 3 — Option (Y432/Y433/Y434)', date: '2026-06-25', time: 'PM', duration: '1h 45m' },
  ],
  'Biology_AQA': [
    { paper: 'Paper 1', date: '2026-06-04', time: 'PM', duration: '2h' },
    { paper: 'Paper 2', date: '2026-06-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 3', date: '2026-06-16', time: 'AM', duration: '2h' },
  ],
  'Biology_AQA|gcse': [
    { paper: 'Paper 1 — Topics 4.1–4.4', date: '2026-05-19', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 4.5–4.7', date: '2026-06-10', time: 'PM', duration: '1h 45m' },
  ],
  'Biology_Edexcel|gcse': [
    { paper: 'Paper 1 — Topics 1–5', date: '2026-05-14', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 1, 6–9', date: '2026-06-09', time: 'AM', duration: '1h 45m' },
  ],
  'Biology_Edexcel A': [
    { paper: 'Paper 1', date: '2026-06-04', time: 'PM', duration: '2h' },
    { paper: 'Paper 2', date: '2026-06-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 3', date: '2026-06-16', time: 'AM', duration: '2h' },
  ],
  'Biology_Edexcel B': [
    { paper: 'Paper 1', date: '2026-06-04', time: 'PM', duration: '2h' },
    { paper: 'Paper 2', date: '2026-06-12', time: 'AM', duration: '2h' },
    { paper: 'Paper 3', date: '2026-06-16', time: 'AM', duration: '2h' },
  ],
  'Biology_OCR A': [
    { paper: 'Paper 1 — Biological Processes', date: '2026-06-05', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 2 — Biological Diversity', date: '2026-06-13', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Unified Biology', date: '2026-06-18', time: 'AM', duration: '1h 30m' },
  ],
  'Biology_OCR A|gcse': [
    { paper: 'Paper 1 — Topics B1, B2, B3 + PAGs', date: '2026-05-19', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics B4, B5, B6 + PAGs', date: '2026-06-10', time: 'PM', duration: '1h 45m' },
  ],
  'Biology_OCR B': [
    { paper: 'Paper 1', date: '2026-06-05', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 2', date: '2026-06-13', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3', date: '2026-06-18', time: 'AM', duration: '1h 30m' },
  ],
  'Chemistry_AQA': [
    { paper: 'Paper 1 — Inorganic & Physical', date: '2026-06-02', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Organic & Physical', date: '2026-06-09', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Unified', date: '2026-06-15', time: 'AM', duration: '2h' },
  ],
  // AQA 8462, from AQA's key-dates page for the May/June 2027 series.
  'Chemistry_AQA|gcse': [
    { paper: 'Paper 1 — Topics 4.1–4.5', date: '2027-05-17', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 4.6–4.10', date: '2027-06-15', time: 'AM', duration: '1h 45m' },
  ],
  'Chemistry_Edexcel': [
    { paper: 'Paper 1 — Advanced Inorganic & Physical', date: '2026-06-02', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Advanced Organic & Physical', date: '2026-06-09', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 3 — General & Practical', date: '2026-06-15', time: 'AM', duration: '2h 30m' },
  ],
  // Edexcel 1CH0, from Pearson's FINAL GCSE Summer 2027 timetable
  // (gcse-summer-2027final.pdf) — the by-date and by-subject tables agree.
  'Chemistry_Edexcel|gcse': [
    { paper: 'Paper 1 — Topics 1–5', date: '2027-05-17', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 1, 6–9', date: '2027-06-15', time: 'AM', duration: '1h 45m' },
  ],
  'Chemistry_OCR A': [
    { paper: 'Paper 1 — Periodic Table & Energy', date: '2026-06-02', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Synthesis & Analytical', date: '2026-06-09', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Unified Chemistry', date: '2026-06-15', time: 'AM', duration: '1h 30m' },
  ],
  // OCR J248, from OCR's June 2027 final exam timetable (GCSE and Cambridge
  // Nationals). Foundation papers 1/2 and Higher papers 3/4 share the slots.
  'Chemistry_OCR A|gcse': [
    { paper: 'Papers 1 & 3 — Topics C1–C3', date: '2027-05-17', time: 'AM', duration: '1h 45m' },
    { paper: 'Papers 2 & 4 — Topics C4–C6', date: '2027-06-15', time: 'AM', duration: '1h 45m' },
  ],
  // OCR J258, from OCR's June 2027 final exam timetable (GCSE and Cambridge
  // Nationals). Foundation papers 1/2 and Higher papers 3/4 share the slots.
  'Chemistry_OCR B|gcse': [
    { paper: 'Breadth in chemistry — Papers 1 & 3', date: '2027-05-17', time: 'AM', duration: '1h 45m' },
    { paper: 'Depth in chemistry — Papers 2 & 4', date: '2027-06-15', time: 'AM', duration: '1h 45m' },
  ],
  'Chemistry_OCR B': [
    { paper: 'Paper 1 — Fundamentals', date: '2026-06-02', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Scientific Literacy', date: '2026-06-09', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Practical Skills', date: '2026-06-15', time: 'AM', duration: '1h 30m' },
  ],
  'Physics_AQA': [
    { paper: 'Paper 1 — Sections 1–5 & 6.1', date: '2026-05-20', time: 'PM', duration: '2h' },
    { paper: 'Paper 2 — Sections 6.2–8', date: '2026-06-01', time: 'AM', duration: '2h' },
    { paper: 'Paper 3 — Practical & Option', date: '2026-06-08', time: 'AM', duration: '2h' },
  ],
  // AQA Trilogy 8464, from AQA's key-dates page for the May/June 2027 series.
  'Combined Science_AQA|gcse': [
    { paper: 'Biology Paper 1 — Topics 4.1–4.4', date: '2027-05-11', time: 'AM', duration: '1h 15m' },
    { paper: 'Chemistry Paper 1 — Topics 5.1–5.5', date: '2027-05-17', time: 'AM', duration: '1h 15m' },
    { paper: 'Physics Paper 1 — Topics 6.1–6.4', date: '2027-05-25', time: 'AM', duration: '1h 15m' },
    { paper: 'Biology Paper 2 — Topics 4.5–4.7', date: '2027-06-10', time: 'AM', duration: '1h 15m' },
    { paper: 'Chemistry Paper 2 — Topics 5.6–5.10', date: '2027-06-15', time: 'AM', duration: '1h 15m' },
    { paper: 'Physics Paper 2 — Topics 6.5–6.7', date: '2027-06-18', time: 'AM', duration: '1h 15m' },
  ],
  'Physics_AQA|gcse': [
    { paper: 'Paper 1 — Topics 4.1–4.4', date: '2026-05-22', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 4.5–4.8', date: '2026-06-05', time: 'PM', duration: '1h 45m' },
  ],
  'Physics_Edexcel': [
    { paper: 'Paper 1 — Advanced Physics I', date: '2026-05-20', time: 'PM', duration: '1h 45m' },
    { paper: 'Paper 2 — Advanced Physics II', date: '2026-06-01', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 3 — General & Practical', date: '2026-06-08', time: 'AM', duration: '2h 30m' },
  ],
  'Physics_Edexcel|gcse': [
    { paper: 'Paper 1 — Topics 1–7',  date: '2026-05-22', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Topics 1, 8–15', date: '2026-06-05', time: 'PM', duration: '1h 45m' },
  ],
  'Physics_OCR A|gcse': [
    { paper: 'Paper 1 — Physics Topics P1–P4', date: '2026-05-22', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Physics Topics P5–P8', date: '2026-06-05', time: 'PM', duration: '1h 45m' },
  ],
  'Physics_OCR A': [
    { paper: 'Paper 1 — Modelling Physics', date: '2026-05-20', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 2 — Exploring Physics', date: '2026-06-01', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Unified Physics', date: '2026-06-08', time: 'AM', duration: '1h 30m' },
  ],
  'Physics_OCR B': [
    { paper: 'Paper 1 — Fundamentals', date: '2026-05-20', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 2 — Scientific Literacy', date: '2026-06-01', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 3 — Practical Skills', date: '2026-06-08', time: 'AM', duration: '1h 30m' },
  ],
  'Physics_OCR B|gcse': [
    { paper: 'Paper 1 — Breadth in Physics (P1, P2, P3)', date: '2026-05-22', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Depth in Physics (P4, P5, P6)',   date: '2026-06-05', time: 'PM', duration: '1h 45m' },
  ],
  'Economics_AQA': [
    { paper: 'Paper 1 — Markets & Market Failure', date: '2026-05-11', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — National & International', date: '2026-05-18', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Economic Principles', date: '2026-06-04', time: 'AM', duration: '2h' },
  ],
  'Economics_Edexcel A': [
    { paper: 'Paper 1 — Markets & Business', date: '2026-05-11', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — National & Global', date: '2026-05-18', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Microeconomics & Macro', date: '2026-06-04', time: 'AM', duration: '2h' },
  ],
  'Economics_Edexcel B': [
    { paper: 'Paper 1 — Markets, Consumers & Firms', date: '2026-05-11', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — The Wider Economy', date: '2026-05-18', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Business & Economy', date: '2026-06-04', time: 'AM', duration: '2h' },
  ],
  'Economics_OCR': [
    { paper: 'Paper 1 — Microeconomics', date: '2026-05-11', time: 'AM', duration: '2h' },
    { paper: 'Paper 2 — Macroeconomics', date: '2026-05-18', time: 'PM', duration: '2h' },
    { paper: 'Paper 3 — Themes in Economics', date: '2026-06-04', time: 'AM', duration: '2h' },
  ],
  'Geography_AQA': [
    { paper: 'Paper 1 — Physical Geography', date: '2026-05-12', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Human Geography', date: '2026-05-21', time: 'PM', duration: '2h 30m' },
  ],
  'Geography_Edexcel': [
    { paper: 'Paper 1 — Physical Systems', date: '2026-05-12', time: 'AM', duration: '2h 15m' },
    { paper: 'Paper 2 — Human Systems', date: '2026-05-21', time: 'PM', duration: '2h 15m' },
    { paper: 'Paper 3 — Synoptic Investigation', date: '2026-06-08', time: 'PM', duration: '2h 15m' },
  ],
  'Geography_OCR': [
    { paper: 'Paper 1 — Physical Systems', date: '2026-05-12', time: 'AM', duration: '2h 30m' },
    { paper: 'Paper 2 — Human Interactions', date: '2026-05-21', time: 'PM', duration: '2h 30m' },
    { paper: 'Paper 3 — Geographical Debates', date: '2026-06-08', time: 'PM', duration: '2h 30m' },
  ],
  'Geography_Eduqas|gcse': [
    { paper: 'Component 1 — Investigating Geographical Issues', date: '2026-05-13', time: 'AM', duration: '1h 45m' },
    { paper: 'Component 2 — Problem Solving Geography', date: '2026-05-22', time: 'PM', duration: '1h 30m' },
    { paper: 'Component 3 — Applied Fieldwork Enquiry', date: '2026-06-09', time: 'AM', duration: '1h 30m' },
  ],
  'Geography_Eduqas|alevel': [
    { paper: 'Component 1 — Changing Landscapes & Changing Places', date: '2026-05-19', time: 'AM', duration: '1h 45m' },
    { paper: 'Component 2 — Global Systems & Global Governance', date: '2026-05-27', time: 'PM', duration: '2h' },
    { paper: 'Component 3 — Contemporary Themes', date: '2026-06-04', time: 'AM', duration: '2h 15m' },
  ],
  // AQA 8700, from AQA's key-dates page for the May/June 2027 series.
  'English Language_AQA|gcse': [
    { paper: 'Paper 1 — Explorations in Creative Reading and Writing', date: '2027-05-24', time: 'AM', duration: '1h 45m' },
    { paper: 'Paper 2 — Writers\' Viewpoints and Perspectives', date: '2027-06-08', time: 'AM', duration: '1h 45m' },
  ],
};
