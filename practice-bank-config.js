/* ═══════════════════════════════════════
   SHARED PRACTICE QUESTION BANK CONFIG
   ────────────────────────────────────────
   Used by:
     - practice.html  (browse + practise questions by topic)
     - ai-feedback.html (load same questions for AI marking)

   To add a new subject + board:
     1) Drop a *-practice.js file in /questions/<subject>/ that exports a
        global variable like SUBJECT_BOARD_PRACTICE = { topicId: ... }.
     2) Add an entry to BUNDLE_MAP pointing at the file.
     3) Add an entry to PRACTICE_MAP pointing at the global.
   Both pages will pick it up automatically.

   Two question-bank shapes are supported per topic:
     A:  { topicId: { name: '...', questions: [{ q, marks, ... }] } }
     B:  { topicId: [{ q, marks, ... }] }
═══════════════════════════════════════ */
(function () {
  'use strict';

  const BUNDLE_MAP = {
    'Computer Science_OCR':         ['questions/cs/cs-ocr-gcse-practice.js'],
    'Computer Science_OCR|alevel':  ['questions/cs/cs-ocr-alevel-practice.js'],
    'Computer Science_AQA|gcse':    ['questions/cs/cs-aqa-gcse-practice.js'],
    'Computer Science_AQA|alevel':  ['questions/cs/cs-aqa-alevel-practice.js'],
    'Physics_Edexcel':              ['questions/physics/physics-edexcel-practice.js'],
    'Physics_AQA':                  ['questions/physics/physics-aqa-practice.js'],
    'Combined Science_AQA|gcse':    ['questions/combined-science-aqa-gcse/combined-science-aqa-gcse-practice.js'],
    'English Language_AQA|gcse':    ['questions/english-language-aqa-gcse/english-language-aqa-gcse-practice.js'],
    'Physics_AQA|gcse':             ['questions/physics-aqa-gcse/physics-aqa-gcse-practice.js'],
    'Physics_Edexcel|gcse':         ['questions/physics-edexcel-gcse/physics-edexcel-gcse-practice.js'],
    'Physics_OCR A|gcse':           ['questions/physics-ocr-a-gcse/physics-ocr-a-gcse-practice.js'],
    'Physics_OCR A':                ['questions/physics/physics-ocr-a-practice.js'],
    'Physics_OCR B':                ['questions/physics/physics-ocr-b-practice.js'],
    'Physics_OCR B|gcse':           ['questions/physics-ocr-b-gcse/physics-ocr-b-gcse-practice.js'],
    'Economics_AQA':                ['questions/economics-aqa/economics-aqa-practice.js'],
    'Economics_Edexcel A':          ['questions/economics-edexcel-a/economics-edexcel-a-practice.js'],
    'Economics_OCR':                ['questions/economics-ocr/economics-ocr-practice.js'],
    'Economics_Edexcel B':          ['questions/economics-edexcel-b/economics-edexcel-b-practice.js'],
    'Chemistry_AQA':                ['questions/chemistry/chemistry-aqa-practice.js'],
    'Chemistry_AQA|gcse':           ['questions/chemistry-aqa-gcse/chemistry-aqa-gcse-practice.js'],
    'Chemistry_Edexcel':            ['questions/chemistry/chemistry-edexcel-practice.js'],
    'Chemistry_Edexcel|gcse':       ['questions/chemistry-edexcel-gcse/chemistry-edexcel-gcse-practice.js'],
    'Chemistry_OCR A':              ['questions/chemistry/chemistry-ocr-a-practice.js'],
    'Chemistry_OCR A|gcse':         ['questions/chemistry-ocr-a-gcse/chemistry-ocr-a-gcse-practice.js'],
    'Chemistry_OCR B|gcse':         ['questions/chemistry-ocr-b-gcse/chemistry-ocr-b-gcse-practice.js'],
    'Chemistry_OCR B':              ['questions/chemistry/chemistry-ocr-b-practice.js'],
    'Biology_AQA':                  ['questions/biology/biology-aqa-practice.js'],
    'Biology_AQA|gcse':             ['questions/biology/biology-aqa-gcse-practice.js'],
    'Biology_Edexcel|gcse':         ['questions/biology-edexcel-gcse/biology-edexcel-gcse-practice.js'],
    'Biology_Edexcel IGCSE|gcse':   ['questions/biology-edexcel-igcse/biology-edexcel-igcse-practice.js'],
    'Biology_Edexcel A':            ['questions/biology/biology-edexcel-a-practice.js'],
    'Biology_Edexcel B':            ['questions/biology/biology-edexcel-b-practice.js'],
    'Biology_OCR A':                ['questions/biology/biology-ocr-a-practice.js'],
    'Biology_OCR A|gcse':           ['questions/biology/biology-ocr-a-gcse-practice.js'],
    'Biology_OCR B':                ['questions/biology/biology-ocr-b-practice.js'],
    'Biology_OCR B|gcse':           ['questions/biology/biology-ocr-b-gcse-practice.js'],
    'Geography_AQA':                ['questions/geography-aqa/geography-aqa-practice.js'],
    'Geography_Edexcel':            ['questions/geography-edexcel/geography-edexcel-practice.js'],
    'Geography_AQA|gcse':           ['questions/geography-aqa-gcse/geography-aqa-gcse-practice.js'],
    'Geography_Edexcel|gcse':       ['questions/geography-edexcel-gcse/geography-edexcel-gcse-practice.js'],
    'Geography_OCR|gcse':           ['questions/geography-ocr-gcse/geography-ocr-gcse-practice.js'],
    'Geography_Eduqas|gcse':        ['questions/geography-eduqas-gcse/geography-eduqas-gcse-practice.js'],
    'Geography_Eduqas|alevel':      ['questions/geography-eduqas-alevel/geography-eduqas-alevel-practice.js'],
    'Geography_OCR':                ['questions/geography-ocr/geography-ocr-practice.js'],
    'Mathematics_AQA':              ['questions/maths-aqa/maths-aqa-practice.js'],
    'Mathematics_OCR|gcse':         ['questions/maths-ocr-gcse/maths-ocr-gcse-practice.js'],
    'Mathematics_AQA|gcse':         ['questions/maths-aqa-gcse/maths-aqa-gcse-practice.js'],
    'Mathematics_Edexcel|gcse':     ['questions/maths-edexcel-gcse/maths-edexcel-gcse-practice.js'],
    'Mathematics_OCR|alevel':       ['questions/maths-ocr-alevel/maths-ocr-alevel-practice.js'],
    'Mathematics_OCR B|alevel':     ['questions/maths-ocr-b-alevel/maths-ocr-b-alevel-practice.js'],
    'Mathematics_Edexcel':          ['questions/maths-edexcel/maths-edexcel-practice.js'],
    'Further Mathematics_Edexcel':  ['questions/further-maths-edexcel/fm-edexcel-practice.js'],
    'Further Mathematics_AQA':      ['questions/further-maths-aqa/fm-aqa-practice.js'],
    'Further Mathematics_OCR A':    ['questions/further-maths-ocr/fm-ocr-practice.js'],
    'Further Mathematics_OCR B':    ['questions/further-maths-ocr-b/fm-ocr-b-practice.js'],
    'Psychology_AQA|alevel': ['questions/psychology-aqa-alevel/psychology-aqa-alevel-practice.js'],
    'Combined Science_Edexcel|gcse': ['questions/combined-science-edexcel-gcse/combined-science-edexcel-gcse-practice.js'],
    'Combined Science_OCR A|gcse': ['questions/combined-science-ocr-a-gcse/combined-science-ocr-a-gcse-practice.js'],
    'Combined Science_OCR B|gcse': ['questions/combined-science-ocr-b-gcse/combined-science-ocr-b-gcse-practice.js'],
    'English Language_Edexcel|gcse': ['questions/english-language-edexcel-gcse/english-language-edexcel-gcse-practice.js'],
    'English Language_OCR|gcse': ['questions/english-language-ocr-gcse/english-language-ocr-gcse-practice.js'],
    'English Language_Eduqas|gcse': ['questions/english-language-eduqas-gcse/english-language-eduqas-gcse-practice.js'],
    'Psychology_Edexcel|alevel': ['questions/psychology-edexcel-alevel/psychology-edexcel-alevel-practice.js'],
    'Psychology_OCR|alevel': ['questions/psychology-ocr-alevel/psychology-ocr-alevel-practice.js'],
    'Psychology_Eduqas|alevel': ['questions/psychology-eduqas-alevel/psychology-eduqas-alevel-practice.js'],
    'History_AQA|gcse': ['questions/history-aqa-gcse/history-aqa-gcse-practice.js'],
    'History_Edexcel|gcse': ['questions/history-edexcel-gcse/history-edexcel-gcse-practice.js'],
    'History_OCR A|gcse': ['questions/history-ocr-a-gcse/history-ocr-a-gcse-practice.js'],
    'History_OCR B|gcse': ['questions/history-ocr-b-gcse/history-ocr-b-gcse-practice.js'],
    'Sociology_AQA|alevel': ['questions/sociology-aqa-alevel/sociology-aqa-alevel-practice.js'],
    'Sociology_OCR|alevel': ['questions/sociology-ocr-alevel/sociology-ocr-alevel-practice.js'],
    'History_Eduqas|gcse': ['questions/history-eduqas-gcse/history-eduqas-gcse-practice.js'],
    'Sociology_Eduqas|alevel': ['questions/sociology-eduqas-alevel/sociology-eduqas-alevel-practice.js'],
    'English Literature_AQA|gcse': ['questions/english-literature-aqa-gcse/english-literature-aqa-gcse-practice.js'],
    'English Literature_Edexcel|gcse': ['questions/english-literature-edexcel-gcse/english-literature-edexcel-gcse-practice.js'],
    'English Literature_OCR|gcse': ['questions/english-literature-ocr-gcse/english-literature-ocr-gcse-practice.js'],
    'English Literature_Eduqas|gcse': ['questions/english-literature-eduqas-gcse/english-literature-eduqas-gcse-practice.js'],
    'French_AQA|gcse': ['questions/french-aqa-gcse/french-aqa-gcse-practice.js'],
    'French_Edexcel|gcse': ['questions/french-edexcel-gcse/french-edexcel-gcse-practice.js'],
    'Spanish_AQA|gcse': ['questions/spanish-aqa-gcse/spanish-aqa-gcse-practice.js'],
    'Spanish_Edexcel|gcse': ['questions/spanish-edexcel-gcse/spanish-edexcel-gcse-practice.js'],
    'German_AQA|gcse': ['questions/german-aqa-gcse/german-aqa-gcse-practice.js'],
    'German_Edexcel|gcse': ['questions/german-edexcel-gcse/german-edexcel-gcse-practice.js'],
    'Religious Studies_Eduqas|gcse': ['questions/religious-studies-eduqas-gcse/religious-studies-eduqas-gcse-practice.js'],
    'Religious Studies_OCR|gcse': ['questions/religious-studies-ocr-gcse/religious-studies-ocr-gcse-practice.js'],
    'Religious Studies_Edexcel|gcse': ['questions/religious-studies-edexcel-gcse/religious-studies-edexcel-gcse-practice.js'],
    'Religious Studies_AQA|gcse': ['questions/religious-studies-aqa-gcse/religious-studies-aqa-gcse-practice.js'],
    'English Literature_AQA B|alevel': ['questions/english-literature-aqa-b-alevel/english-literature-aqa-b-alevel-practice.js'],
    'Mathematics_Edexcel IGCSE|gcse': ['questions/maths-edexcel-igcse/maths-edexcel-igcse-practice.js'],
    'English Language_AQA|alevel': ['questions/english-language-aqa-alevel/english-language-aqa-alevel-practice.js'],
    'English Language_OCR|alevel': ['questions/english-language-ocr-alevel/english-language-ocr-alevel-practice.js'],
    'English Language_Edexcel|alevel': ['questions/english-language-edexcel-alevel/english-language-edexcel-alevel-practice.js'],
    'English Language_Eduqas|alevel': ['questions/english-language-eduqas-alevel/english-language-eduqas-alevel-practice.js'],
    'English Language_Edexcel IGCSE|gcse': ['questions/english-language-edexcel-igcse/english-language-edexcel-igcse-practice.js'],
    'Business Studies_AQA 2027|alevel': ['questions/business-aqa-2027-alevel/business-aqa-2027-alevel-practice.js'],
    'Business Studies_AQA|alevel': ['questions/business-aqa-alevel/business-aqa-alevel-practice.js'],
    'Business Studies_OCR 2027|alevel': ['questions/business-ocr-2027-alevel/business-ocr-2027-alevel-practice.js'],
    'Business Studies_OCR|alevel': ['questions/business-ocr-alevel/business-ocr-alevel-practice.js'],
    'Business Studies_Eduqas|alevel': ['questions/business-eduqas-alevel/business-eduqas-alevel-practice.js'],
    'English Literature_Edexcel IGCSE|gcse': ['questions/english-literature-edexcel-igcse/english-literature-edexcel-igcse-practice.js'],
    'History_AQA|alevel': ['questions/history-aqa-alevel/history-aqa-alevel-practice.js'],
    'Religious Studies_Edexcel Catholic|gcse': ['questions/religious-studies-edexcel-catholic-gcse/religious-studies-edexcel-catholic-gcse-practice.js'],
    'Religious Studies_AQA Catholic|gcse': ['questions/religious-studies-aqa-catholic-gcse/religious-studies-aqa-catholic-gcse-practice.js'],
    'Religious Studies_Eduqas Catholic|gcse': ['questions/religious-studies-eduqas-catholic-gcse/religious-studies-eduqas-catholic-gcse-practice.js'],
    'History_OCR|alevel': ['questions/history-ocr-alevel/history-ocr-alevel-practice.js'],
    'Computer Science_Edexcel|gcse': ['questions/cs-edexcel-gcse/cs-edexcel-gcse-practice.js'],
    'Mathematics_Eduqas|gcse': ['questions/maths-eduqas-gcse/maths-eduqas-gcse-practice.js'],
    'Computer Science_Eduqas|gcse': ['questions/cs-eduqas-gcse/cs-eduqas-gcse-practice.js'],
    'Geography_Edexcel A|gcse': ['questions/geography-edexcel-a-gcse/geography-edexcel-a-gcse-practice.js'],
    'Geography_OCR A|gcse': ['questions/geography-ocr-a-gcse/geography-ocr-a-gcse-practice.js'],
    'Geography_Eduqas A|gcse': ['questions/geography-eduqas-a-gcse/geography-eduqas-a-gcse-practice.js'],
    'History_Edexcel|alevel': ['questions/history-edexcel-alevel/history-edexcel-alevel-practice.js'],
    'Biology_Eduqas|alevel': ['questions/biology-eduqas-alevel/biology-eduqas-alevel-practice.js'],
    'Chemistry_Eduqas|alevel': ['questions/chemistry-eduqas-alevel/chemistry-eduqas-alevel-practice.js'],
    'English Literature_AQA A|alevel': ['questions/english-literature-aqa-a-alevel/english-literature-aqa-a-alevel-practice.js'],
    'English Literature_Eduqas|alevel': ['questions/english-literature-eduqas-alevel/english-literature-eduqas-alevel-practice.js'],
    'Physics_Eduqas|alevel': ['questions/physics-eduqas-alevel/physics-eduqas-alevel-practice.js'],
    'English Literature_Edexcel|alevel': ['questions/english-literature-edexcel-alevel/english-literature-edexcel-alevel-practice.js'],
    'English Literature_OCR|alevel': ['questions/english-literature-ocr-alevel/english-literature-ocr-alevel-practice.js'],
    'Computer Science_Eduqas|alevel': ['questions/cs-eduqas-alevel/cs-eduqas-alevel-practice.js'],
    'Economics_Eduqas|alevel': ['questions/economics-eduqas-alevel/economics-eduqas-alevel-practice.js'],
    'Business Studies_AQA|gcse': ['questions/business-aqa-gcse/business-aqa-gcse-practice.js'],
    'Business Studies_Edexcel|gcse': ['questions/business-edexcel-gcse/business-edexcel-gcse-practice.js'],
    'Business Studies_OCR|gcse': ['questions/business-ocr-gcse/business-ocr-gcse-practice.js'],
    'Business Studies_Eduqas|gcse': ['questions/business-eduqas-gcse/business-eduqas-gcse-practice.js'],
    'Law_AQA|alevel': ['questions/law-aqa-alevel/law-aqa-alevel-practice.js'],
    'Law_OCR|alevel': ['questions/law-ocr-alevel/law-ocr-alevel-practice.js'],
    'Law_Eduqas|alevel': ['questions/law-eduqas-alevel/law-eduqas-alevel-practice.js'],
    'Religious Studies_AQA|alevel': ['questions/religious-studies-aqa-alevel/religious-studies-aqa-alevel-practice.js'],
    'Religious Studies_Edexcel|alevel': ['questions/religious-studies-edexcel-alevel/religious-studies-edexcel-alevel-practice.js'],
    'Religious Studies_OCR|alevel': ['questions/religious-studies-ocr-alevel/religious-studies-ocr-alevel-practice.js'],
    'Religious Studies_Eduqas|alevel': ['questions/religious-studies-eduqas-alevel/religious-studies-eduqas-alevel-practice.js'],
    'Politics_AQA|alevel':          ['questions/politics/politics-aqa-alevel-practice.js'],
    'Politics_Edexcel|alevel':      ['questions/politics/politics-edexcel-alevel-practice.js'],
    'Business Studies_Edexcel|alevel': ['questions/business/business-edexcel-alevel-practice.js'],
  };

  const PRACTICE_MAP = {
    'Computer Science_OCR': () => typeof CS_OCR_PRACTICE !== 'undefined' ? CS_OCR_PRACTICE : null,
    'Computer Science_OCR|alevel': () => typeof CS_OCR_PRACTICE !== 'undefined' ? CS_OCR_PRACTICE : null,
    'Computer Science_AQA|gcse': () => typeof CS_AQA_PRACTICE !== 'undefined' ? CS_AQA_PRACTICE : null,
    'Computer Science_AQA|alevel': () => typeof CS_AQA_PRACTICE !== 'undefined' ? CS_AQA_PRACTICE : null,
    'Physics_Edexcel': () => typeof PHYSICS_EDEXCEL_PRACTICE !== 'undefined' ? PHYSICS_EDEXCEL_PRACTICE : null,
    'Physics_AQA': () => typeof PHYSICS_AQA_PRACTICE !== 'undefined' ? PHYSICS_AQA_PRACTICE : null,
    'Combined Science_AQA|gcse': () => typeof COMBINED_SCIENCE_AQA_GCSE_PRACTICE !== 'undefined' ? COMBINED_SCIENCE_AQA_GCSE_PRACTICE : null,
    'English Language_AQA|gcse': () => typeof ENGLISH_LANGUAGE_AQA_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_AQA_GCSE_PRACTICE : null,
    'Physics_AQA|gcse': () => typeof PHYSICS_AQA_GCSE_PRACTICE !== 'undefined' ? PHYSICS_AQA_GCSE_PRACTICE : null,
    'Physics_Edexcel|gcse': () => typeof PHYSICS_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? PHYSICS_EDEXCEL_GCSE_PRACTICE : null,
    'Physics_OCR A|gcse': () => typeof PHYSICS_OCR_A_GCSE_PRACTICE !== 'undefined' ? PHYSICS_OCR_A_GCSE_PRACTICE : null,
    'Physics_OCR A': () => typeof PHYSICS_OCR_A_PRACTICE !== 'undefined' ? PHYSICS_OCR_A_PRACTICE : null,
    'Physics_OCR B': () => typeof PHYSICS_OCR_B_PRACTICE !== 'undefined' ? PHYSICS_OCR_B_PRACTICE : null,
    'Physics_OCR B|gcse': () => typeof PHYSICS_OCR_B_GCSE_PRACTICE !== 'undefined' ? PHYSICS_OCR_B_GCSE_PRACTICE : null,
    'Economics_AQA': () => typeof ECONOMICS_AQA_PRACTICE !== 'undefined' ? ECONOMICS_AQA_PRACTICE : null,
    'Economics_Edexcel A': () => typeof ECONOMICS_EDEXCEL_A_PRACTICE !== 'undefined' ? ECONOMICS_EDEXCEL_A_PRACTICE : null,
    'Economics_OCR': () => typeof ECONOMICS_OCR_PRACTICE !== 'undefined' ? ECONOMICS_OCR_PRACTICE : null,
    'Economics_Edexcel B': () => typeof ECONOMICS_EDEXCEL_B_PRACTICE !== 'undefined' ? ECONOMICS_EDEXCEL_B_PRACTICE : null,
    'Chemistry_AQA': () => typeof CHEMISTRY_AQA_PRACTICE !== 'undefined' ? CHEMISTRY_AQA_PRACTICE : null,
    'Chemistry_AQA|gcse': () => typeof CHEMISTRY_AQA_GCSE_PRACTICE !== 'undefined' ? CHEMISTRY_AQA_GCSE_PRACTICE : null,
    'Chemistry_Edexcel': () => typeof CHEMISTRY_EDEXCEL_PRACTICE !== 'undefined' ? CHEMISTRY_EDEXCEL_PRACTICE : null,
    'Chemistry_Edexcel|gcse': () => typeof CHEMISTRY_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? CHEMISTRY_EDEXCEL_GCSE_PRACTICE : null,
    'Chemistry_OCR A': () => typeof CHEMISTRY_OCR_A_PRACTICE !== 'undefined' ? CHEMISTRY_OCR_A_PRACTICE : null,
    'Chemistry_OCR A|gcse': () => typeof CHEMISTRY_OCR_A_GCSE_PRACTICE !== 'undefined' ? CHEMISTRY_OCR_A_GCSE_PRACTICE : null,
    'Chemistry_OCR B|gcse': () => typeof CHEMISTRY_OCR_B_GCSE_PRACTICE !== 'undefined' ? CHEMISTRY_OCR_B_GCSE_PRACTICE : null,
    'Chemistry_OCR B': () => typeof CHEMISTRY_OCR_B_PRACTICE !== 'undefined' ? CHEMISTRY_OCR_B_PRACTICE : null,
    'Biology_AQA': () => typeof BIOLOGY_AQA_PRACTICE !== 'undefined' ? BIOLOGY_AQA_PRACTICE : null,
    'Biology_AQA|gcse': () => typeof BIOLOGY_AQA_GCSE_PRACTICE !== 'undefined' ? BIOLOGY_AQA_GCSE_PRACTICE : null,
    'Biology_Edexcel|gcse': () => typeof BIOLOGY_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? BIOLOGY_EDEXCEL_GCSE_PRACTICE : null,
    'Biology_Edexcel IGCSE|gcse': () => typeof BIOLOGY_EDEXCEL_IGCSE_PRACTICE !== 'undefined' ? BIOLOGY_EDEXCEL_IGCSE_PRACTICE : null,
    'Biology_Edexcel A': () => typeof BIOLOGY_EDEXCEL_A_PRACTICE !== 'undefined' ? BIOLOGY_EDEXCEL_A_PRACTICE : null,
    'Biology_Edexcel B': () => typeof BIOLOGY_EDEXCEL_B_PRACTICE !== 'undefined' ? BIOLOGY_EDEXCEL_B_PRACTICE : null,
    'Biology_OCR A': () => typeof BIOLOGY_OCR_A_PRACTICE !== 'undefined' ? BIOLOGY_OCR_A_PRACTICE : null,
    'Biology_OCR A|gcse': () => typeof BIOLOGY_OCR_A_GCSE_PRACTICE !== 'undefined' ? BIOLOGY_OCR_A_GCSE_PRACTICE : null,
    'Biology_OCR B': () => typeof BIOLOGY_OCR_B_PRACTICE !== 'undefined' ? BIOLOGY_OCR_B_PRACTICE : null,
    'Biology_OCR B|gcse': () => typeof BIOLOGY_OCR_B_GCSE_PRACTICE !== 'undefined' ? BIOLOGY_OCR_B_GCSE_PRACTICE : null,
    'Geography_AQA': () => typeof GEOGRAPHY_AQA_PRACTICE !== 'undefined' ? GEOGRAPHY_AQA_PRACTICE : null,
    'Geography_Edexcel': () => typeof GEOGRAPHY_EDEXCEL_PRACTICE !== 'undefined' ? GEOGRAPHY_EDEXCEL_PRACTICE : null,
    'Geography_AQA|gcse': () => typeof GEOGRAPHY_AQA_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_AQA_GCSE_PRACTICE : null,
    'Geography_Edexcel|gcse': () => typeof GEOGRAPHY_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_EDEXCEL_GCSE_PRACTICE : null,
    'Geography_OCR|gcse': () => typeof GEOGRAPHY_OCR_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_OCR_GCSE_PRACTICE : null,
    'Geography_Eduqas|gcse': () => typeof GEOGRAPHY_EDUQAS_PRACTICE !== 'undefined' ? GEOGRAPHY_EDUQAS_PRACTICE : null,
    'Geography_Eduqas|alevel': () => typeof GEOGRAPHY_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? GEOGRAPHY_EDUQAS_ALEVEL_PRACTICE : null,
    'Geography_OCR': () => typeof GEOGRAPHY_OCR_PRACTICE !== 'undefined' ? GEOGRAPHY_OCR_PRACTICE : null,
    'Mathematics_AQA': () => typeof MATHS_AQA_PRACTICE !== 'undefined' ? MATHS_AQA_PRACTICE : null,
    'Mathematics_OCR|gcse': () => typeof MATHS_OCR_PRACTICE !== 'undefined' ? MATHS_OCR_PRACTICE : null,
    'Mathematics_AQA|gcse': () => typeof MATHS_AQA_GCSE_PRACTICE !== 'undefined' ? MATHS_AQA_GCSE_PRACTICE : null,
    'Mathematics_Edexcel|gcse': () => typeof MATHS_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? MATHS_EDEXCEL_GCSE_PRACTICE : null,
    'Mathematics_OCR|alevel': () => typeof MATHS_OCR_ALEVEL_PRACTICE !== 'undefined' ? MATHS_OCR_ALEVEL_PRACTICE : null,
    'Mathematics_OCR B|alevel': () => typeof MATHS_OCR_B_ALEVEL_PRACTICE !== 'undefined' ? MATHS_OCR_B_ALEVEL_PRACTICE : null,
    'Mathematics_Edexcel': () => typeof MATHS_EDEXCEL_PRACTICE !== 'undefined' ? MATHS_EDEXCEL_PRACTICE : null,
    'Further Mathematics_Edexcel': () => typeof FM_EDEXCEL_PRACTICE !== 'undefined' ? FM_EDEXCEL_PRACTICE : null,
    'Further Mathematics_AQA': () => typeof FM_AQA_PRACTICE !== 'undefined' ? FM_AQA_PRACTICE : null,
    'Further Mathematics_OCR A': () => typeof FM_OCR_PRACTICE !== 'undefined' ? FM_OCR_PRACTICE : null,
    'Further Mathematics_OCR B': () => typeof FM_OCR_B_PRACTICE !== 'undefined' ? FM_OCR_B_PRACTICE : null,
    'Psychology_AQA|alevel': () => typeof PSYCHOLOGY_AQA_ALEVEL_PRACTICE !== 'undefined' ? PSYCHOLOGY_AQA_ALEVEL_PRACTICE : null,
    'Combined Science_Edexcel|gcse': () => typeof COMBINED_SCIENCE_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? COMBINED_SCIENCE_EDEXCEL_GCSE_PRACTICE : null,
    'Combined Science_OCR A|gcse': () => typeof COMBINED_SCIENCE_OCR_A_GCSE_PRACTICE !== 'undefined' ? COMBINED_SCIENCE_OCR_A_GCSE_PRACTICE : null,
    'Combined Science_OCR B|gcse': () => typeof COMBINED_SCIENCE_OCR_B_GCSE_PRACTICE !== 'undefined' ? COMBINED_SCIENCE_OCR_B_GCSE_PRACTICE : null,
    'English Language_Edexcel|gcse': () => typeof ENGLISH_LANGUAGE_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_GCSE_PRACTICE : null,
    'English Language_OCR|gcse': () => typeof ENGLISH_LANGUAGE_OCR_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_OCR_GCSE_PRACTICE : null,
    'English Language_Eduqas|gcse': () => typeof ENGLISH_LANGUAGE_EDUQAS_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_EDUQAS_GCSE_PRACTICE : null,
    'Psychology_Edexcel|alevel': () => typeof PSYCHOLOGY_EDEXCEL_ALEVEL_PRACTICE !== 'undefined' ? PSYCHOLOGY_EDEXCEL_ALEVEL_PRACTICE : null,
    'Psychology_OCR|alevel': () => typeof PSYCHOLOGY_OCR_ALEVEL_PRACTICE !== 'undefined' ? PSYCHOLOGY_OCR_ALEVEL_PRACTICE : null,
    'Psychology_Eduqas|alevel': () => typeof PSYCHOLOGY_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? PSYCHOLOGY_EDUQAS_ALEVEL_PRACTICE : null,
    'History_AQA|gcse': () => typeof HISTORY_AQA_GCSE_PRACTICE !== 'undefined' ? HISTORY_AQA_GCSE_PRACTICE : null,
    'History_Edexcel|gcse': () => typeof HISTORY_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? HISTORY_EDEXCEL_GCSE_PRACTICE : null,
    'History_OCR A|gcse': () => typeof HISTORY_OCR_A_GCSE_PRACTICE !== 'undefined' ? HISTORY_OCR_A_GCSE_PRACTICE : null,
    'History_OCR B|gcse': () => typeof HISTORY_OCR_B_GCSE_PRACTICE !== 'undefined' ? HISTORY_OCR_B_GCSE_PRACTICE : null,
    'Sociology_AQA|alevel': () => typeof SOCIOLOGY_AQA_ALEVEL_PRACTICE !== 'undefined' ? SOCIOLOGY_AQA_ALEVEL_PRACTICE : null,
    'Sociology_OCR|alevel': () => typeof SOCIOLOGY_OCR_ALEVEL_PRACTICE !== 'undefined' ? SOCIOLOGY_OCR_ALEVEL_PRACTICE : null,
    'History_Eduqas|gcse': () => typeof HISTORY_EDUQAS_GCSE_PRACTICE !== 'undefined' ? HISTORY_EDUQAS_GCSE_PRACTICE : null,
    'Sociology_Eduqas|alevel': () => typeof SOCIOLOGY_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? SOCIOLOGY_EDUQAS_ALEVEL_PRACTICE : null,
    'English Literature_AQA|gcse': () => typeof ENGLISH_LITERATURE_AQA_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_AQA_GCSE_PRACTICE : null,
    'English Literature_Edexcel|gcse': () => typeof ENGLISH_LITERATURE_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_GCSE_PRACTICE : null,
    'English Literature_OCR|gcse': () => typeof ENGLISH_LITERATURE_OCR_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_OCR_GCSE_PRACTICE : null,
    'English Literature_Eduqas|gcse': () => typeof ENGLISH_LITERATURE_EDUQAS_GCSE_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_EDUQAS_GCSE_PRACTICE : null,
    'French_AQA|gcse': () => typeof FRENCH_AQA_GCSE_PRACTICE !== 'undefined' ? FRENCH_AQA_GCSE_PRACTICE : null,
    'French_Edexcel|gcse': () => typeof FRENCH_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? FRENCH_EDEXCEL_GCSE_PRACTICE : null,
    'Spanish_AQA|gcse': () => typeof SPANISH_AQA_GCSE_PRACTICE !== 'undefined' ? SPANISH_AQA_GCSE_PRACTICE : null,
    'Spanish_Edexcel|gcse': () => typeof SPANISH_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? SPANISH_EDEXCEL_GCSE_PRACTICE : null,
    'German_AQA|gcse': () => typeof GERMAN_AQA_GCSE_PRACTICE !== 'undefined' ? GERMAN_AQA_GCSE_PRACTICE : null,
    'German_Edexcel|gcse': () => typeof GERMAN_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? GERMAN_EDEXCEL_GCSE_PRACTICE : null,
    'Religious Studies_Eduqas|gcse': () => typeof RELIGIOUS_STUDIES_EDUQAS_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_GCSE_PRACTICE : null,
    'Religious Studies_OCR|gcse': () => typeof RELIGIOUS_STUDIES_OCR_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_OCR_GCSE_PRACTICE : null,
    'Religious Studies_Edexcel|gcse': () => typeof RELIGIOUS_STUDIES_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_GCSE_PRACTICE : null,
    'Religious Studies_AQA|gcse': () => typeof RELIGIOUS_STUDIES_AQA_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_AQA_GCSE_PRACTICE : null,
    'English Literature_AQA B|alevel': () => typeof ENGLISH_LITERATURE_AQA_B_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_AQA_B_ALEVEL_PRACTICE : null,
    'Mathematics_Edexcel IGCSE|gcse': () => typeof MATHS_EDEXCEL_IGCSE_PRACTICE !== 'undefined' ? MATHS_EDEXCEL_IGCSE_PRACTICE : null,
    'English Language_AQA|alevel': () => typeof ENGLISH_LANGUAGE_AQA_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_AQA_ALEVEL_PRACTICE : null,
    'English Language_OCR|alevel': () => typeof ENGLISH_LANGUAGE_OCR_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_OCR_ALEVEL_PRACTICE : null,
    'English Language_Edexcel|alevel': () => typeof ENGLISH_LANGUAGE_EDEXCEL_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_ALEVEL_PRACTICE : null,
    'English Language_Eduqas|alevel': () => typeof ENGLISH_LANGUAGE_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_EDUQAS_ALEVEL_PRACTICE : null,
    'English Language_Edexcel IGCSE|gcse': () => typeof ENGLISH_LANGUAGE_EDEXCEL_IGCSE_PRACTICE !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_IGCSE_PRACTICE : null,
    'Business Studies_AQA 2027|alevel': () => typeof BUSINESS_AQA_2027_ALEVEL_PRACTICE !== 'undefined' ? BUSINESS_AQA_2027_ALEVEL_PRACTICE : null,
    'Business Studies_AQA|alevel': () => typeof BUSINESS_AQA_ALEVEL_PRACTICE !== 'undefined' ? BUSINESS_AQA_ALEVEL_PRACTICE : null,
    'Business Studies_OCR 2027|alevel': () => typeof BUSINESS_OCR_2027_ALEVEL_PRACTICE !== 'undefined' ? BUSINESS_OCR_2027_ALEVEL_PRACTICE : null,
    'Business Studies_OCR|alevel': () => typeof BUSINESS_OCR_ALEVEL_PRACTICE !== 'undefined' ? BUSINESS_OCR_ALEVEL_PRACTICE : null,
    'Business Studies_Eduqas|alevel': () => typeof BUSINESS_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? BUSINESS_EDUQAS_ALEVEL_PRACTICE : null,
    'English Literature_Edexcel IGCSE|gcse': () => typeof ENGLISH_LITERATURE_EDEXCEL_IGCSE_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_IGCSE_PRACTICE : null,
    'History_AQA|alevel': () => typeof HISTORY_AQA_ALEVEL_PRACTICE !== 'undefined' ? HISTORY_AQA_ALEVEL_PRACTICE : null,
    'Religious Studies_Edexcel Catholic|gcse': () => typeof RELIGIOUS_STUDIES_EDEXCEL_CATHOLIC_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_CATHOLIC_GCSE_PRACTICE : null,
    'Religious Studies_AQA Catholic|gcse': () => typeof RELIGIOUS_STUDIES_AQA_CATHOLIC_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_AQA_CATHOLIC_GCSE_PRACTICE : null,
    'Religious Studies_Eduqas Catholic|gcse': () => typeof RELIGIOUS_STUDIES_EDUQAS_CATHOLIC_GCSE_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_CATHOLIC_GCSE_PRACTICE : null,
    'History_OCR|alevel': () => typeof HISTORY_OCR_ALEVEL_PRACTICE !== 'undefined' ? HISTORY_OCR_ALEVEL_PRACTICE : null,
    'Computer Science_Edexcel|gcse': () => typeof CS_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? CS_EDEXCEL_GCSE_PRACTICE : null,
    'Mathematics_Eduqas|gcse': () => typeof MATHS_EDUQAS_GCSE_PRACTICE !== 'undefined' ? MATHS_EDUQAS_GCSE_PRACTICE : null,
    'Computer Science_Eduqas|gcse': () => typeof CS_EDUQAS_GCSE_PRACTICE !== 'undefined' ? CS_EDUQAS_GCSE_PRACTICE : null,
    'Geography_Edexcel A|gcse': () => typeof GEOGRAPHY_EDEXCEL_A_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_EDEXCEL_A_GCSE_PRACTICE : null,
    'Geography_OCR A|gcse': () => typeof GEOGRAPHY_OCR_A_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_OCR_A_GCSE_PRACTICE : null,
    'Geography_Eduqas A|gcse': () => typeof GEOGRAPHY_EDUQAS_A_GCSE_PRACTICE !== 'undefined' ? GEOGRAPHY_EDUQAS_A_GCSE_PRACTICE : null,
    'History_Edexcel|alevel': () => typeof HISTORY_EDEXCEL_ALEVEL_PRACTICE !== 'undefined' ? HISTORY_EDEXCEL_ALEVEL_PRACTICE : null,
    'Biology_Eduqas|alevel': () => typeof BIOLOGY_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? BIOLOGY_EDUQAS_ALEVEL_PRACTICE : null,
    'Chemistry_Eduqas|alevel': () => typeof CHEMISTRY_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? CHEMISTRY_EDUQAS_ALEVEL_PRACTICE : null,
    'English Literature_AQA A|alevel': () => typeof ENGLISH_LITERATURE_AQA_A_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_AQA_A_ALEVEL_PRACTICE : null,
    'English Literature_Eduqas|alevel': () => typeof ENGLISH_LITERATURE_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_EDUQAS_ALEVEL_PRACTICE : null,
    'Physics_Eduqas|alevel': () => typeof PHYSICS_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? PHYSICS_EDUQAS_ALEVEL_PRACTICE : null,
    'English Literature_Edexcel|alevel': () => typeof ENGLISH_LITERATURE_EDEXCEL_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_ALEVEL_PRACTICE : null,
    'English Literature_OCR|alevel': () => typeof ENGLISH_LITERATURE_OCR_ALEVEL_PRACTICE !== 'undefined' ? ENGLISH_LITERATURE_OCR_ALEVEL_PRACTICE : null,
    'Computer Science_Eduqas|alevel': () => typeof CS_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? CS_EDUQAS_ALEVEL_PRACTICE : null,
    'Economics_Eduqas|alevel': () => typeof ECONOMICS_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? ECONOMICS_EDUQAS_ALEVEL_PRACTICE : null,
    'Business Studies_AQA|gcse': () => typeof BUSINESS_AQA_GCSE_PRACTICE !== 'undefined' ? BUSINESS_AQA_GCSE_PRACTICE : null,
    'Business Studies_Edexcel|gcse': () => typeof BUSINESS_EDEXCEL_GCSE_PRACTICE !== 'undefined' ? BUSINESS_EDEXCEL_GCSE_PRACTICE : null,
    'Business Studies_OCR|gcse': () => typeof BUSINESS_OCR_GCSE_PRACTICE !== 'undefined' ? BUSINESS_OCR_GCSE_PRACTICE : null,
    'Business Studies_Eduqas|gcse': () => typeof BUSINESS_EDUQAS_GCSE_PRACTICE !== 'undefined' ? BUSINESS_EDUQAS_GCSE_PRACTICE : null,
    'Law_AQA|alevel': () => typeof LAW_AQA_ALEVEL_PRACTICE !== 'undefined' ? LAW_AQA_ALEVEL_PRACTICE : null,
    'Law_OCR|alevel': () => typeof LAW_OCR_ALEVEL_PRACTICE !== 'undefined' ? LAW_OCR_ALEVEL_PRACTICE : null,
    'Law_Eduqas|alevel': () => typeof LAW_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? LAW_EDUQAS_ALEVEL_PRACTICE : null,
    'Religious Studies_AQA|alevel': () => typeof RELIGIOUS_STUDIES_AQA_ALEVEL_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_AQA_ALEVEL_PRACTICE : null,
    'Religious Studies_Edexcel|alevel': () => typeof RELIGIOUS_STUDIES_EDEXCEL_ALEVEL_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_ALEVEL_PRACTICE : null,
    'Religious Studies_OCR|alevel': () => typeof RELIGIOUS_STUDIES_OCR_ALEVEL_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_OCR_ALEVEL_PRACTICE : null,
    'Religious Studies_Eduqas|alevel': () => typeof RELIGIOUS_STUDIES_EDUQAS_ALEVEL_PRACTICE !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_ALEVEL_PRACTICE : null,
    'Politics_AQA|alevel': () => typeof POLITICS_AQA_PRACTICE !== 'undefined' ? POLITICS_AQA_PRACTICE : null,
    'Politics_Edexcel|alevel': () => typeof POLITICS_EDEXCEL_PRACTICE !== 'undefined' ? POLITICS_EDEXCEL_PRACTICE : null,
    'Business Studies_Edexcel|alevel': () => typeof BUSINESS_EDEXCEL_PRACTICE !== 'undefined' ? BUSINESS_EDEXCEL_PRACTICE : null,
  };

  // ── AI feedback question banks ───────────────────────────────────
  // Parallel maps to BUNDLE_MAP / PRACTICE_MAP. Used only by ai-feedback.html.
  // Files export globals like PHYSICS_AQA_AI_FEEDBACK with the same topic-id keys.
  const AI_FEEDBACK_BUNDLE_MAP = {
    'Physics_AQA':                ['questions/physics/physics-aqa-ai-feedback.js'],
    'Physics_Edexcel':            ['questions/physics/physics-edexcel-ai-feedback.js'],
    'Physics_OCR A':              ['questions/physics/physics-ocr-a-ai-feedback.js'],
    'Physics_OCR B':              ['questions/physics/physics-ocr-b-ai-feedback.js'],
    'Combined Science_AQA|gcse':  ['questions/combined-science-aqa-gcse/combined-science-aqa-gcse-written.js'],
    'English Language_AQA|gcse':  ['questions/english-language-aqa-gcse/english-language-aqa-gcse-written.js'],
    'Physics_AQA|gcse':           ['questions/physics-aqa-gcse/physics-aqa-gcse-ai-feedback.js'],
    'Physics_Edexcel|gcse':       ['questions/physics-edexcel-gcse/physics-edexcel-gcse-ai-feedback.js'],
    'Physics_OCR A|gcse':         ['questions/physics-ocr-a-gcse/physics-ocr-a-gcse-ai-feedback.js'],
    'Physics_OCR B|gcse':         ['questions/physics-ocr-b-gcse/physics-ocr-b-gcse-ai-feedback.js'],
    'Biology_AQA':                ['questions/biology/biology-aqa-ai-feedback.js'],
    'Biology_Edexcel A':          ['questions/biology/biology-edexcel-a-ai-feedback.js'],
    'Biology_Edexcel B':          ['questions/biology/biology-edexcel-b-ai-feedback.js'],
    'Biology_OCR A':              ['questions/biology/biology-ocr-a-ai-feedback.js'],
    'Biology_OCR B':              ['questions/biology/biology-ocr-b-ai-feedback.js'],
    'Biology_AQA|gcse':           ['questions/biology/biology-aqa-gcse-ai-feedback.js'],
    'Biology_Edexcel|gcse':       ['questions/biology-edexcel-gcse/biology-edexcel-gcse-ai-feedback.js'],
    'Biology_Edexcel IGCSE|gcse': ['questions/biology-edexcel-igcse/biology-edexcel-igcse-ai-feedback.js'],
    'Biology_OCR A|gcse':         ['questions/biology/biology-ocr-a-gcse-ai-feedback.js'],
    'Biology_OCR B|gcse':         ['questions/biology/biology-ocr-b-gcse-ai-feedback.js'],
    'Chemistry_AQA':              ['questions/chemistry/chemistry-aqa-ai-feedback.js'],
    'Chemistry_AQA|gcse':         ['questions/chemistry-aqa-gcse/chemistry-aqa-gcse-ai-feedback.js'],
    'Chemistry_Edexcel':          ['questions/chemistry/chemistry-edexcel-ai-feedback.js'],
    'Chemistry_Edexcel|gcse':     ['questions/chemistry-edexcel-gcse/chemistry-edexcel-gcse-ai-feedback.js'],
    'Chemistry_OCR A':            ['questions/chemistry/chemistry-ocr-a-ai-feedback.js'],
    'Chemistry_OCR A|gcse':       ['questions/chemistry-ocr-a-gcse/chemistry-ocr-a-gcse-ai-feedback.js'],
    'Chemistry_OCR B|gcse':       ['questions/chemistry-ocr-b-gcse/chemistry-ocr-b-gcse-ai-feedback.js'],
    'Chemistry_OCR B':            ['questions/chemistry/chemistry-ocr-b-ai-feedback.js'],
    'Computer Science_AQA|alevel': ['questions/cs/cs-aqa-alevel-ai-feedback.js'],
    'Computer Science_OCR|alevel': ['questions/cs/cs-ocr-alevel-ai-feedback.js'],
    'Economics_AQA':               ['questions/economics-aqa/economics-aqa-written.js'],
    'Economics_Edexcel A':         ['questions/economics-edexcel-a/economics-edexcel-a-written.js'],
    'Economics_Edexcel B':         ['questions/economics-edexcel-b/economics-edexcel-b-written.js'],
    'Economics_OCR':               ['questions/economics-ocr/economics-ocr-written.js'],
    'Mathematics_OCR|gcse':        ['questions/maths-ocr-gcse/maths-ocr-gcse-written.js'],
    'Mathematics_AQA|gcse':        ['questions/maths-aqa-gcse/maths-aqa-gcse-written.js'],
    'Mathematics_Edexcel|gcse':    ['questions/maths-edexcel-gcse/maths-edexcel-gcse-written.js'],
    'Geography_AQA':               ['questions/geography-aqa/geography-aqa-ai-feedback.js'],
    'Geography_Edexcel':           ['questions/geography-edexcel/geography-edexcel-ai-feedback.js'],
    'Geography_AQA|gcse':          ['questions/geography-aqa-gcse/geography-aqa-gcse-ai-feedback.js'],
    'Geography_Edexcel|gcse':      ['questions/geography-edexcel-gcse/geography-edexcel-gcse-ai-feedback.js'],
    'Geography_OCR|gcse':          ['questions/geography-ocr-gcse/geography-ocr-gcse-ai-feedback.js'],
    'Geography_Eduqas|gcse':       ['questions/geography-eduqas-gcse/geography-eduqas-gcse-ai-feedback.js'],
    'Geography_Eduqas|alevel':     ['questions/geography-eduqas-alevel/geography-eduqas-alevel-ai-feedback.js'],
    'Geography_OCR':               ['questions/geography-ocr/geography-ocr-ai-feedback.js'],
    'Psychology_AQA|alevel': ['questions/psychology-aqa-alevel/psychology-aqa-alevel-written.js'],
    'Combined Science_Edexcel|gcse': ['questions/combined-science-edexcel-gcse/combined-science-edexcel-gcse-written.js'],
    'Combined Science_OCR A|gcse': ['questions/combined-science-ocr-a-gcse/combined-science-ocr-a-gcse-written.js'],
    'Combined Science_OCR B|gcse': ['questions/combined-science-ocr-b-gcse/combined-science-ocr-b-gcse-written.js'],
    'English Language_Edexcel|gcse': ['questions/english-language-edexcel-gcse/english-language-edexcel-gcse-written.js'],
    'English Language_OCR|gcse': ['questions/english-language-ocr-gcse/english-language-ocr-gcse-written.js'],
    'English Language_Eduqas|gcse': ['questions/english-language-eduqas-gcse/english-language-eduqas-gcse-written.js'],
    'Psychology_Edexcel|alevel': ['questions/psychology-edexcel-alevel/psychology-edexcel-alevel-written.js'],
    'Psychology_OCR|alevel': ['questions/psychology-ocr-alevel/psychology-ocr-alevel-written.js'],
    'Psychology_Eduqas|alevel': ['questions/psychology-eduqas-alevel/psychology-eduqas-alevel-written.js'],
    'History_AQA|gcse': ['questions/history-aqa-gcse/history-aqa-gcse-written.js'],
    'History_Edexcel|gcse': ['questions/history-edexcel-gcse/history-edexcel-gcse-written.js'],
    'History_OCR A|gcse': ['questions/history-ocr-a-gcse/history-ocr-a-gcse-written.js'],
    'History_OCR B|gcse': ['questions/history-ocr-b-gcse/history-ocr-b-gcse-written.js'],
    'Sociology_AQA|alevel': ['questions/sociology-aqa-alevel/sociology-aqa-alevel-written.js'],
    'Sociology_OCR|alevel': ['questions/sociology-ocr-alevel/sociology-ocr-alevel-written.js'],
    'History_Eduqas|gcse': ['questions/history-eduqas-gcse/history-eduqas-gcse-written.js'],
    'Sociology_Eduqas|alevel': ['questions/sociology-eduqas-alevel/sociology-eduqas-alevel-written.js'],
    'English Literature_AQA|gcse': ['questions/english-literature-aqa-gcse/english-literature-aqa-gcse-written.js'],
    'English Literature_Edexcel|gcse': ['questions/english-literature-edexcel-gcse/english-literature-edexcel-gcse-written.js'],
    'English Literature_OCR|gcse': ['questions/english-literature-ocr-gcse/english-literature-ocr-gcse-written.js'],
    'English Literature_Eduqas|gcse': ['questions/english-literature-eduqas-gcse/english-literature-eduqas-gcse-written.js'],
    'French_AQA|gcse': ['questions/french-aqa-gcse/french-aqa-gcse-written.js'],
    'French_Edexcel|gcse': ['questions/french-edexcel-gcse/french-edexcel-gcse-written.js'],
    'Spanish_AQA|gcse': ['questions/spanish-aqa-gcse/spanish-aqa-gcse-written.js'],
    'Spanish_Edexcel|gcse': ['questions/spanish-edexcel-gcse/spanish-edexcel-gcse-written.js'],
    'German_AQA|gcse': ['questions/german-aqa-gcse/german-aqa-gcse-written.js'],
    'German_Edexcel|gcse': ['questions/german-edexcel-gcse/german-edexcel-gcse-written.js'],
    'Religious Studies_Eduqas|gcse': ['questions/religious-studies-eduqas-gcse/religious-studies-eduqas-gcse-written.js'],
    'Religious Studies_OCR|gcse': ['questions/religious-studies-ocr-gcse/religious-studies-ocr-gcse-written.js'],
    'Religious Studies_Edexcel|gcse': ['questions/religious-studies-edexcel-gcse/religious-studies-edexcel-gcse-written.js'],
    'Religious Studies_AQA|gcse': ['questions/religious-studies-aqa-gcse/religious-studies-aqa-gcse-written.js'],
    'English Literature_AQA B|alevel': ['questions/english-literature-aqa-b-alevel/english-literature-aqa-b-alevel-written.js'],
    'Mathematics_Edexcel IGCSE|gcse': ['questions/maths-edexcel-igcse/maths-edexcel-igcse-written.js'],
    'English Language_AQA|alevel': ['questions/english-language-aqa-alevel/english-language-aqa-alevel-written.js'],
    'English Language_OCR|alevel': ['questions/english-language-ocr-alevel/english-language-ocr-alevel-written.js'],
    'English Language_Edexcel|alevel': ['questions/english-language-edexcel-alevel/english-language-edexcel-alevel-written.js'],
    'English Language_Eduqas|alevel': ['questions/english-language-eduqas-alevel/english-language-eduqas-alevel-written.js'],
    'English Language_Edexcel IGCSE|gcse': ['questions/english-language-edexcel-igcse/english-language-edexcel-igcse-written.js'],
    'Business Studies_AQA 2027|alevel': ['questions/business-aqa-2027-alevel/business-aqa-2027-alevel-written.js'],
    'Business Studies_AQA|alevel': ['questions/business-aqa-alevel/business-aqa-alevel-written.js'],
    'Business Studies_OCR 2027|alevel': ['questions/business-ocr-2027-alevel/business-ocr-2027-alevel-written.js'],
    'Business Studies_OCR|alevel': ['questions/business-ocr-alevel/business-ocr-alevel-written.js'],
    'Business Studies_Eduqas|alevel': ['questions/business-eduqas-alevel/business-eduqas-alevel-written.js'],
    'English Literature_Edexcel IGCSE|gcse': ['questions/english-literature-edexcel-igcse/english-literature-edexcel-igcse-written.js'],
    'History_AQA|alevel': ['questions/history-aqa-alevel/history-aqa-alevel-written.js'],
    'Religious Studies_Edexcel Catholic|gcse': ['questions/religious-studies-edexcel-catholic-gcse/religious-studies-edexcel-catholic-gcse-written.js'],
    'Religious Studies_AQA Catholic|gcse': ['questions/religious-studies-aqa-catholic-gcse/religious-studies-aqa-catholic-gcse-written.js'],
    'Religious Studies_Eduqas Catholic|gcse': ['questions/religious-studies-eduqas-catholic-gcse/religious-studies-eduqas-catholic-gcse-written.js'],
    'History_OCR|alevel': ['questions/history-ocr-alevel/history-ocr-alevel-written.js'],
    'Computer Science_Edexcel|gcse': ['questions/cs-edexcel-gcse/cs-edexcel-gcse-written.js'],
    'Mathematics_Eduqas|gcse': ['questions/maths-eduqas-gcse/maths-eduqas-gcse-written.js'],
    'Computer Science_Eduqas|gcse': ['questions/cs-eduqas-gcse/cs-eduqas-gcse-written.js'],
    'Geography_Edexcel A|gcse': ['questions/geography-edexcel-a-gcse/geography-edexcel-a-gcse-written.js'],
    'Geography_OCR A|gcse': ['questions/geography-ocr-a-gcse/geography-ocr-a-gcse-written.js'],
    'Geography_Eduqas A|gcse': ['questions/geography-eduqas-a-gcse/geography-eduqas-a-gcse-written.js'],
    'History_Edexcel|alevel': ['questions/history-edexcel-alevel/history-edexcel-alevel-written.js'],
    'Biology_Eduqas|alevel': ['questions/biology-eduqas-alevel/biology-eduqas-alevel-written.js'],
    'Chemistry_Eduqas|alevel': ['questions/chemistry-eduqas-alevel/chemistry-eduqas-alevel-written.js'],
    'English Literature_AQA A|alevel': ['questions/english-literature-aqa-a-alevel/english-literature-aqa-a-alevel-written.js'],
    'English Literature_Eduqas|alevel': ['questions/english-literature-eduqas-alevel/english-literature-eduqas-alevel-written.js'],
    'Physics_Eduqas|alevel': ['questions/physics-eduqas-alevel/physics-eduqas-alevel-written.js'],
    'English Literature_Edexcel|alevel': ['questions/english-literature-edexcel-alevel/english-literature-edexcel-alevel-written.js'],
    'English Literature_OCR|alevel': ['questions/english-literature-ocr-alevel/english-literature-ocr-alevel-written.js'],
    'Computer Science_Eduqas|alevel': ['questions/cs-eduqas-alevel/cs-eduqas-alevel-written.js'],
    'Economics_Eduqas|alevel': ['questions/economics-eduqas-alevel/economics-eduqas-alevel-written.js'],
    'Business Studies_AQA|gcse': ['questions/business-aqa-gcse/business-aqa-gcse-written.js'],
    'Business Studies_Edexcel|gcse': ['questions/business-edexcel-gcse/business-edexcel-gcse-written.js'],
    'Business Studies_OCR|gcse': ['questions/business-ocr-gcse/business-ocr-gcse-written.js'],
    'Business Studies_Eduqas|gcse': ['questions/business-eduqas-gcse/business-eduqas-gcse-written.js'],
    'Law_AQA|alevel': ['questions/law-aqa-alevel/law-aqa-alevel-written.js'],
    'Law_OCR|alevel': ['questions/law-ocr-alevel/law-ocr-alevel-written.js'],
    'Law_Eduqas|alevel': ['questions/law-eduqas-alevel/law-eduqas-alevel-written.js'],
    'Religious Studies_AQA|alevel': ['questions/religious-studies-aqa-alevel/religious-studies-aqa-alevel-written.js'],
    'Religious Studies_Edexcel|alevel': ['questions/religious-studies-edexcel-alevel/religious-studies-edexcel-alevel-written.js'],
    'Religious Studies_OCR|alevel': ['questions/religious-studies-ocr-alevel/religious-studies-ocr-alevel-written.js'],
    'Religious Studies_Eduqas|alevel': ['questions/religious-studies-eduqas-alevel/religious-studies-eduqas-alevel-written.js'],
    'Politics_AQA|alevel':         ['questions/politics/politics-aqa-alevel-ai-feedback.js'],
    'Politics_Edexcel|alevel':     ['questions/politics/politics-edexcel-alevel-ai-feedback.js'],
    'Business Studies_Edexcel|alevel': ['questions/business/business-edexcel-alevel-ai-feedback.js'],
  };

  const AI_FEEDBACK_MAP = {
    'Physics_AQA':              () => typeof PHYSICS_AQA_AI_FEEDBACK !== 'undefined' ? PHYSICS_AQA_AI_FEEDBACK : null,
    'Physics_Edexcel':          () => typeof PHYSICS_EDEXCEL_AI_FEEDBACK !== 'undefined' ? PHYSICS_EDEXCEL_AI_FEEDBACK : null,
    'Physics_OCR A':            () => typeof PHYSICS_OCR_A_AI_FEEDBACK !== 'undefined' ? PHYSICS_OCR_A_AI_FEEDBACK : null,
    'Physics_OCR B':            () => typeof PHYSICS_OCR_B_AI_FEEDBACK !== 'undefined' ? PHYSICS_OCR_B_AI_FEEDBACK : null,
    'Combined Science_AQA|gcse': () => typeof COMBINED_SCIENCE_AQA_GCSE_WRITTEN !== 'undefined' ? COMBINED_SCIENCE_AQA_GCSE_WRITTEN : null,
    'English Language_AQA|gcse': () => typeof ENGLISH_LANGUAGE_AQA_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_AQA_GCSE_WRITTEN : null,
    'Physics_AQA|gcse':         () => typeof PHYSICS_AQA_GCSE_AI_FEEDBACK !== 'undefined' ? PHYSICS_AQA_GCSE_AI_FEEDBACK : null,
    'Physics_Edexcel|gcse':     () => typeof PHYSICS_EDEXCEL_GCSE_AI_FEEDBACK !== 'undefined' ? PHYSICS_EDEXCEL_GCSE_AI_FEEDBACK : null,
    'Physics_OCR A|gcse':       () => typeof PHYSICS_OCR_A_GCSE_AI_FEEDBACK !== 'undefined' ? PHYSICS_OCR_A_GCSE_AI_FEEDBACK : null,
    'Physics_OCR B|gcse':       () => typeof PHYSICS_OCR_B_GCSE_AI_FEEDBACK !== 'undefined' ? PHYSICS_OCR_B_GCSE_AI_FEEDBACK : null,
    'Biology_AQA':              () => typeof BIOLOGY_AQA_AI_FEEDBACK !== 'undefined' ? BIOLOGY_AQA_AI_FEEDBACK : null,
    'Biology_Edexcel A':        () => typeof BIOLOGY_EDEXCEL_A_AI_FEEDBACK !== 'undefined' ? BIOLOGY_EDEXCEL_A_AI_FEEDBACK : null,
    'Biology_Edexcel B':        () => typeof BIOLOGY_EDEXCEL_B_AI_FEEDBACK !== 'undefined' ? BIOLOGY_EDEXCEL_B_AI_FEEDBACK : null,
    'Biology_OCR A':            () => typeof BIOLOGY_OCR_A_AI_FEEDBACK !== 'undefined' ? BIOLOGY_OCR_A_AI_FEEDBACK : null,
    'Biology_OCR B':            () => typeof BIOLOGY_OCR_B_AI_FEEDBACK !== 'undefined' ? BIOLOGY_OCR_B_AI_FEEDBACK : null,
    'Biology_AQA|gcse':         () => typeof BIOLOGY_AQA_GCSE_AI_FEEDBACK !== 'undefined' ? BIOLOGY_AQA_GCSE_AI_FEEDBACK : null,
    'Biology_Edexcel|gcse':     () => typeof BIOLOGY_EDEXCEL_GCSE_AI_FEEDBACK !== 'undefined' ? BIOLOGY_EDEXCEL_GCSE_AI_FEEDBACK : null,
    'Biology_Edexcel IGCSE|gcse': () => typeof BIOLOGY_EDEXCEL_IGCSE_AI_FEEDBACK !== 'undefined' ? BIOLOGY_EDEXCEL_IGCSE_AI_FEEDBACK : null,
    'Biology_OCR A|gcse':       () => typeof BIOLOGY_OCR_A_GCSE_AI_FEEDBACK !== 'undefined' ? BIOLOGY_OCR_A_GCSE_AI_FEEDBACK : null,
    'Biology_OCR B|gcse':       () => typeof BIOLOGY_OCR_B_GCSE_AI_FEEDBACK !== 'undefined' ? BIOLOGY_OCR_B_GCSE_AI_FEEDBACK : null,
    'Chemistry_AQA':            () => typeof CHEMISTRY_AQA_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_AQA_AI_FEEDBACK : null,
    'Chemistry_AQA|gcse':       () => typeof CHEMISTRY_AQA_GCSE_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_AQA_GCSE_AI_FEEDBACK : null,
    'Chemistry_Edexcel':        () => typeof CHEMISTRY_EDEXCEL_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_EDEXCEL_AI_FEEDBACK : null,
    'Chemistry_Edexcel|gcse':   () => typeof CHEMISTRY_EDEXCEL_GCSE_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_EDEXCEL_GCSE_AI_FEEDBACK : null,
    'Chemistry_OCR A':          () => typeof CHEMISTRY_OCR_A_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_OCR_A_AI_FEEDBACK : null,
    'Chemistry_OCR A|gcse':     () => typeof CHEMISTRY_OCR_A_GCSE_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_OCR_A_GCSE_AI_FEEDBACK : null,
    'Chemistry_OCR B|gcse':     () => typeof CHEMISTRY_OCR_B_GCSE_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_OCR_B_GCSE_AI_FEEDBACK : null,
    'Chemistry_OCR B':          () => typeof CHEMISTRY_OCR_B_AI_FEEDBACK !== 'undefined' ? CHEMISTRY_OCR_B_AI_FEEDBACK : null,
    'Computer Science_AQA|alevel': () => typeof CS_AQA_AI_FEEDBACK !== 'undefined' ? CS_AQA_AI_FEEDBACK : null,
    'Computer Science_OCR|alevel': () => typeof CS_OCR_AI_FEEDBACK !== 'undefined' ? CS_OCR_AI_FEEDBACK : null,
    'Economics_AQA':            () => typeof ECONOMICS_AQA_WRITTEN !== 'undefined' ? ECONOMICS_AQA_WRITTEN : null,
    'Economics_Edexcel A':      () => typeof ECONOMICS_EDEXCEL_A_WRITTEN !== 'undefined' ? ECONOMICS_EDEXCEL_A_WRITTEN : null,
    'Economics_Edexcel B':      () => typeof ECONOMICS_EDEXCEL_B_WRITTEN !== 'undefined' ? ECONOMICS_EDEXCEL_B_WRITTEN : null,
    'Economics_OCR':            () => typeof ECONOMICS_OCR_WRITTEN !== 'undefined' ? ECONOMICS_OCR_WRITTEN : null,
    'Mathematics_OCR|gcse':     () => typeof MATHS_OCR_WRITTEN !== 'undefined' ? MATHS_OCR_WRITTEN : null,
    'Mathematics_AQA|gcse':     () => typeof MATHS_AQA_GCSE_WRITTEN !== 'undefined' ? MATHS_AQA_GCSE_WRITTEN : null,
    'Mathematics_Edexcel|gcse': () => typeof MATHS_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? MATHS_EDEXCEL_GCSE_WRITTEN : null,
    'Geography_AQA':            () => typeof GEOGRAPHY_AQA_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_AQA_AI_FEEDBACK : null,
    'Geography_Edexcel':        () => typeof GEOGRAPHY_EDEXCEL_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_EDEXCEL_AI_FEEDBACK : null,
    'Geography_AQA|gcse':       () => typeof GEOGRAPHY_AQA_GCSE_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_AQA_GCSE_AI_FEEDBACK : null,
    'Geography_Edexcel|gcse':   () => typeof GEOGRAPHY_EDEXCEL_GCSE_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_EDEXCEL_GCSE_AI_FEEDBACK : null,
    'Geography_OCR|gcse':       () => typeof GEOGRAPHY_OCR_GCSE_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_OCR_GCSE_AI_FEEDBACK : null,
    'Geography_Eduqas|gcse':    () => typeof GEOGRAPHY_EDUQAS_GCSE_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_EDUQAS_GCSE_AI_FEEDBACK : null,
    'Geography_Eduqas|alevel':  () => typeof GEOGRAPHY_EDUQAS_ALEVEL_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_EDUQAS_ALEVEL_AI_FEEDBACK : null,
    'Geography_OCR':            () => typeof GEOGRAPHY_OCR_AI_FEEDBACK !== 'undefined' ? GEOGRAPHY_OCR_AI_FEEDBACK : null,
    'Psychology_AQA|alevel': () => typeof PSYCHOLOGY_AQA_ALEVEL_WRITTEN !== 'undefined' ? PSYCHOLOGY_AQA_ALEVEL_WRITTEN : null,
    'Combined Science_Edexcel|gcse': () => typeof COMBINED_SCIENCE_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? COMBINED_SCIENCE_EDEXCEL_GCSE_WRITTEN : null,
    'Combined Science_OCR A|gcse': () => typeof COMBINED_SCIENCE_OCR_A_GCSE_WRITTEN !== 'undefined' ? COMBINED_SCIENCE_OCR_A_GCSE_WRITTEN : null,
    'Combined Science_OCR B|gcse': () => typeof COMBINED_SCIENCE_OCR_B_GCSE_WRITTEN !== 'undefined' ? COMBINED_SCIENCE_OCR_B_GCSE_WRITTEN : null,
    'English Language_Edexcel|gcse': () => typeof ENGLISH_LANGUAGE_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_GCSE_WRITTEN : null,
    'English Language_OCR|gcse': () => typeof ENGLISH_LANGUAGE_OCR_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_OCR_GCSE_WRITTEN : null,
    'English Language_Eduqas|gcse': () => typeof ENGLISH_LANGUAGE_EDUQAS_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_EDUQAS_GCSE_WRITTEN : null,
    'Psychology_Edexcel|alevel': () => typeof PSYCHOLOGY_EDEXCEL_ALEVEL_WRITTEN !== 'undefined' ? PSYCHOLOGY_EDEXCEL_ALEVEL_WRITTEN : null,
    'Psychology_OCR|alevel': () => typeof PSYCHOLOGY_OCR_ALEVEL_WRITTEN !== 'undefined' ? PSYCHOLOGY_OCR_ALEVEL_WRITTEN : null,
    'Psychology_Eduqas|alevel': () => typeof PSYCHOLOGY_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? PSYCHOLOGY_EDUQAS_ALEVEL_WRITTEN : null,
    'History_AQA|gcse': () => typeof HISTORY_AQA_GCSE_WRITTEN !== 'undefined' ? HISTORY_AQA_GCSE_WRITTEN : null,
    'History_Edexcel|gcse': () => typeof HISTORY_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? HISTORY_EDEXCEL_GCSE_WRITTEN : null,
    'History_OCR A|gcse': () => typeof HISTORY_OCR_A_GCSE_WRITTEN !== 'undefined' ? HISTORY_OCR_A_GCSE_WRITTEN : null,
    'History_OCR B|gcse': () => typeof HISTORY_OCR_B_GCSE_WRITTEN !== 'undefined' ? HISTORY_OCR_B_GCSE_WRITTEN : null,
    'Sociology_AQA|alevel': () => typeof SOCIOLOGY_AQA_ALEVEL_WRITTEN !== 'undefined' ? SOCIOLOGY_AQA_ALEVEL_WRITTEN : null,
    'Sociology_OCR|alevel': () => typeof SOCIOLOGY_OCR_ALEVEL_WRITTEN !== 'undefined' ? SOCIOLOGY_OCR_ALEVEL_WRITTEN : null,
    'History_Eduqas|gcse': () => typeof HISTORY_EDUQAS_GCSE_WRITTEN !== 'undefined' ? HISTORY_EDUQAS_GCSE_WRITTEN : null,
    'Sociology_Eduqas|alevel': () => typeof SOCIOLOGY_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? SOCIOLOGY_EDUQAS_ALEVEL_WRITTEN : null,
    'English Literature_AQA|gcse': () => typeof ENGLISH_LITERATURE_AQA_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_AQA_GCSE_WRITTEN : null,
    'English Literature_Edexcel|gcse': () => typeof ENGLISH_LITERATURE_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_GCSE_WRITTEN : null,
    'English Literature_OCR|gcse': () => typeof ENGLISH_LITERATURE_OCR_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_OCR_GCSE_WRITTEN : null,
    'English Literature_Eduqas|gcse': () => typeof ENGLISH_LITERATURE_EDUQAS_GCSE_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_EDUQAS_GCSE_WRITTEN : null,
    'French_AQA|gcse': () => typeof FRENCH_AQA_GCSE_WRITTEN !== 'undefined' ? FRENCH_AQA_GCSE_WRITTEN : null,
    'French_Edexcel|gcse': () => typeof FRENCH_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? FRENCH_EDEXCEL_GCSE_WRITTEN : null,
    'Spanish_AQA|gcse': () => typeof SPANISH_AQA_GCSE_WRITTEN !== 'undefined' ? SPANISH_AQA_GCSE_WRITTEN : null,
    'Spanish_Edexcel|gcse': () => typeof SPANISH_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? SPANISH_EDEXCEL_GCSE_WRITTEN : null,
    'German_AQA|gcse': () => typeof GERMAN_AQA_GCSE_WRITTEN !== 'undefined' ? GERMAN_AQA_GCSE_WRITTEN : null,
    'German_Edexcel|gcse': () => typeof GERMAN_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? GERMAN_EDEXCEL_GCSE_WRITTEN : null,
    'Religious Studies_Eduqas|gcse': () => typeof RELIGIOUS_STUDIES_EDUQAS_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_GCSE_WRITTEN : null,
    'Religious Studies_OCR|gcse': () => typeof RELIGIOUS_STUDIES_OCR_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_OCR_GCSE_WRITTEN : null,
    'Religious Studies_Edexcel|gcse': () => typeof RELIGIOUS_STUDIES_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_GCSE_WRITTEN : null,
    'Religious Studies_AQA|gcse': () => typeof RELIGIOUS_STUDIES_AQA_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_AQA_GCSE_WRITTEN : null,
    'English Literature_AQA B|alevel': () => typeof ENGLISH_LITERATURE_AQA_B_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_AQA_B_ALEVEL_WRITTEN : null,
    'Mathematics_Edexcel IGCSE|gcse': () => typeof MATHS_EDEXCEL_IGCSE_WRITTEN !== 'undefined' ? MATHS_EDEXCEL_IGCSE_WRITTEN : null,
    'English Language_AQA|alevel': () => typeof ENGLISH_LANGUAGE_AQA_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_AQA_ALEVEL_WRITTEN : null,
    'English Language_OCR|alevel': () => typeof ENGLISH_LANGUAGE_OCR_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_OCR_ALEVEL_WRITTEN : null,
    'English Language_Edexcel|alevel': () => typeof ENGLISH_LANGUAGE_EDEXCEL_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_ALEVEL_WRITTEN : null,
    'English Language_Eduqas|alevel': () => typeof ENGLISH_LANGUAGE_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_EDUQAS_ALEVEL_WRITTEN : null,
    'English Language_Edexcel IGCSE|gcse': () => typeof ENGLISH_LANGUAGE_EDEXCEL_IGCSE_WRITTEN !== 'undefined' ? ENGLISH_LANGUAGE_EDEXCEL_IGCSE_WRITTEN : null,
    'Business Studies_AQA 2027|alevel': () => typeof BUSINESS_AQA_2027_ALEVEL_WRITTEN !== 'undefined' ? BUSINESS_AQA_2027_ALEVEL_WRITTEN : null,
    'Business Studies_AQA|alevel': () => typeof BUSINESS_AQA_ALEVEL_WRITTEN !== 'undefined' ? BUSINESS_AQA_ALEVEL_WRITTEN : null,
    'Business Studies_OCR 2027|alevel': () => typeof BUSINESS_OCR_2027_ALEVEL_WRITTEN !== 'undefined' ? BUSINESS_OCR_2027_ALEVEL_WRITTEN : null,
    'Business Studies_OCR|alevel': () => typeof BUSINESS_OCR_ALEVEL_WRITTEN !== 'undefined' ? BUSINESS_OCR_ALEVEL_WRITTEN : null,
    'Business Studies_Eduqas|alevel': () => typeof BUSINESS_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? BUSINESS_EDUQAS_ALEVEL_WRITTEN : null,
    'English Literature_Edexcel IGCSE|gcse': () => typeof ENGLISH_LITERATURE_EDEXCEL_IGCSE_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_IGCSE_WRITTEN : null,
    'History_AQA|alevel': () => typeof HISTORY_AQA_ALEVEL_WRITTEN !== 'undefined' ? HISTORY_AQA_ALEVEL_WRITTEN : null,
    'Religious Studies_Edexcel Catholic|gcse': () => typeof RELIGIOUS_STUDIES_EDEXCEL_CATHOLIC_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_CATHOLIC_GCSE_WRITTEN : null,
    'Religious Studies_AQA Catholic|gcse': () => typeof RELIGIOUS_STUDIES_AQA_CATHOLIC_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_AQA_CATHOLIC_GCSE_WRITTEN : null,
    'Religious Studies_Eduqas Catholic|gcse': () => typeof RELIGIOUS_STUDIES_EDUQAS_CATHOLIC_GCSE_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_CATHOLIC_GCSE_WRITTEN : null,
    'History_OCR|alevel': () => typeof HISTORY_OCR_ALEVEL_WRITTEN !== 'undefined' ? HISTORY_OCR_ALEVEL_WRITTEN : null,
    'Computer Science_Edexcel|gcse': () => typeof CS_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? CS_EDEXCEL_GCSE_WRITTEN : null,
    'Mathematics_Eduqas|gcse': () => typeof MATHS_EDUQAS_GCSE_WRITTEN !== 'undefined' ? MATHS_EDUQAS_GCSE_WRITTEN : null,
    'Computer Science_Eduqas|gcse': () => typeof CS_EDUQAS_GCSE_WRITTEN !== 'undefined' ? CS_EDUQAS_GCSE_WRITTEN : null,
    'Geography_Edexcel A|gcse': () => typeof GEOGRAPHY_EDEXCEL_A_GCSE_WRITTEN !== 'undefined' ? GEOGRAPHY_EDEXCEL_A_GCSE_WRITTEN : null,
    'Geography_OCR A|gcse': () => typeof GEOGRAPHY_OCR_A_GCSE_WRITTEN !== 'undefined' ? GEOGRAPHY_OCR_A_GCSE_WRITTEN : null,
    'Geography_Eduqas A|gcse': () => typeof GEOGRAPHY_EDUQAS_A_GCSE_WRITTEN !== 'undefined' ? GEOGRAPHY_EDUQAS_A_GCSE_WRITTEN : null,
    'History_Edexcel|alevel': () => typeof HISTORY_EDEXCEL_ALEVEL_WRITTEN !== 'undefined' ? HISTORY_EDEXCEL_ALEVEL_WRITTEN : null,
    'Biology_Eduqas|alevel': () => typeof BIOLOGY_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? BIOLOGY_EDUQAS_ALEVEL_WRITTEN : null,
    'Chemistry_Eduqas|alevel': () => typeof CHEMISTRY_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? CHEMISTRY_EDUQAS_ALEVEL_WRITTEN : null,
    'English Literature_AQA A|alevel': () => typeof ENGLISH_LITERATURE_AQA_A_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_AQA_A_ALEVEL_WRITTEN : null,
    'English Literature_Eduqas|alevel': () => typeof ENGLISH_LITERATURE_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_EDUQAS_ALEVEL_WRITTEN : null,
    'Physics_Eduqas|alevel': () => typeof PHYSICS_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? PHYSICS_EDUQAS_ALEVEL_WRITTEN : null,
    'English Literature_Edexcel|alevel': () => typeof ENGLISH_LITERATURE_EDEXCEL_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_EDEXCEL_ALEVEL_WRITTEN : null,
    'English Literature_OCR|alevel': () => typeof ENGLISH_LITERATURE_OCR_ALEVEL_WRITTEN !== 'undefined' ? ENGLISH_LITERATURE_OCR_ALEVEL_WRITTEN : null,
    'Computer Science_Eduqas|alevel': () => typeof CS_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? CS_EDUQAS_ALEVEL_WRITTEN : null,
    'Economics_Eduqas|alevel': () => typeof ECONOMICS_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? ECONOMICS_EDUQAS_ALEVEL_WRITTEN : null,
    'Business Studies_AQA|gcse': () => typeof BUSINESS_AQA_GCSE_WRITTEN !== 'undefined' ? BUSINESS_AQA_GCSE_WRITTEN : null,
    'Business Studies_Edexcel|gcse': () => typeof BUSINESS_EDEXCEL_GCSE_WRITTEN !== 'undefined' ? BUSINESS_EDEXCEL_GCSE_WRITTEN : null,
    'Business Studies_OCR|gcse': () => typeof BUSINESS_OCR_GCSE_WRITTEN !== 'undefined' ? BUSINESS_OCR_GCSE_WRITTEN : null,
    'Business Studies_Eduqas|gcse': () => typeof BUSINESS_EDUQAS_GCSE_WRITTEN !== 'undefined' ? BUSINESS_EDUQAS_GCSE_WRITTEN : null,
    'Law_AQA|alevel': () => typeof LAW_AQA_ALEVEL_WRITTEN !== 'undefined' ? LAW_AQA_ALEVEL_WRITTEN : null,
    'Law_OCR|alevel': () => typeof LAW_OCR_ALEVEL_WRITTEN !== 'undefined' ? LAW_OCR_ALEVEL_WRITTEN : null,
    'Law_Eduqas|alevel': () => typeof LAW_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? LAW_EDUQAS_ALEVEL_WRITTEN : null,
    'Religious Studies_AQA|alevel': () => typeof RELIGIOUS_STUDIES_AQA_ALEVEL_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_AQA_ALEVEL_WRITTEN : null,
    'Religious Studies_Edexcel|alevel': () => typeof RELIGIOUS_STUDIES_EDEXCEL_ALEVEL_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDEXCEL_ALEVEL_WRITTEN : null,
    'Religious Studies_OCR|alevel': () => typeof RELIGIOUS_STUDIES_OCR_ALEVEL_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_OCR_ALEVEL_WRITTEN : null,
    'Religious Studies_Eduqas|alevel': () => typeof RELIGIOUS_STUDIES_EDUQAS_ALEVEL_WRITTEN !== 'undefined' ? RELIGIOUS_STUDIES_EDUQAS_ALEVEL_WRITTEN : null,
    'Politics_AQA|alevel':      () => typeof POLITICS_AQA_AI_FEEDBACK !== 'undefined' ? POLITICS_AQA_AI_FEEDBACK : null,
    'Politics_Edexcel|alevel':  () => typeof POLITICS_EDEXCEL_AI_FEEDBACK !== 'undefined' ? POLITICS_EDEXCEL_AI_FEEDBACK : null,
    'Business Studies_Edexcel|alevel': () => typeof BUSINESS_EDEXCEL_AI_FEEDBACK !== 'undefined' ? BUSINESS_EDEXCEL_AI_FEEDBACK : null,
  };

  const _loadedScripts = new Set();
  const _bundlePromises = {};
  const _aiBundlePromises = {};

  function loadScriptOnce(src) {
    if (_loadedScripts.has(src)) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload  = () => { _loadedScripts.add(src); resolve(); };
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  // Defined once in supabase-config.js, which every page loads first.
  const lvSuffix = (level) => window.levelSuffix(level);
  const lvLookup = (map, base) => window.levelLookup(map, base);

  function loadPracticeBundle(subjectKey) {
    if (_bundlePromises[subjectKey]) return _bundlePromises[subjectKey];
    const files = lvLookup(BUNDLE_MAP, subjectKey);
    if (!files) return Promise.resolve();
    _bundlePromises[subjectKey] = files.reduce(
      (chain, src) => chain.then(() => loadScriptOnce(src)),
      Promise.resolve()
    );
    return _bundlePromises[subjectKey];
  }

  function getPracticeBank(subjectKey) {
    const getter = lvLookup(PRACTICE_MAP, subjectKey);
    if (!getter) return null;
    return getter();
  }

  // Returns the array of question objects for a topic, normalising both shapes:
  //   A: { topicId: { name, questions: [...] } }
  //   B: { topicId: [...] }
  function getPracticeTopicQuestions(subjectKey, topicId) {
    const bank = getPracticeBank(subjectKey);
    if (!bank || !topicId) return [];
    const data = bank[topicId];
    if (!data) return [];
    const questions = Array.isArray(data) ? data : (data.questions || []);
    return questions.filter(q => q && q.q);
  }

  // ── AI feedback loaders (mirror practice loaders) ────────────────
  function loadAiFeedbackBundle(subjectKey) {
    if (_aiBundlePromises[subjectKey]) return _aiBundlePromises[subjectKey];
    const files = lvLookup(AI_FEEDBACK_BUNDLE_MAP, subjectKey);
    if (!files) return Promise.resolve();
    _aiBundlePromises[subjectKey] = files.reduce(
      (chain, src) => chain.then(() => window.loadProScript(src)), // Pro-only: served from /pro/
      Promise.resolve()
    ).catch(err => { delete _aiBundlePromises[subjectKey]; throw err; });
    return _aiBundlePromises[subjectKey];
  }

  function getAiFeedbackBank(subjectKey) {
    const getter = lvLookup(AI_FEEDBACK_MAP, subjectKey);
    if (!getter) return null;
    return getter();
  }

  function getAiFeedbackTopicQuestions(subjectKey, topicId) {
    const bank = getAiFeedbackBank(subjectKey);
    if (!bank || !topicId) return [];
    const data = bank[topicId];
    if (!data) return [];
    let questions;
    if (Array.isArray(data)) {
      questions = data;
    } else if (Array.isArray(data.green) || Array.isArray(data.amber) || Array.isArray(data.red)) {
      // Tiered shape (e.g. economics *-written.js): flatten green → amber → red.
      questions = [...(data.green || []), ...(data.amber || []), ...(data.red || [])];
    } else {
      questions = data.questions || [];
    }
    return questions.filter(q => q && q.q);
  }

  // Expose
  window.PRACTICE_BUNDLE_MAP    = BUNDLE_MAP;
  window.PRACTICE_GLOBAL_MAP    = PRACTICE_MAP;
  window.loadPracticeBundle     = loadPracticeBundle;
  window.getPracticeBank        = getPracticeBank;
  window.getPracticeTopicQuestions = getPracticeTopicQuestions;

  window.AI_FEEDBACK_BUNDLE_MAP = AI_FEEDBACK_BUNDLE_MAP;
  window.AI_FEEDBACK_GLOBAL_MAP = AI_FEEDBACK_MAP;
  window.loadAiFeedbackBundle   = loadAiFeedbackBundle;
  window.getAiFeedbackBank      = getAiFeedbackBank;
  window.getAiFeedbackTopicQuestions = getAiFeedbackTopicQuestions;
})();
