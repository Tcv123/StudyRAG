-- Run BEFORE fm-ocr-a-alevel.sql and fm-ocr-b-alevel.sql.
-- Five Further Maths topics held cards on the wrong content. Keep a backup, then remove them.
CREATE TABLE IF NOT EXISTS backups.flashcards_2026_12_24_fm_ocr AS
SELECT * FROM flashcards
WHERE subject = 'Further Mathematics' AND level = 'alevel'
  AND ((exam_board = 'OCR A' AND topic_id IN ('1.9', 'S1.5', 'M1.5', 'D1.5'))
    OR (exam_board = 'OCR B' AND (topic_id = 'A1.5' OR (topic_id = 'S1.5' AND front LIKE 'What is a runs test%'))));
DELETE FROM flashcards WHERE id IN (SELECT id FROM backups.flashcards_2026_12_24_fm_ocr);
