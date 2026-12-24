/* Diagrams for the A-level Law notes. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const tint = s => s.replace(/#115e59/g, '#3730a3').replace(/#ccfbf1/g, '#e0e7ff').replace(/#f0fdfa/g, '#eef2ff');
const c = (...a) => tint(chain(...a)), g = (...a) => tint(grid(...a));
module.exports = {
  bill: c('law_bill', 'How a Bill becomes an Act', [['First reading', 'Title is', 'read out'], ['Second reading', 'Main debate', 'and vote'], ['Committee', 'Examined line', 'by line'], ['Report and third', 'Amendments,', 'final vote'], ['Other House', 'Same stages', 'again'], ['Royal Assent', 'Bill becomes', 'an Act']]),
  courts: c('law_courts', 'The court hierarchy for precedent', [['Supreme Court', 'Binds all', 'courts below'], ['Court of Appeal', 'Binds itself, with', 'exceptions'], ['High Court', 'Binds lower', 'courts'], ['Lower courts', 'Bind', 'nobody']]),
  tracks: g('law_tracks', 'The four tracks in a civil claim', 4, [['Small claims', 'Up to £10,000'], ['Fast track', 'Up to £25,000'], ['Intermediate', 'Up to £100,000'], ['Multi-track', 'Higher or complex']]),
  offences: g('law_offences', 'Where criminal cases are tried', 3, [['Summary', 'Magistrates’ Court'], ['Either way', 'Magistrates’ or', 'Crown Court'], ['Indictable', 'Crown Court only']]),
  causation: c('law_causation', 'Causation in criminal law', [['Factual', 'But for D’s act?'], ['Legal', 'More than a', 'minimal cause?'], ['Chain unbroken', 'No new', 'intervening act'], ['Liable', 'D caused', 'the result']]),
  homicide: g('law_homicide', 'The family of homicide offences', 4, [['Murder', 'Intention to kill', 'or cause GBH'], ['Voluntary', 'Murder with a', 'partial defence'], ['Unlawful act', 'Dangerous crime', 'causes death'], ['Gross negligence', 'Very serious breach', 'of a duty']]),
  ladder: c('law_nfo', 'The ladder of non-fatal offences', [['Assault', 'Fear of', 'force'], ['Battery', 'Unlawful', 'force'], ['Section 47', 'Actual bodily', 'harm'], ['Section 20', 'Wound or GBH,', 'reckless'], ['Section 18', 'Wound or GBH,', 'intent']]),
  theft: g('law_theft', 'The five elements of theft', 5, [['Appropriation', 's 3'], ['Property', 's 4'], ['Belonging', 's 5'], ['Dishonestly', 's 2'], ['Intention', 's 6']]),
  negligence: c('law_negligence', 'Proving negligence', [['Duty', 'Did D owe a', 'duty of care?'], ['Breach', 'Below the', 'reasonable person?'], ['Damage', 'Caused by D and', 'not too remote?'], ['Defences', 'Any that', 'reduce liability?']]),
  contract: c('law_contract', 'Forming a contract', [['Offer', 'Clear and', 'certain'], ['Acceptance', 'Matches the', 'offer'], ['Consideration', 'Each side gives', 'something'], ['Intention', 'To be legally', 'bound']]),
  rights: g('law_rights', 'Three kinds of Convention right', 3, [['Absolute', 'Never limited', 'e.g. Article 3'], ['Limited', 'Exceptions are listed', 'e.g. Article 5'], ['Qualified', 'Balanced against others', 'e.g. Articles 8, 10, 11']]),
  proportion: c('law_proportion', 'Testing a limit on a qualified right', [['Engaged?', 'Is the right', 'affected?'], ['Lawful?', 'Is there a clear', 'legal basis?'], ['Aim?', 'Is there a', 'legitimate aim?'], ['Necessary?', 'Is it a proportionate', 'response?']]),
};
