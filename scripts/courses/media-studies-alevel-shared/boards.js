/* A-level Media Studies, one source for three courses (see scripts/shared-course.js for the format).
     a = AQA 7572    o = OCR H409    e = Eduqas A680
   Products are the ones set for the summer 2027 exams.
   Row codes, with " ~ " between the parts:
     T   (AQA) three terms: "Briefly explain these three ideas: ..."
     D   (Eduqas) a term
     K   rest of "Explain ...", knowledge and understanding
     N   context ~ rest of "Analyse ...", close analysis
     V   rest of "Evaluate ...", judging a theory
     G   a full question: extended answer on industries, audiences or short products
     L   a full question: the longest essay on the paper
     X   (OCR) a full question: the essay on long form television drama */
const { levels } = require('../../shared-course.js');
const know = ['detailed, accurate knowledge with exact media terms, supported all the way through by examples from the products.', 'mostly accurate knowledge with some media terms and some examples.', 'a few basic points that are mostly described.'];
const know4 = [know[0], 'good knowledge with media terms and relevant examples.', 'some correct knowledge, but examples or terms are thin.', know[2]];
const ana = ['close analysis of precise details. Connotations are explored with media terms and theory, and linked to audience, ideology or context.', 'clear analysis of some details with media terms, though parts may describe and not analyse.', 'mostly describes what can be seen or heard.'];
const ana5 = [ana[0], 'logical analysis of well-chosen details, with media terms and some theory.', 'reasonable analysis that makes the more obvious points.', 'basic analysis that is mostly description.', 'one or two simple statements.'];
const val = ['the theory is explained accurately and tested against precise examples. Its strengths and limits are weighed up in a convincing judgement.', 'the theory is mostly accurate and is tested against examples. There is a reasoned judgement.', 'the theory is applied more than it is evaluated, and the judgement is simple.', 'basic knowledge of the theory with little evaluation.', 'one or two simple statements.'];
const ess = ['a sustained argument that answers the exact question. Precise evidence from all the products, theory and contexts lead to a fully supported judgement.', 'a clear, logical argument with good evidence, theory and context, and a supported judgement.', 'a sound answer that makes the more obvious points. One product or side may be thinner.', 'some relevant points, but mostly description with little judgement.', 'one or two simple statements about a product.'];
const four = a => [a[0], a[1], a[2], a[3]], three = a => [a[0], a[1], a[3]];
const CTX = '(The example was written for this question.)';
const full = (marks, level) => ({ marks, command: 'Essay', ask: t => t, level });
const make = m => ({
  T: { marks: 6, command: 'Briefly explain', ask: t => `Briefly explain what is meant by each of these terms: ${t}.`, note: 'Up to two marks for each term: one for a correct basic meaning and one for developing it.' },
  D: { marks: 2, command: 'Explain', ask: t => `What is meant by ${t}?`, note: 'One mark for a basic meaning, two for a full and accurate one.' },
  K: { marks: m.K, command: 'Explain', ask: t => `Explain ${t}`, level: 'K' },
  N: { marks: m.N, command: 'Analyse', ask: (c, t) => `${c}\n${CTX}\nAnalyse ${t}`, level: 'N' },
  V: { marks: m.V, command: 'Evaluate', ask: t => `Evaluate ${t}`, level: 'V' },
  G: full(m.G, 'G'), L: full(m.L, 'L'), X: full(30, 'X'),
});
const call = m => ({ K: `${m.K}-mark "explain" question`, N: `${m.N}-mark "analyse" question`, V: `${m.V}-mark "evaluate" question`, G: `${m.G}-mark question`, L: `${m.L}-mark essay` });
const B3 = { 9: ['7 to 9', '4 to 6', '1 to 3'], 10: ['7 to 10', '4 to 6', '1 to 3'], 15: ['11 to 15', '6 to 10', '1 to 5'], 30: ['21 to 30', '11 to 20', '1 to 10'] };
const B4 = { 12: ['10 to 12', '7 to 9', '4 to 6', '1 to 3'], 20: ['16 to 20', '11 to 15', '6 to 10', '1 to 5'] };
const B5 = { 10: ['9 to 10', '7 to 8', '5 to 6', '3 to 4', '1 to 2'], 15: ['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], 25: ['21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'], 30: ['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'] };
const U = {
  SEM: ['Semiotics', 'Barthes: signs, codes, connotation, myth'], NAR: ['Narrative and Structuralism', 'Todorov, Lévi-Strauss, binary oppositions'], GEN: ['Genre Theory', 'Neale: repetition, difference, hybrids'], POS: ['Postmodernism', 'Baudrillard: simulacra, hyperreality'],
  REP: ['Theories of Representation', 'Hall: stereotypes, selection, power'], IDN: ['Identity and Gender Performativity', 'Gauntlett and Butler'], FEM: ['Feminist Theory', 'van Zoonen, bell hooks, the male gaze'], RAC: ['Ethnicity and Postcolonial Theory', 'Gilroy: diaspora, double consciousness'],
  OWN: ['Media Ownership and Cultural Industries', 'Curran and Seaton, Hesmondhalgh'], REG: ['Regulation', 'Livingstone and Lunt, Ofcom, IPSO, BBFC'], TAR: ['Targeting and Reaching Audiences', 'Demographics, psychographics, gratifications'], EFF: ['Media Effects and Cultivation', 'Bandura and Gerbner'],
  REC: ['Reception Theory', 'Hall: preferred, negotiated, oppositional'], FAN: ['Fandom and the End of Audience', 'Jenkins and Shirky'], UNS: ['Contexts and Unseen Analysis', 'Four contexts, method for unseen sources'],
  ADA: ['Advertising: Score and Sephora', 'Gender, race and selling in 1967 and today'], MUA: ['Music Video: Old Town Road and Ghost Town', 'Genre, race, unemployment and protest'], NEW: ['Newspapers: Daily Mail and The Guardian', 'Ownership, politics, funding, readers'], RAA: ['Radio: War of the Worlds and Newsbeat', '1938 panic, public service, young listeners'], FIA: ['Film: Blinded by the Light', 'Funding, festivals, distribution, regulation'],
  TA1: ['Television: Capital and Deutschland 83', 'State of the nation, Cold War, global sales'], TA2: ['Television: The Responder and Lupin', 'Police drama, race, BBC and Netflix'], TA3: ['Television: No Offence and The Killing', 'Women detectives, Channel 4 and DR'], MAA: ['Magazines: GQ and The Gentlewoman', 'Masculinity, femininity, Condé Nast, independents'], ONA: ['Online: Taylor Swift and The Voice', 'Celebrity, fans, Black British news'], GAA: ['Video Games: Horizon and The Sims FreePlay', 'Aloy, freemium, PEGI, simulation'],
  ONN: ['Online News and Social Media', 'MailOnline, Guardian website, feeds'], ADO: ['Advertising: Dove, River Island, Shelter', 'Masculinity, disability, housing crisis'], MAO: ['Magazines: The Big Issue', 'Covers, values, an alternative voice'], MUO: ['Music Videos: Lists A and B', 'Six videos, representation, intertextuality'], FIO: ['Film: Snow White and Shang-Chi', 'Disney in 1937 and in 2021'], RAO: ['Radio: The Radio 1 Breakfast Show', 'Public service, RAJAR, young listeners'], GAO: ['Video Games: Animal Crossing', 'Nintendo, lockdown, community'],
  LFT: ['Long Form TV Drama: Industry and Audience', 'Streaming, public service, box sets'], XMR: ['Mr Robot', 'Season 1, Episode 1 (June 2015)'], XKE: ['Killing Eve', 'Season 1, Episode 1 (2018)'], XAT: ['Atypical', 'Season 1, Episode 1 (August 2017)'], XST: ['Stranger Things', 'Season 1, Episode 1 (July 2016)'], XLU: ['Lupin', 'Season 1, Chapter 1 (January 2021)'], XMH: ['Money Heist', 'Season 1, Episode 1 (May 2017)'], XTR: ['Trapped', 'Season 1, Episode 1 (December 2015)'], XDE: ['Deutschland 83', 'Season 1, Episode 1 (2015)'],
  ADE: ['Advertising: Tide, Super. Human. and Kiss of the Vampire', '1950s housewives, para-athletes, horror'], MUE: ['Music Videos: Groups 1 and 2', 'Beyoncé, Monáe, Keys; Joy, Fender, Grennan'], NWE: ['Newspapers: Daily Mirror and The Times', 'Partygate front pages, 1 February 2022'], FIE: ['Film: Black Panther and I, Daniel Blake', 'Disney against independent British film'], RAE: ['Radio: Woman’s Hour and George’s Podcast', 'BBC, podcasts, specialised audiences'], GAE: ['Video Games: Assassin’s Creed', 'Ubisoft, franchise, players'],
  TE1: ['Television: Peaky Blinders and The Bridge', 'Crime drama, class, Nordic noir'], TE2: ['Television: Black Mirror and The Returned', 'San Junipero and Camille'], TE3: ['Television: Killing Eve and Tehran', 'Spies, gender, global sales'], ME1: ['Magazines: Woman and Adbusters', 'Domestic ideals and culture jamming'], ME2: ['Magazines: Woman’s Realm and Huck', 'Homemakers and radical culture'], ME3: ['Magazines: Vogue and The Big Issue', 'High fashion and a social mission'], ONE: ['Online: YouTubers and Alternative Sites', 'Zoe Sugg, KSI, Attitude, Thiiird'],
};
const list = (paper, n, units) => units.split(' ').map((u, i) => [`${n}.${i + 1}`, [u, U[u][0], paper]]);
const topics = (...l) => Object.fromEntries(l.flat());
const FRAME = 'SEM NAR GEN POS REP IDN FEM RAC OWN REG TAR EFF REC FAN UNS';
const A = { K: 9, N: 9, V: 20, G: 20, L: 25 }, O = { K: 10, N: 10, V: 10, G: 15, L: 15 }, E = { K: 10, N: 15, V: 15, G: 12, L: 30 };
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Media Studies', level: 'alevel', levelName: 'A-level', colours: ['#be185d', '#9d174d', '#831843', '#fce7f3', '#fdf2f8'],
  subs: Object.fromEntries(Object.entries(U).map(([k, v]) => [k, v[1]])),
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '7572', rows: make(A), call: call(A),
      levels: { K: levels(B3[9], know), N: levels(B3[9], ana), V: levels(B4[20], four(val)), G: levels(B4[20], four(ess)), L: levels(B5[25], ess) },
      topics: topics(list('Media One and Media Two: theoretical framework', 1, FRAME), list('Media One Section A', 2, 'ADA MUA'), list('Media One Section B', 3, 'NEW RAA FIA'), list('Media Two: television (choose one pair)', 4, 'TA1 TA2 TA3'), list('Media Two: magazines, online and games', 5, 'MAA ONA GAA')) },
    o: { board: 'OCR', code: 'H409', rows: make(O), call: call(O),
      levels: { K: levels(B3[10], know), N: levels(B3[10], ana), V: levels(B3[10], three(val)), G: levels(B3[15], three(ess)), L: levels(B3[15], three(ess)), X: levels(B3[30], three(ess)) },
      topics: topics(list('Both papers: theoretical framework', 1, FRAME), list('Component 01 Section A: News', 2, 'NEW ONN'), list('Component 01 Section B: Media language and representation', 3, 'ADO MAO MUO'), list('Component 02 Section A: Media industries and audiences', 4, 'FIO RAO GAO'), list('Component 02 Section B: Long form television drama', 5, 'LFT'), list('Component 02 Section B: US drama (choose one)', 6, 'XMR XKE XAT XST'), list('Component 02 Section B: European drama (choose one)', 7, 'XLU XMH XTR XDE')) },
    e: { board: 'Eduqas', code: 'A680', rows: make(E), call: call(E),
      levels: { K: levels(B5[10], [know[0], know4[1], 'satisfactory knowledge with some development.', know4[2], know[2]]), N: levels(B5[15], ana5), V: levels(B5[15], val), G: levels(B4[12], four(ess)), L: levels(B5[30], ess) },
      topics: topics(list('Both components: theoretical framework', 1, FRAME), list('Component 1 Section A: Media language and representation', 2, 'ADE MUE NWE'), list('Component 1 Section B: Media industries and audiences', 3, 'FIE RAE GAE'), list('Component 2 Section A: Television in the global age (choose one pair)', 4, 'TE1 TE2 TE3'), list('Component 2 Section B: Magazines (choose one pair)', 5, 'ME1 ME2 ME3'), list('Component 2 Section C: Media in the online age', 6, 'ONE')) },
  },
});
