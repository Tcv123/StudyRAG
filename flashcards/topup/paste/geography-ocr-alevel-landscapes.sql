-- Flashcards for OCR A-level Geography: coastal, glaciated and dryland landscapes.
-- Paste the whole file into the Supabase SQL editor and run it.
-- 1. Moves the glacier cards out of topic 1.1 into Glaciated Landscapes. A card keeps
--    its id, so each student's review history stays with it. Nothing is deleted.
-- 2. Brings the three topics up to 30 cards. Safe to re-run.
BEGIN;

UPDATE flashcards SET topic_id = '1.4', topic_name = 'Glaciated Landscapes'
WHERE subject = 'Geography' AND exam_board = 'OCR' AND level = 'alevel' AND topic_id = '1.1' AND front IN (
  'Outline glacial systems and key processes.',
  'Distinguish polar and temperate glaciers.',
  'Outline the formation of a corrie.',
  'Outline the formation of a U-shaped valley.',
  'Distinguish drumlin, esker and erratic.',
  'Outline pressures on a glacial environment.',
  'What is plucking?',
  'What is glacial abrasion?',
  'What is a roche moutonnée?',
  'What is a hanging valley?',
  'What is glacial mass balance?');

UPDATE flashcards SET topic_name = 'Coastal Landscapes'
WHERE subject = 'Geography' AND exam_board = 'OCR' AND level = 'alevel' AND topic_id = '1.1';

WITH v(subject, exam_board, level, topic_id, topic_name, front, back, ord) AS (VALUES
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a landscape system?', 'A set of interrelated components (inputs, processes, stores, outputs) that together form a landscape, such as a coast or glacier.', 1),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is negative feedback in a landscape system?', 'A process that counteracts change and restores equilibrium, e.g. a beach that eroded in a storm is rebuilt by constructive waves.', 2),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is positive feedback in a landscape system?', 'A process that amplifies change, e.g. glacier retreat exposes darker ground, which absorbs more heat and accelerates melting.', 3),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is freeze–thaw weathering?', 'Water enters cracks, freezes and expands, widening the cracks until the rock breaks.', 4),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a fjord?', 'A drowned glacial U-shaped valley flooded by sea-level rise.', 5),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a shore platform?', 'A gently sloping rock surface left at the foot of a cliff as it retreats. It is also called a wave-cut platform.', 6),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a geo?', 'A narrow, steep-sided inlet, worn by waves along a joint or fault in a cliff.', 7),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'How does a tombolo form?', 'A ridge of sand or shingle grows until it joins an island to the mainland.', 8),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'Why does a delta form?', 'A river brings sediment to the coast faster than waves and tides can remove it.', 9),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'How does salt marsh form?', 'Silt settles in calm water, salt-tolerant plants trap more sediment, and the surface slowly rises.', 10),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a ria?', 'A river valley flooded by a rise in sea level, such as the Fal estuary.', 11),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a raised beach?', 'An old beach left above the sea after a fall in sea level compared with the land.', 12),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a shingle beach such as Chesil Beach evidence of?', 'Rising sea level after the last glacial period pushed sediment from the sea bed towards the land.', 13),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is fetch?', 'The distance of open water over which the wind blows. A longer fetch gives larger waves.', 14),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'What is a sediment budget?', 'The balance between sediment gained and lost in a coastal system. A deficit means that the beach gets smaller.', 15),
  ('Geography', 'OCR', 'alevel', '1.1', 'Coastal Landscapes', 'How has the Aswan High Dam changed the Nile delta?', 'It traps river sediment, so less reaches the coast and the outer edge of the delta is eroded.', 16),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is plucking?', 'Ice freezes onto rock and pulls it away as the glacier moves.', 1),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is glacial abrasion?', 'Rocks embedded in the base of a glacier scrape and wear away the bedrock like sandpaper.', 2),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a roche moutonnée?', 'A rock outcrop smoothed by abrasion on the upstream side and plucked into a jagged shape on the downstream side.', 3),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a hanging valley?', 'A tributary valley left high above a main valley that was deepened more by a larger glacier; often has a waterfall.', 4),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is glacial mass balance?', 'The difference between accumulation (snowfall) and ablation (melting) over a year.', 5),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is an ice sheet?', 'A mass of ice of more than 50 000 km² that spreads outwards over the land, such as in Antarctica.', 6),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is basal sliding?', 'A glacier slides over its bed on a thin layer of meltwater. It happens in warm-based glaciers.', 7),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is internal deformation?', 'Ice crystals change shape and slip past each other under the weight of the ice above. It happens in all glaciers.', 8),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is the pressure melting point?', 'The temperature at which ice under pressure melts. It is slightly below 0 °C under thick ice.', 9),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How does snow turn into glacier ice?', 'New snow presses on the layers below, air is squeezed out, and snow becomes firn and then ice.', 10),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is the equilibrium line of a glacier?', 'The height at which accumulation and ablation are equal over a year.', 11),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'Why do many British corries face north to east?', 'These slopes get less sun, and snow blown by south-westerly winds collects there.', 12),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is an arête?', 'A sharp ridge left between two corries that have worn back towards each other, such as Striding Edge.', 13),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a pyramidal peak?', 'A sharp, pointed summit left where three or more corries have worn back, such as the Matterhorn.', 14),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a terminal moraine?', 'A ridge of till across the land that marks the furthest point reached by the ice.', 15),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a recessional moraine?', 'A ridge of till behind the terminal moraine, made when the retreat of the ice paused.', 16),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How is till different from glacio-fluvial material?', 'Till is unsorted, unlayered and angular. Glacio-fluvial material is sorted, layered and rounded.', 17),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is a kame?', 'A mound of sand and gravel dropped by meltwater in a hollow on the ice or at its edge.', 18),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is an outwash plain?', 'A wide, gently sloping area of sorted sand and gravel left by meltwater in front of the ice.', 19),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How does patterned ground form?', 'Frost heave lifts stones to the surface and they move outwards into polygons. On slopes they form stripes.', 20),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How does a closed-system pingo form?', 'A lake drains, permafrost grows into the wet ground, and trapped water freezes and pushes up a hill with an ice core.', 21),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'What is thermokarst?', 'Uneven ground with hollows and ponds, made when ice in the ground melts and the surface sinks.', 22),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How is the Trans-Alaska Pipeline kept from thawing the permafrost?', 'About 420 of its 800 miles are raised on supports, and heat pipes move heat from the ground to the air.', 23),
  ('Geography', 'OCR', 'alevel', '1.4', 'Glaciated Landscapes', 'How has hydroelectric power changed the Borgne river in Val d''Hérens?', 'Intakes remove most of the water and flush out sediment in bursts, so the bed has risen by up to 5 m in places since 1963.', 24),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a dryland?', 'An area where potential evapotranspiration is much greater than precipitation, with an aridity index below 0.65.', 1),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'How is the aridity index calculated?', 'Precipitation ÷ potential evapotranspiration. The lower the number, the drier the area.', 2),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What are the UNEP limits for arid and semi-arid areas?', 'Arid: 0.05 to 0.20. Semi-arid: 0.20 to 0.50. Below 0.05 is hyper-arid.', 3),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What are the three types of dryland in the OCR specification?', 'Polar drylands, mid- and low-latitude deserts, and semi-arid environments.', 4),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Why are polar drylands dry?', 'Very cold air holds little moisture and sinks, so there is hardly any precipitation, and water is frozen.', 5),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What are the main inputs to a dryland system?', 'Insolation, wind, rare rain, dew and fog, rivers from outside, and sediment.', 6),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Why does sinking air cause deserts at about 20° to 30° latitude?', 'It warms as it sinks and becomes drier, so clouds rarely form.', 7),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a rain shadow?', 'A dry area behind mountains, where air sinks and warms after losing its moisture on the other side.', 8),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is deflation?', 'Wind removes loose, dry, fine material and lowers the surface.', 9),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is saltation?', 'Sand grains bounce along in low jumps, mostly within 1 to 2 m of the ground.', 10),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is salt weathering?', 'Salty water evaporates in rock pores, and growing crystals push the grains apart.', 11),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is thermal fracture?', 'Rock cracks after expanding by day and contracting at night many times. It works better with some moisture.', 12),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a wadi?', 'A steep-sided, flat-floored channel that is dry except after storms, cut by flash floods.', 13),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a pedestal rock?', 'A rock with a narrow base and wider top, worn by blown sand and by weathering near the ground.', 14),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a ventifact?', 'A stone with smooth, flat faces and sharp edges, cut by sand carried in the wind.', 15),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a desert pavement?', 'A surface of closely packed stones, left when fine material is removed or raised by dust collecting below.', 16),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What wind conditions form a barchan?', 'Wind mostly from one direction, with a limited supply of sand. The horns point downwind.', 17),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a linear dune?', 'A long, narrow ridge of sand, formed where winds blow from two main directions or along the ridge.', 18),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a star dune?', 'A tall dune with several arms, formed where winds blow from several directions.', 19),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is an alluvial fan?', 'A cone of sediment dropped where a wadi leaves the mountains and the water slows and spreads.', 20),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a bajada?', 'A gentle slope of sediment made when alluvial fans join along a mountain front.', 21),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is a pediment?', 'A gently sloping surface of bare rock at the foot of a mountain, linked to past wetter periods.', 22),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is an inselberg?', 'A steep, isolated hill of resistant rock on a plain, often first formed by deep weathering in a wetter climate.', 23),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Name three periglacial features that can be found in drylands.', 'Frost-shattered debris, nivation hollows and solifluction deposits, left from colder periods.', 24),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Why is Death Valley so dry?', 'It is in the rain shadow of the Sierra Nevada and other ranges. Average rain is about 55 mm a year.', 25),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Where does the sand of the Namib Sand Sea mainly come from?', 'The Orange River. Waves and currents carry it north, and wind blows it inland.', 26),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'Where are star dunes found in the Namib?', 'Near the eastern edge of the sand sea, where winds are more varied. Some are over 300 m high.', 27),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'How has Glen Canyon Dam changed sand in the Grand Canyon?', 'It traps sediment in Lake Powell. Sand supply has fallen by over 90%, and sandbars have shrunk.', 28),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'How do off-road vehicles change desert plains?', 'They break crusts and pavements, so wind and water remove more material. Crusts may take from 5 to 530 years to recover.', 29),
  ('Geography', 'OCR', 'alevel', '1.5', 'Dryland Landscapes', 'What is loess?', 'Fine, wind-blown silt that is deposited at the edge of drylands or beyond.', 30)
),
fresh AS (
  SELECT v.* FROM v
  WHERE NOT EXISTS (
    SELECT 1 FROM flashcards f
    WHERE f.subject = v.subject AND f.exam_board = v.exam_board AND f.level = v.level
      AND f.topic_id = v.topic_id AND f.front = v.front)
),
cur AS (
  SELECT subject, exam_board, level, topic_id, count(*) AS n, max(card_order) AS mx
  FROM flashcards
  WHERE subject = 'Geography' AND exam_board = 'OCR' AND level = 'alevel'
  GROUP BY 1, 2, 3, 4
),
ranked AS (
  SELECT fr.*, coalesce(c.n, 0) AS n, coalesce(c.mx, 0) AS mx,
         row_number() OVER (PARTITION BY fr.topic_id ORDER BY fr.ord) AS rn
  FROM fresh fr
  LEFT JOIN cur c USING (subject, exam_board, level, topic_id)
)
INSERT INTO flashcards (subject, exam_board, topic_id, topic_name, front, back, card_order, level)
SELECT subject, exam_board, topic_id, topic_name, front, back, mx + rn, level
FROM ranked
WHERE n + rn <= 30;

COMMIT;

-- Check: this should list three topics with 30 cards each.
SELECT topic_id, topic_name, count(*) AS cards
FROM flashcards
WHERE subject = 'Geography' AND exam_board = 'OCR' AND level = 'alevel' AND topic_id IN ('1.1', '1.4', '1.5')
GROUP BY 1, 2 ORDER BY 1;
