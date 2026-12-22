/* What to change in each separate-science page to make the Trilogy page. */
const CHEM = 'notes-chemistry-aqa-gcse/';

module.exports = [
  {
    from: CHEM + '4.7_organic_chemistry.html',
    out: '5.7_organic_chemistry.html',
    section: 5,
    paper: 'Chemistry Paper 2',
    drop: [
      ['h2', '4.7.2 Reactions of Alkenes and Alcohols (Chemistry only)'],
      ['h2', '4.7.3 Synthetic and Naturally Occurring Polymers (Chemistry only)'],
    ],
    dropItems: [
      'recall the general formula C<sub>n</sub>H<sub>2n</sub>, name and draw ethene',
      'describe the combustion and addition reactions of alkenes',
      'name and draw methanol, ethanol',
      'name and draw the first four carboxylic acids',
      'explain why carboxylic acids are weak acids',
      'draw addition polymer repeating units',
      'explain condensation polymerisation',
      'name the monomers of DNA',
    ],
    swap: [
      ['This topic covers crude oil and the fuels made from it, cracking, the homologous series of alkenes, alcohols and carboxylic acids, and both synthetic and natural polymers. Sections marked <strong>(Chemistry only)</strong> are not in Combined Science; content marked <strong>(HT only)</strong> is Higher Tier.',
        'This topic covers crude oil, the alkanes, the fuels made by fractional distillation, how the size of a molecule affects its properties, and cracking. Everything on this page is needed for both <strong>Foundation and Higher Tier</strong>.'],
      ['The same prefixes are used for alkenes, alcohols and carboxylic acids, with <strong>pent-</strong> for 5 carbons.',
        'You do not need the names of any other alkanes.'],
      ['this is covered in 4.9 Chemistry of the Atmosphere', 'this is covered in 5.9 Chemistry of the Atmosphere'],
      [' (e.g. ethanol by hydration of ethene)', ''],
    ],
  },
];
