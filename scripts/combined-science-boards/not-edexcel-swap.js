// Wording to change when a section of the Edexcel or AQA pages is used for
// another board's notes. Shared by the OCR and Eduqas pages.
module.exports = [
  [' was covered in 5.4. It infects', ' infects'],
  [/<p>The (core )?practical for specific heat capacity \((Core )?Practical[^)]*\) is explained in <strong>6\.1 Energy<\/strong>\.<\/p>\s*/g, ''],
  [' &mdash; Edexcel specifies a beaker of water heated with a <strong>Bunsen burner</strong> (on a tripod and gauze) to hold the temperature steady', ', or a beaker of water heated gently with a Bunsen burner'],
  [' &mdash; Edexcel does <em>not</em> require the full Calvin cycle or detailed biochemistry', ''],
  [/ Edexcel's own guidance uses <strong>algal balls<\/strong>[\s\S]*?accepted alternative\. Alternative: the/, ' You can also use algal balls (algae held in jelly) in hydrogencarbonate indicator and time the colour change, or the'],
  ['Many Topic 6 questions', 'Many questions on this topic'],
  [' Lithium is not in the Edexcel list but, if it appears, it sits', ' Lithium sits'],
  [' (the focus of the Edexcel practical)', ''],
  [' (the Edexcel version)', ''],
  ['The order you need for Edexcel is:', 'The usual order is:'],
  [/<p>Although not a (core )?practical, Edexcel often asks you to describe or interpret this experiment:<\/p>/, '<p>You may be asked to describe or interpret this experiment:</p>'],
  [/AQA's mark schemes use "about four-fifths nitrogen and about one-fifth oxygen"\. If a question asks for percentages, 78% and 21% \(or "about 80%" and "about 20%"\) are both accepted\. /, 'Air is about four-fifths nitrogen and one-fifth oxygen, or 78% and 21%. '],
  ['The AQA definition of sustainable development is examined word-for-word. Learn it exactly:', 'Learn a definition of sustainable development:'],
  [/\b(Core|Required) Practical( \d+)?/g, 'Practical'],
  [/\b(core|required) practical/g, 'practical'],
];
