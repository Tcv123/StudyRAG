/*
 * Questions written for content that OCR or Eduqas has and the AQA and Edexcel
 * banks do not cover well. Same row shapes as new-questions.js:
 *   m (choice)    [question, correct answer, three wrong answers, explanation]
 *   w (written)   [marks, question, model answer]
 *   p (practice)  [marks, command word, question, mark scheme]
 * with g, a or r after m and w for green, amber or red.
 */
module.exports = {
  // Limits of the particle model, sizes of atoms, and working out particles.
  particles: {
    mr: [
      ['The simple particle model shows particles as solid balls. Which is a limitation of this model?', 'It does not show the forces between the particles', 'It shows that gases can be squashed', 'It shows that particles move', 'It shows that solids have a regular pattern', 'The model leaves out the forces between particles, so it cannot explain why different substances melt at different temperatures.'],
      ['A particle diagram draws gas particles about 3 diameters apart. Why is this not realistic?', 'Real gas particles are much further apart compared with their size', 'Real gas particles touch each other', 'Real gas particles do not move', 'Real gas particles get bigger when they are heated', 'In a real gas the gaps are around ten times the size of the particles or more, so a diagram cannot show the space properly.'],
    ],
    wa: [
      [3, 'Use the particle model to explain why a gas can be squashed but a liquid cannot.', '• In a gas the particles are far apart, with empty space between them (1)\n• So they can be pushed closer together (1)\n• In a liquid the particles are already touching, so there is almost no space to close up (1)'],
      [3, 'An aluminium atom has atomic number 13 and mass number 27. It loses three electrons to form an ion. Give the number of protons, neutrons and electrons in the ion, and its charge.', '• 13 protons and 14 neutrons, because 27 − 13 = 14 (1)\n• 10 electrons, because 13 − 3 = 10 (1)\n• Charge 3+, because it has three more protons than electrons (1)'],
    ],
    wr: [
      [6, 'Describe how the particle model explains melting and boiling. Then explain two limitations of the simple model that shows particles as solid balls.', '• Heating a solid makes its particles vibrate more (1)\n• At the melting point they have enough energy to leave their fixed positions and slide past each other (1)\n• At the boiling point they have enough energy to overcome the remaining forces and move far apart as a gas (1)\n• The simple model does not show any forces between particles, so it cannot explain why melting points differ (1)\n• It shows every particle as the same solid ball, although real ones are atoms, molecules or ions of different shapes (1)\n• It does not show the true distances between particles, or how fast they move (1)'],
    ],
    p: [
      [1, 'State', 'An atom has a radius of about 1 × 10⁻¹⁰ m.\n\nState the diameter of the atom in metres.', '• 2 × 10⁻¹⁰ (m) (1)'],
      [2, 'Calculate', 'A gold atom has a diameter of 2.9 × 10⁻¹⁰ m. Gold leaf is 1.0 × 10⁻⁷ m thick.\n\nCalculate how many gold atoms thick the leaf is. Give your answer to 2 significant figures.', '• 1.0 × 10⁻⁷ ÷ 2.9 × 10⁻¹⁰ (1)\n• 340 (1)\nAward 2 marks for a correct answer with no working.\nAllow 1 mark for 345 (not rounded to 2 significant figures).'],
      [2, 'Explain', 'Ice melts to form water.\n\nExplain why this is a physical change and not a chemical change.', '• no new substance is made / the particles are still water molecules (1)\n• it is easily reversed by cooling / only the arrangement of the particles changes (1)'],
      [3, 'Complete', 'A sulfur atom can be written as ³²₁₆S.\n\nGive the number of protons, neutrons and electrons in one atom of sulfur.', '• protons = 16 (1)\n• neutrons = 32 − 16 = 16 (1)\n• electrons = 16 (1)'],
      [4, 'Describe', 'Dalton said that atoms were tiny solid spheres. The model used today is very different.\n\nDescribe how the discoveries of the electron and of the nucleus changed the model of the atom.', '• Thomson discovered the electron (1)\n• so the atom was then modelled as a ball of positive charge with electrons in it / the plum pudding model (1)\n• some alpha particles fired at gold foil bounced back / were deflected through large angles (1)\n• so the mass and positive charge must be concentrated in a small nucleus, with electrons around it (1)'],
      [3, 'Explain', 'A sealed syringe contains air. A student can push the plunger in a long way. When the same syringe is full of water, the plunger hardly moves.\n\nExplain this difference using the particle model.', '• air particles are far apart (1)\n• so they can be pushed closer together (1)\n• water particles are already close together / touching, so cannot be pushed closer (1)'],
    ],
  },

  ecosystems: {
    ma: [
      ['A rabbit eats grass and a fox eats the rabbit. What is the fox?', 'A secondary consumer', 'A producer', 'A primary consumer', 'A decomposer', 'Grass is the producer, the rabbit is the primary consumer and the fox is the secondary consumer.'],
      ['Which process returns carbon from dead leaves to the air?', 'Respiration by decomposers', 'Photosynthesis by plants', 'Transpiration from leaves', 'Nitrogen fixation by bacteria', 'Decomposers break the leaves down and respire, which releases carbon dioxide.'],
    ],
    mr: [
      ['Leaves falling into a cold, waterlogged pond hardly decay. What is the best explanation?', 'Low temperature and little oxygen slow down the respiration of decomposers', 'There are no producers in the pond', 'Water stops carbon dioxide being made in any reaction', 'The leaves contain no carbon', 'Decomposers need warmth and oxygen to respire quickly. Cold, waterlogged conditions provide neither.'],
      ['The number of ladybirds in a garden rises soon after the number of aphids rises. Why is there a delay?', 'The extra food lets ladybirds breed, and that takes time', 'Ladybirds eat plants before they eat aphids', 'Aphids compete with ladybirds for food', 'Ladybirds are producers', 'More prey means more food for the predators, but new ladybirds must be born and grow before the numbers rise.'],
    ],
    wa: [
      [4, 'Explain why microorganisms are important in the carbon cycle and the nitrogen cycle.', '• Decomposers break down dead organisms and waste (1)\n• They respire, which releases carbon dioxide that plants can use for photosynthesis (1)\n• Decay also puts ammonium compounds into the soil (1)\n• Nitrifying bacteria turn these into nitrates, which plants absorb to make proteins (1)'],
      [3, 'A disease kills most of the bees in an area. Explain how this could affect other organisms in the community.', '• Fewer flowers are pollinated, so fewer plants make seeds and fruit (1)\n• Animals that eat those plants, seeds or fruit have less food, so their numbers fall (1)\n• Predators of bees also have less food / plants that do not need bees may increase because there is less competition (1)'],
      [3, 'Explain why water is important to living organisms, and how the water cycle provides fresh water on land.', '• Organisms need water for chemical reactions, transport or support (1)\n• Water evaporates from the sea and leaves its salt behind (1)\n• The vapour condenses into clouds and falls on land as rain or snow (1)'],
    ],
    wr: [
      [6, 'A new predator arrives on an island. Explain how this could affect the populations of its prey, the plants, and a second predator that eats the same prey.', '• The new predator eats the prey, so the prey population falls (1)\n• Fewer prey means less feeding on plants, so plant numbers rise (1)\n• The two predators compete for the same prey (1)\n• So the second predator has less food and its population may fall (1)\n• When prey becomes scarce the new predator has less food too, so its own numbers fall (1)\n• The prey can then recover, so the populations rise and fall in a cycle (1)'],
    ],
    p: [
      [3, 'Describe', 'Farmers grow clover and then plough it into the soil before they plant wheat.\n\nDescribe how this helps the wheat to grow.', '• clover roots contain nitrogen-fixing bacteria (1)\n• which turn nitrogen gas into nitrogen compounds / nitrates in the soil (1)\n• wheat uses nitrates to make proteins for growth (1)'],
      [2, 'State', 'A pond contains water lilies, snails, frogs and herons.\n\nState the difference between the population of frogs and the community in this pond.', '• the population is all the frogs / all the organisms of one species in the pond (1)\n• the community is all the populations / all the species living in the pond (1)'],
    ],
  },

  // Charge and static electricity (OCR Gateway P3.1; not in AQA or Edexcel Combined).
  static: {
    mg: [
      ['Which two types of charge are there?', 'Positive and negative', 'North and south', 'Hot and cold', 'Alternating and direct', 'Charge is a property of all matter, and it can be positive or negative.'],
      ['Two objects both have a negative charge. What happens when they are brought close together?', 'They repel', 'They attract', 'Nothing happens', 'They both become neutral', 'Like charges repel. Unlike charges attract.'],
      ['Which particles move when a plastic rod is charged by rubbing?', 'Electrons', 'Protons', 'Neutrons', 'Nuclei', 'Only electrons are free to be rubbed off. Protons stay fixed in the nucleus.'],
      ['Which type of material can be charged easily by rubbing?', 'An insulator', 'A conductor', 'A liquid metal', 'A magnet', 'Charge cannot flow through an insulator, so it stays where it was put.'],
      ['Which is caused by static electricity?', 'A small shock from a metal door handle after walking on a carpet', 'A fridge magnet sticking to a door', 'A stone falling to the ground', 'A battery running flat', 'Rubbing your shoes on the carpet charges you up, and the charge flows away when you touch metal.'],
      ['A neutral object contains 50 protons. How many electrons does it contain?', '50', '0', '25', '100', 'A neutral object has equal numbers of protons and electrons, so the charges cancel.'],
    ],
    ma: [
      ['A cloth rubs a rod and the rod becomes negative. What charge does the cloth get?', 'Positive, because it has lost electrons', 'Negative, because it has gained electrons', 'Positive, because it has gained protons', 'It stays neutral', 'Electrons move from the cloth to the rod, so the cloth is left with more protons than electrons.'],
      ['Why does a charged balloon stick to a neutral wall?', 'It pushes electrons in the wall away, so the nearby surface is positive and attracts it', 'The wall is magnetic', 'The balloon loses its weight', 'Protons jump from the wall to the balloon', 'The negative balloon repels electrons in the wall. The surface left behind is positive, so the two attract.'],
      ['Why does a metal rod held in the hand not stay charged when it is rubbed?', 'The charge flows through the rod and your body to the ground', 'Metals contain no electrons', 'Metals can only be charged by heating', 'The rod has too much mass', 'Metal conducts, so any extra charge flows away.'],
      ['What causes a spark between a charged object and an earthed one?', 'A large potential difference makes charge jump across the air', 'The air turns into a magnet', 'Protons leave the charged object', 'Gravity pulls the charge down', 'As charge builds up the potential difference rises, until electrons can cross the gap.'],
      ['A charged rod can move small pieces of paper without touching them. What does this show?', 'The electrostatic force is a non-contact force', 'Paper is magnetic', 'The rod has no charge', 'The force only acts on contact', 'Charged objects push or pull on others at a distance.'],
    ],
    mr: [
      ['An electron has a charge of −1.6 × 10⁻¹⁹ C. A rod gains 5.0 × 10¹⁰ electrons. What is its charge?', '−8.0 × 10⁻⁹ C', '−3.2 × 10⁻³⁰ C', '+8.0 × 10⁻⁹ C', '−8.0 × 10⁻²⁹ C', '5.0 × 10¹⁰ × −1.6 × 10⁻¹⁹ = −8.0 × 10⁻⁹ C. It is negative because electrons were gained.'],
      ['Why is a fuel tanker joined to the ground by a wire before it unloads?', 'So charge flows away safely and cannot build up and cause a spark', 'So the fuel flows faster', 'So the tanker cannot roll away', 'So the fuel becomes negatively charged', 'Fuel moving in a pipe can build up charge. A spark could light the vapour, so the charge is taken to earth.'],
    ],
    wg: [
      [2, 'Describe how to show that two charged plastic rods have the same type of charge.', '• Hang one rod so that it can turn, and bring the other close to it (1)\n• If they repel, they have the same charge (1)'],
    ],
    wa: [
      [4, 'A student rubs a polythene rod with a dry cloth and the rod becomes negatively charged. Explain how both objects become charged.', '• Rubbing moves electrons (1)\n• from the cloth to the rod (1)\n• The rod has extra electrons, so it is negative (1)\n• The cloth has lost electrons, so it is positive by the same amount (1)'],
    ],
    wr: [
      [4, 'A person walks across a nylon carpet and gets a shock when they touch a metal tap. Explain why.', '• Friction between shoes and carpet transfers electrons, so the person becomes charged (1)\n• The charge cannot flow away through the insulating shoes and carpet (1)\n• This creates a large potential difference between the person and the tap (1)\n• Electrons jump across the gap, or flow when the tap is touched, which is felt as a shock (1)'],
    ],
    p: [
      [1, 'State', 'A plastic comb is pulled through dry hair. The comb becomes negatively charged.\n\nState the charge on the hair.', '• positive (1)'],
      [2, 'Explain', 'After being combed with a plastic comb, strands of dry hair stand up and move away from each other.\n\nExplain why.', '• all the strands have the same type of charge (1)\n• like charges repel (1)'],
      [3, 'Explain', 'A student rubs an acetate rod with a cloth. The rod becomes positively charged.\n\nExplain, in terms of particles, how the rod becomes positively charged.', '• electrons move (1)\n• from the rod to the cloth (1)\n• so the rod has more protons than electrons (1)\nDo not accept: protons or positive charges move'],
      [4, 'Explain', 'Aircraft are refuelled through long hoses. Before fuel flows, a wire is connected from the aircraft to the ground.\n\nExplain why the wire is needed.', '• fuel rubbing against the hose transfers electrons / builds up charge (1)\n• a large charge could cause a spark (1)\n• which could set fire to the fuel vapour (1)\n• the wire lets the charge flow to the ground (1)'],
    ],
  },

  // OCR B only: every object gives out radiation, and its temperature balance.
  radiation: {
    mg: [
      ['Which objects give out electromagnetic radiation?', 'All objects', 'Only objects that are on fire', 'Only stars', 'Only objects hotter than 100 °C', 'Every object emits radiation. The hotter it is, the more it emits.'],
    ],
    ma: [
      ['An object absorbs radiation faster than it emits it. What happens to its temperature?', 'It rises', 'It falls', 'It stays the same', 'It drops to 0 °C', 'More energy arrives each second than leaves, so the temperature goes up.'],
      ['An iron bar is heated until it glows red, then white. What does the change in colour show?', 'As it gets hotter, the main wavelength it emits gets shorter', 'As it gets hotter, it stops emitting infrared', 'As it gets hotter, it absorbs more light than it emits', 'As it gets hotter, the waves travel faster', 'A hotter object emits more radiation of every wavelength, and the strongest wavelength is shorter.'],
    ],
    mr: [
      ['The Earth’s mean temperature stays steady for many years. What must be true?', 'The Earth emits energy at the same rate as it absorbs it', 'The Earth absorbs no radiation from the Sun', 'The Earth emits no radiation at night', 'The atmosphere stops all radiation leaving', 'A steady temperature means the energy absorbed each second equals the energy emitted each second.'],
    ],
    wa: [
      [3, 'Explain why a cup of tea cools until it reaches room temperature and then stays at that temperature.', '• The hot tea emits radiation faster than it absorbs it from the room (1)\n• So its temperature falls, and it then emits less each second (1)\n• At room temperature it emits and absorbs at the same rate, so the temperature stays constant (1)'],
    ],
    p: [
      [2, 'Explain', 'A metal plate is left in bright sunshine. At first it gets hotter, and then its temperature stays the same.\n\nExplain why its temperature stops rising.', '• as it gets hotter it emits more radiation each second (1)\n• until it emits energy at the same rate as it absorbs it (1)'],
      [3, 'Explain', 'Greenhouse gases in the atmosphere absorb some of the infrared radiation emitted by the Earth.\n\nExplain how more greenhouse gas affects the mean temperature of the Earth.', '• more of the infrared emitted by the surface is absorbed by the atmosphere (1)\n• some is emitted back towards the surface, so less energy leaves than arrives (1)\n• the temperature rises until the energy leaving matches the energy arriving again (1)'],
    ],
  },
};
