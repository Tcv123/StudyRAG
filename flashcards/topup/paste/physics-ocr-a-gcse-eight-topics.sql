-- Flashcards for OCR A GCSE Physics (J249): eight topics in place of six.
-- Paste the whole file into the Supabase SQL editor and run it.
-- 1. Moves the magnetism and radioactivity cards to their own topics. A card keeps
--    its id, so each student's review history stays with it. Nothing is deleted.
-- 2. Brings the four topics up to 30 cards. Safe to re-run.
BEGIN;

UPDATE flashcards SET topic_id = 'P3B', topic_name = 'Magnetism and Magnetic Fields'
WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse' AND topic_id = 'P3' AND front IN (
  'What is a magnetic field?',
  'What is the direction of a magnetic field line?',
  'What happens when like magnetic poles are brought together?',
  'What happens when unlike magnetic poles are brought together?',
  'What is a permanent magnet?',
  'What is an induced magnet?',
  'Name three magnetic materials.',
  'How can you plot a magnetic field?',
  'What is electromagnetic induction?',
  'How can the induced potential difference be increased?',
  'When is a current induced?',
  'What is the generator effect?');

UPDATE flashcards SET topic_name = 'Electricity'
WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse' AND topic_id = 'P3';

UPDATE flashcards SET topic_id = 'P4B', topic_name = 'Radioactivity'
WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse' AND topic_id = 'P4' AND front IN (
  'What is the structure of an atom?',
  'What are the relative charges of protons, neutrons and electrons?',
  'What are the relative masses of protons, neutrons and electrons?',
  'What is the atomic number?',
  'What is the mass number?',
  'What is an isotope?',
  'What is radioactive decay?',
  'What is an alpha particle?',
  'What is a beta-minus particle?',
  'What is a positron?',
  'What is gamma radiation?',
  'What is the penetrating power of alpha, beta and gamma?',
  'What is the ionising power of alpha, beta and gamma?',
  'What happens in alpha decay?',
  'What happens in beta-minus decay?');

UPDATE flashcards SET topic_name = 'Waves in Matter'
WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse' AND topic_id = 'P4';

WITH v(subject, exam_board, level, topic_id, topic_name, front, back, ord) AS (VALUES
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is electric current?', 'The rate of flow of charge: I = Q/t.', 1),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is potential difference?', 'The energy transferred per unit charge between two points: V = E/Q.', 2),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is resistance?', 'How much a component opposes the flow of current: R = V/I.', 3),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is Ohm''s law?', 'The current through a resistor is directly proportional to the potential difference, at constant temperature.', 4),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Calculate the current when 12 V is applied across a 4 Ω resistor.', 'I = 12 ÷ 4 = 3 A.', 5),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Calculate the charge that flows when 2 A flows for 30 s.', 'Q = 2 × 30 = 60 C.', 6),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is a series circuit?', 'A circuit where components are connected in a single loop.', 7),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is a parallel circuit?', 'A circuit where components are connected on separate branches.', 8),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to current in a series circuit?', 'It is the same everywhere.', 9),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to potential difference in a series circuit?', 'It is shared between the components.', 10),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to current in a parallel circuit?', 'It is shared between the branches; the total current equals the sum of the branch currents.', 11),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to potential difference in a parallel circuit?', 'It is the same across each branch.', 12),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is static electricity?', 'A build-up of electric charge on the surface of an insulator.', 13),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'How does an object become charged by friction?', 'Electrons are transferred from one material to another when they are rubbed together.', 14),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What charge does an object get if it gains electrons?', 'Negative.', 15),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What charge does an object get if it loses electrons?', 'Positive.', 16),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Why can only electrons move when objects are charged?', 'Protons are fixed in the nucleus; electrons are on the outside and can be transferred.', 17),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens when two like charges are brought together?', 'They repel.', 18),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is an electric field?', 'The space around a charged object where another charge feels a force.', 19),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Which way do electric field lines point?', 'From positive to negative.', 20),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What two things does a circuit need for a current to flow?', 'A source of potential difference and a closed circuit.', 21),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'How is an ammeter connected?', 'In series with the component.', 22),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'How is a voltmeter connected?', 'In parallel with the component.', 23),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What is the total resistance of two resistors in series?', 'Add them: R = R₁ + R₂.', 24),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to the total resistance if you add a resistor in parallel?', 'It falls, because there is one more path for the current.', 25),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Why does the I–V graph of a filament lamp curve?', 'The filament gets hotter as the current rises, so its resistance rises.', 26),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What does a diode do?', 'It lets current flow in one direction only.', 27),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to the resistance of a thermistor when it gets hotter?', 'It falls.', 28),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'What happens to the resistance of an LDR in bright light?', 'It falls.', 29),
  ('Physics', 'OCR A', 'gcse', 'P3', 'Electricity', 'Give two equations for electrical power.', 'P = V × I and P = I² × R.', 30),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is a magnetic field?', 'A region where a magnetic material or magnet experiences a force.', 1),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is the direction of a magnetic field line?', 'From the north pole to the south pole.', 2),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What happens when like magnetic poles are brought together?', 'They repel.', 3),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What happens when unlike magnetic poles are brought together?', 'They attract.', 4),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is a permanent magnet?', 'A magnet that produces its own magnetic field all the time.', 5),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is an induced magnet?', 'A material that becomes magnetic when placed in a magnetic field, and loses it when removed.', 6),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'Name three magnetic materials.', 'Iron, nickel and cobalt (and steel).', 7),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How can you plot a magnetic field?', 'Using a plotting compass placed around the magnet and marking the direction of the needle.', 8),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is electromagnetic induction?', 'Generating a potential difference in a conductor when it moves relative to a magnetic field.', 9),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How can the induced potential difference be increased?', 'Moving the magnet or wire faster, using a stronger magnet, or using more turns on the coil.', 10),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'When is a current induced?', 'When the conductor is part of a complete circuit.', 11),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is the generator effect?', 'Producing electricity by electromagnetic induction.', 12),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How can you test for a permanent magnet?', 'Look for repulsion. Only two magnets can repel.', 13),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'Where is the field of a bar magnet strongest?', 'At the poles, where the field lines are closest together.', 14),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How does a dipping compass show that the Earth is magnetic?', 'It points straight down near the poles and is level near the equator, like the field of a bar magnet.', 15),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What shape is the magnetic field around a straight wire?', 'Circles around the wire.', 16),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What two things make the field around a wire stronger?', 'A larger current, or being closer to the wire.', 17),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is a solenoid?', 'A long coil of wire. Its field is strong and even inside the coil.', 18),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How can you make an electromagnet stronger?', 'Use a larger current, more turns or an iron core.', 19),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is the motor effect?', 'A wire with a current in a magnetic field feels a force.', 20),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is the equation for the force on a wire in a magnetic field?', 'F = B × I × l.', 21),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What do the fingers show in Fleming''s left-hand rule?', 'First finger: field. Second finger: current. Thumb: movement (force).', 22),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What does the split-ring commutator do in a d.c. motor?', 'It reverses the current every half turn, so the coil keeps turning the same way.', 23),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What does an alternator make?', 'Alternating current.', 24),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What does a dynamo make?', 'Direct current.', 25),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What does an induced current always do?', 'It opposes the change that made it.', 26),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'What is the transformer equation for turns?', 'Vp ÷ Vs = Np ÷ Ns.', 27),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'Why does a transformer need alternating current?', 'The magnetic field must keep changing to induce a potential difference in the secondary coil.', 28),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How does a moving-coil microphone work?', 'Sound moves a coil in a magnetic field, and this induces a changing potential difference.', 29),
  ('Physics', 'OCR A', 'gcse', 'P3B', 'Magnetism and Magnetic Fields', 'How does a loudspeaker work?', 'An alternating current in a coil in a magnetic field makes a force that moves the cone in and out.', 30),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is a wave?', 'A disturbance that transfers energy from one place to another without transferring matter.', 1),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is a transverse wave?', 'A wave where the vibrations are at right angles to the direction of energy transfer, e.g. light.', 2),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is a longitudinal wave?', 'A wave where the vibrations are parallel to the direction of energy transfer, e.g. sound.', 3),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is amplitude?', 'The maximum displacement of a point on the wave from its rest position.', 4),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is wavelength?', 'The distance from one point on a wave to the same point on the next wave.', 5),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is frequency?', 'The number of waves passing a point each second, measured in hertz (Hz).', 6),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is the period of a wave?', 'The time for one complete wave to pass a point: T = 1/f.', 7),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is the wave equation?', 'Wave speed = frequency × wavelength (v = fλ).', 8),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is the electromagnetic spectrum?', 'A continuous range of transverse waves that travel at the speed of light in a vacuum.', 9),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'List the EM spectrum in order of increasing frequency.', 'Radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.', 10),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is the speed of EM waves in a vacuum?', '3 × 10⁸ m/s.', 11),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What are the uses of radio waves?', 'Broadcasting TV and radio, and communications.', 12),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What are the uses of microwaves?', 'Cooking, satellite communications and mobile phones.', 13),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What are the uses of infrared?', 'Heating, thermal imaging, remote controls and optical fibres.', 14),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What are the uses of visible light?', 'Seeing, photography and fibre optic communication.', 15),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'How do we know that water does not travel with a ripple?', 'A floating object moves up and down, but it does not move along with the wave.', 16),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed?', '5 × 2 = 10 m/s.', 17),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What happens to sound when it goes from air into water?', 'It speeds up. The frequency stays the same, so the wavelength gets longer.', 18),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What range of frequencies can people hear?', 'About 20 Hz to 20 000 Hz.', 19),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is ultrasound?', 'Sound with a frequency above 20 000 Hz.', 20),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'How does an ultrasound scan make an image?', 'Part of each pulse is reflected at each boundary. The time for the echo gives the depth.', 21),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What is the law of reflection?', 'The angle of incidence equals the angle of reflection.', 22),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'Why does light refract when it enters glass?', 'It slows down, so it changes direction towards the normal.', 23),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What does a convex lens do to parallel rays?', 'It brings them together at the principal focus.', 24),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What kind of image does a concave lens make?', 'A virtual image that is upright and smaller.', 25),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'Why does a red object look red in white light?', 'It reflects red light and absorbs the other colours.', 26),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'What colour does a red object look in green light?', 'Black, because there is no red light for it to reflect.', 27),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'Which electromagnetic waves are ionising?', 'Ultraviolet (high frequency), X-rays and gamma rays.', 28),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'How are radio waves made?', 'By an alternating current in an aerial.', 29),
  ('Physics', 'OCR A', 'gcse', 'P4', 'Waves in Matter', 'How do X-rays show a broken bone?', 'Bone absorbs them, but they pass through skin and muscle.', 30),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is the structure of an atom?', 'A small, dense, positively charged nucleus containing protons and neutrons, surrounded by electrons.', 1),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What are the relative charges of protons, neutrons and electrons?', 'Proton +1, neutron 0, electron −1.', 2),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What are the relative masses of protons, neutrons and electrons?', 'Proton 1, neutron 1, electron about 1/1840.', 3),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is the atomic number?', 'The number of protons in the nucleus.', 4),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is the mass number?', 'The total number of protons and neutrons in the nucleus.', 5),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is an isotope?', 'Atoms of the same element with the same number of protons but different numbers of neutrons.', 6),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is radioactive decay?', 'The random process in which an unstable nucleus emits radiation to become more stable.', 7),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is an alpha particle?', 'Two protons and two neutrons (a helium nucleus).', 8),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is a beta-minus particle?', 'A fast-moving electron emitted from the nucleus when a neutron turns into a proton.', 9),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is a positron?', 'A particle with the same mass as an electron but a positive charge, emitted in beta-plus decay.', 10),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is gamma radiation?', 'High-frequency electromagnetic radiation emitted from the nucleus.', 11),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is the penetrating power of alpha, beta and gamma?', 'Alpha is stopped by paper, beta by a few mm of aluminium, gamma is reduced by thick lead or concrete.', 12),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is the ionising power of alpha, beta and gamma?', 'Alpha is highly ionising, beta moderately, gamma weakly.', 13),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What happens in alpha decay?', 'The mass number decreases by 4 and the atomic number decreases by 2.', 14),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What happens in beta-minus decay?', 'The mass number stays the same and the atomic number increases by 1.', 15),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What happens to an electron that absorbs radiation?', 'It moves to a higher energy level, further from the nucleus.', 16),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'How does an atom become a positive ion?', 'It loses one or more outer electrons.', 17),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What happens in gamma emission?', 'The nucleus loses energy. The mass number and the atomic number do not change.', 18),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What happens when a nucleus emits a neutron?', 'The mass number falls by 1. The atomic number does not change.', 19),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is half-life?', 'The time for half of the unstable nuclei in a sample to decay, or for the activity to halve.', 20),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'A source has an activity of 800 Bq. What is it after 3 half-lives?', '800 → 400 → 200 → 100 Bq.', 21),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is irradiation?', 'An object is exposed to radiation from a source outside it. It does not become radioactive.', 22),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is contamination?', 'Radioactive material gets onto or into an object.', 23),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'Which type of radiation is most dangerous inside the body?', 'Alpha, because it ionises strongly in a small space.', 24),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'Why does a medical tracer have a short half-life?', 'It soon stops being radioactive, so the patient gets a small dose.', 25),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'Why are gamma rays used to sterilise equipment?', 'They kill microbes and pass through the sealed packet.', 26),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is nuclear fission?', 'A large unstable nucleus splits into two smaller nuclei, and gives out neutrons and energy.', 27),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is a chain reaction?', 'Neutrons from one fission cause more nuclei to split, and this goes on.', 28),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'What is nuclear fusion?', 'Two light nuclei join to make a heavier nucleus. Some mass becomes energy.', 29),
  ('Physics', 'OCR A', 'gcse', 'P4B', 'Radioactivity', 'Why does fusion need a very high temperature?', 'Nuclei are positive and repel each other, so they must move very fast to join.', 30)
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
  WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse'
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

-- Check: this should list eight topics with 30 cards each.
SELECT topic_id, topic_name, count(*) AS cards
FROM flashcards
WHERE subject = 'Physics' AND exam_board = 'OCR A' AND level = 'gcse'
GROUP BY 1, 2 ORDER BY 1;
