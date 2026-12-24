/* ═══════════════════════════════════════
   DIAGNOSTIC PAGE MAP
   ────────────────────────────────────────
   Which diagnostic page belongs to a given subject + board + level.

   Keys are "Subject_Board" with an optional "|gcse" / "|alevel" suffix, and
   the suffixed key wins when present — the same convention as
   practice-bank-config.js and _lvSuffix() in breakdown.html.

   This is deliberately ONLY the page paths. The full DIAG_TOPICS objects in
   Dashboard.html and breakdown.html also carry per-topic lists, and those two
   copies have drifted apart (different descriptions, and breakdown.html has
   topics Dashboard.html lacks). Merging those is a separate job; the page
   paths, however, agree in both files, so they are safe to share.

   Used by class.html to link a class at its own level — NOT the viewer's,
   which is what the localStorage-based helpers elsewhere would give you.
═══════════════════════════════════════ */
(function () {
  'use strict';

  const DIAGNOSTIC_PAGES = {
    'Biology_AQA':                   'diagnostics/biology-aqa-diagnostic.html',
    'Biology_AQA|gcse':              'diagnostics/biology-aqa-gcse-diagnostic.html',
    'Biology_Edexcel A':             'diagnostics/biology-edexcel-a-diagnostic.html',
    'Biology_Edexcel B':             'diagnostics/biology-edexcel-b-diagnostic.html',
    'Biology_Edexcel|gcse':          'diagnostics/biology-edexcel-gcse-diagnostic.html',
    'Biology_Edexcel IGCSE|gcse':    'diagnostics/biology-edexcel-igcse-diagnostic.html',
    'Biology_OCR A':                 'diagnostics/biology-ocr-a-diagnostic.html',
    'Biology_OCR A|gcse':            'diagnostics/biology-ocr-a-gcse-diagnostic.html',
    'Biology_OCR B':                 'diagnostics/biology-ocr-b-diagnostic.html',
    'Biology_OCR B|gcse':            'diagnostics/biology-ocr-b-gcse-diagnostic.html',
    'Chemistry_AQA':                 'diagnostics/chemistry-aqa-diagnostic.html',
    'Chemistry_AQA|gcse':            'diagnostics/chemistry-aqa-gcse-diagnostic.html',
    'Chemistry_Edexcel':             'diagnostics/chemistry-edexcel-diagnostic.html',
    'Chemistry_Edexcel|gcse':        'diagnostics/chemistry-edexcel-gcse-diagnostic.html',
    'Chemistry_OCR A':               'diagnostics/chemistry-ocr-a-diagnostic.html',
    'Chemistry_OCR A|gcse':          'diagnostics/chemistry-ocr-a-gcse-diagnostic.html',
    'Chemistry_OCR B|gcse':          'diagnostics/chemistry-ocr-b-gcse-diagnostic.html',
    'Chemistry_OCR B':               'diagnostics/chemistry-ocr-b-diagnostic.html',
    'Computer Science_AQA|alevel':   'diagnostics/cs-aqa-alevel-diagnostic.html',
    'Computer Science_AQA|gcse':     'diagnostics/cs-aqa-gcse-diagnostic.html',
    'Computer Science_OCR':          'diagnostics/cs-ocr-gcse-diagnostic.html',
    'Computer Science_OCR|alevel':   'diagnostics/cs-ocr-alevel-diagnostic.html',
    'Economics_AQA':                 'diagnostics/economics-aqa-diagnostic.html',
    'Economics_Edexcel A':           'diagnostics/economics-edexcel-a-diagnostic.html',
    'Economics_Edexcel B':           'diagnostics/economics-edexcel-b-diagnostic.html',
    'Economics_OCR':                 'diagnostics/economics-ocr-diagnostic.html',
    'English Language_AQA|gcse':     'diagnostics/english-language-aqa-gcse-diagnostic.html',
    'Further Mathematics_AQA':       'diagnostics/further-maths-aqa-diagnostic.html',
    'Further Mathematics_Edexcel':   'diagnostics/further-maths-edexcel-diagnostic.html',
    'Further Mathematics_OCR A':     'diagnostics/further-maths-ocr-diagnostic.html',
    'Further Mathematics_OCR B':     'diagnostics/further-maths-ocr-b-diagnostic.html',
    'Geography_AQA':                 'diagnostics/geography-aqa-diagnostic.html',
    'Geography_Edexcel':             'diagnostics/geography-edexcel-diagnostic.html',
    'Geography_Eduqas|alevel':       'diagnostics/geography-eduqas-alevel-diagnostic.html',
    'Combined Science_AQA|gcse':     'diagnostics/combined-science-aqa-gcse-diagnostic.html',
    'Geography_AQA|gcse':            'diagnostics/geography-aqa-gcse-diagnostic.html',
    'Geography_Edexcel|gcse':        'diagnostics/geography-edexcel-gcse-diagnostic.html',
    'Geography_OCR|gcse':            'diagnostics/geography-ocr-gcse-diagnostic.html',
    'Geography_Eduqas|gcse':         'diagnostics/geography-eduqas-gcse-diagnostic.html',
    'Geography_OCR':                 'diagnostics/geography-ocr-diagnostic.html',
    'Mathematics_AQA':               'diagnostics/maths-aqa-diagnostic.html',
    'Mathematics_Edexcel':           'diagnostics/maths-edexcel-diagnostic.html',
    'Mathematics_OCR|alevel':        'diagnostics/maths-ocr-alevel-diagnostic.html',
    'Mathematics_OCR|gcse':          'diagnostics/maths-ocr-gcse-diagnostic.html',
    'Mathematics_AQA|gcse':          'diagnostics/maths-aqa-gcse-diagnostic.html',
    'Mathematics_Edexcel|gcse':      'diagnostics/maths-edexcel-gcse-diagnostic.html',
    'Mathematics_OCR B|alevel':      'diagnostics/maths-ocr-b-alevel-diagnostic.html',
    'Physics_AQA':                   'diagnostics/physics-aqa-diagnostic.html',
    'Physics_AQA|gcse':              'diagnostics/physics-aqa-gcse-diagnostic.html',
    'Physics_Edexcel':               'diagnostics/physics-edexcel-diagnostic.html',
    'Physics_Edexcel|gcse':          'diagnostics/physics-edexcel-gcse-diagnostic.html',
    'Physics_OCR A':                 'diagnostics/physics-ocr-a-diagnostic.html',
    'Physics_OCR A|gcse':            'diagnostics/physics-ocr-a-gcse-diagnostic.html',
    'Physics_OCR B':                 'diagnostics/physics-ocr-b-diagnostic.html',
    'Physics_OCR B|gcse':            'diagnostics/physics-ocr-b-gcse-diagnostic.html',
    'Psychology_AQA|alevel': 'diagnostics/psychology-aqa-alevel-diagnostic.html',
    'Combined Science_Edexcel|gcse': 'diagnostics/combined-science-edexcel-gcse-diagnostic.html',
    'Combined Science_OCR A|gcse': 'diagnostics/combined-science-ocr-a-gcse-diagnostic.html',
    'Combined Science_OCR B|gcse': 'diagnostics/combined-science-ocr-b-gcse-diagnostic.html',
    'English Language_Edexcel|gcse': 'diagnostics/english-language-edexcel-gcse-diagnostic.html',
    'English Language_OCR|gcse': 'diagnostics/english-language-ocr-gcse-diagnostic.html',
    'English Language_Eduqas|gcse': 'diagnostics/english-language-eduqas-gcse-diagnostic.html',
    'Psychology_Edexcel|alevel': 'diagnostics/psychology-edexcel-alevel-diagnostic.html',
    'Psychology_OCR|alevel': 'diagnostics/psychology-ocr-alevel-diagnostic.html',
    'Psychology_Eduqas|alevel': 'diagnostics/psychology-eduqas-alevel-diagnostic.html',
    'History_AQA|gcse': 'diagnostics/history-aqa-gcse-diagnostic.html',
    'History_Edexcel|gcse': 'diagnostics/history-edexcel-gcse-diagnostic.html',
    'History_OCR A|gcse': 'diagnostics/history-ocr-a-gcse-diagnostic.html',
    'History_OCR B|gcse': 'diagnostics/history-ocr-b-gcse-diagnostic.html',
    'Sociology_AQA|alevel': 'diagnostics/sociology-aqa-alevel-diagnostic.html',
    'Sociology_OCR|alevel': 'diagnostics/sociology-ocr-alevel-diagnostic.html',
    'History_Eduqas|gcse': 'diagnostics/history-eduqas-gcse-diagnostic.html',
    'Sociology_Eduqas|alevel': 'diagnostics/sociology-eduqas-alevel-diagnostic.html',
    'English Literature_AQA|gcse': 'diagnostics/english-literature-aqa-gcse-diagnostic.html',
    'English Literature_Edexcel|gcse': 'diagnostics/english-literature-edexcel-gcse-diagnostic.html',
    'English Literature_OCR|gcse': 'diagnostics/english-literature-ocr-gcse-diagnostic.html',
    'English Literature_Eduqas|gcse': 'diagnostics/english-literature-eduqas-gcse-diagnostic.html',
    'French_AQA|gcse': 'diagnostics/french-aqa-gcse-diagnostic.html',
    'French_Edexcel|gcse': 'diagnostics/french-edexcel-gcse-diagnostic.html',
    'Spanish_AQA|gcse': 'diagnostics/spanish-aqa-gcse-diagnostic.html',
    'Spanish_Edexcel|gcse': 'diagnostics/spanish-edexcel-gcse-diagnostic.html',
    'German_AQA|gcse': 'diagnostics/german-aqa-gcse-diagnostic.html',
    'German_Edexcel|gcse': 'diagnostics/german-edexcel-gcse-diagnostic.html',
    'Religious Studies_Eduqas|gcse': 'diagnostics/religious-studies-eduqas-gcse-diagnostic.html',
    'Religious Studies_OCR|gcse': 'diagnostics/religious-studies-ocr-gcse-diagnostic.html',
    'Religious Studies_Edexcel|gcse': 'diagnostics/religious-studies-edexcel-gcse-diagnostic.html',
    'Religious Studies_AQA|gcse': 'diagnostics/religious-studies-aqa-gcse-diagnostic.html',
    'English Literature_AQA B|alevel': 'diagnostics/english-literature-aqa-b-alevel-diagnostic.html',
    'Mathematics_Edexcel IGCSE|gcse': 'diagnostics/maths-edexcel-igcse-diagnostic.html',
    'English Language_AQA|alevel': 'diagnostics/english-language-aqa-alevel-diagnostic.html',
    'English Language_OCR|alevel': 'diagnostics/english-language-ocr-alevel-diagnostic.html',
    'English Language_Edexcel|alevel': 'diagnostics/english-language-edexcel-alevel-diagnostic.html',
    'English Language_Eduqas|alevel': 'diagnostics/english-language-eduqas-alevel-diagnostic.html',
    'English Language_Edexcel IGCSE|gcse': 'diagnostics/english-language-edexcel-igcse-diagnostic.html',
    'Business Studies_AQA 2027|alevel': 'diagnostics/business-aqa-2027-alevel-diagnostic.html',
    'Business Studies_AQA|alevel': 'diagnostics/business-aqa-alevel-diagnostic.html',
    'Business Studies_OCR 2027|alevel': 'diagnostics/business-ocr-2027-alevel-diagnostic.html',
    'Business Studies_OCR|alevel': 'diagnostics/business-ocr-alevel-diagnostic.html',
    'Business Studies_Eduqas|alevel': 'diagnostics/business-eduqas-alevel-diagnostic.html',
    'English Literature_Edexcel IGCSE|gcse': 'diagnostics/english-literature-edexcel-igcse-diagnostic.html',
    'History_AQA|alevel': 'diagnostics/history-aqa-alevel-diagnostic.html',
    'Religious Studies_Edexcel Catholic|gcse': 'diagnostics/religious-studies-edexcel-catholic-gcse-diagnostic.html',
    'Religious Studies_AQA Catholic|gcse': 'diagnostics/religious-studies-aqa-catholic-gcse-diagnostic.html',
    'Religious Studies_Eduqas Catholic|gcse': 'diagnostics/religious-studies-eduqas-catholic-gcse-diagnostic.html',
    'History_OCR|alevel': 'diagnostics/history-ocr-alevel-diagnostic.html',
    'Computer Science_Edexcel|gcse': 'diagnostics/cs-edexcel-gcse-diagnostic.html',
    'Mathematics_Eduqas|gcse': 'diagnostics/maths-eduqas-gcse-diagnostic.html',
    'Computer Science_Eduqas|gcse': 'diagnostics/cs-eduqas-gcse-diagnostic.html',
    'Geography_Edexcel A|gcse': 'diagnostics/geography-edexcel-a-gcse-diagnostic.html',
    'Geography_OCR A|gcse': 'diagnostics/geography-ocr-a-gcse-diagnostic.html',
    'Geography_Eduqas A|gcse': 'diagnostics/geography-eduqas-a-gcse-diagnostic.html',
    'History_Edexcel|alevel': 'diagnostics/history-edexcel-alevel-diagnostic.html',
    'Biology_Eduqas|alevel': 'diagnostics/biology-eduqas-alevel-diagnostic.html',
    'Chemistry_Eduqas|alevel': 'diagnostics/chemistry-eduqas-alevel-diagnostic.html',
    'English Literature_AQA A|alevel': 'diagnostics/english-literature-aqa-a-alevel-diagnostic.html',
    'English Literature_Eduqas|alevel': 'diagnostics/english-literature-eduqas-alevel-diagnostic.html',
    'Physics_Eduqas|alevel': 'diagnostics/physics-eduqas-alevel-diagnostic.html',
    'English Literature_Edexcel|alevel': 'diagnostics/english-literature-edexcel-alevel-diagnostic.html',
    'English Literature_OCR|alevel': 'diagnostics/english-literature-ocr-alevel-diagnostic.html',
    'Computer Science_Eduqas|alevel': 'diagnostics/cs-eduqas-alevel-diagnostic.html',
    'Economics_Eduqas|alevel': 'diagnostics/economics-eduqas-alevel-diagnostic.html',
    'Business Studies_AQA|gcse': 'diagnostics/business-aqa-gcse-diagnostic.html',
    'Business Studies_Edexcel|gcse': 'diagnostics/business-edexcel-gcse-diagnostic.html',
    'Business Studies_OCR|gcse': 'diagnostics/business-ocr-gcse-diagnostic.html',
    'Business Studies_Eduqas|gcse': 'diagnostics/business-eduqas-gcse-diagnostic.html',
    'Law_AQA|alevel': 'diagnostics/law-aqa-alevel-diagnostic.html',
    'Law_OCR|alevel': 'diagnostics/law-ocr-alevel-diagnostic.html',
    'Law_Eduqas|alevel': 'diagnostics/law-eduqas-alevel-diagnostic.html',
    'Religious Studies_AQA|alevel': 'diagnostics/religious-studies-aqa-alevel-diagnostic.html',
    'Religious Studies_Edexcel|alevel': 'diagnostics/religious-studies-edexcel-alevel-diagnostic.html',
    'Religious Studies_OCR|alevel': 'diagnostics/religious-studies-ocr-alevel-diagnostic.html',
    'Religious Studies_Eduqas|alevel': 'diagnostics/religious-studies-eduqas-alevel-diagnostic.html',
    'Politics_AQA|alevel':           'diagnostics/politics-aqa-alevel-diagnostic.html',
    'Politics_Edexcel|alevel':       'diagnostics/politics-edexcel-alevel-diagnostic.html',
    'Business Studies_Edexcel|alevel': 'diagnostics/business-edexcel-alevel-diagnostic.html',
  };

  /* Resolve against an EXPLICIT level rather than localStorage, so a teacher
     viewing an A-Level class doesn't get the GCSE paper because their own
     account happens to be set to GCSE. */
  function diagnosticPageFor(subject, board, level) {
    return window.levelLookup(DIAGNOSTIC_PAGES, `${subject}_${board}`, level) || null;
  }

  window.DIAGNOSTIC_PAGES   = DIAGNOSTIC_PAGES;
  window.diagnosticPageFor  = diagnosticPageFor;
})();
