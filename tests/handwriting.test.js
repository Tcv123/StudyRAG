// Run with: node tests/handwriting.test.js  (no network)
const assert = require('assert');
const Module = require('module');
process.env.SUPABASE_URL = 'http://x'; process.env.SUPABASE_SERVICE_ROLE_KEY = 'x';
let tier = 'pro_monthly', quota = true;
const load = Module._load;
Module._load = function (name, ...rest) {
  if (name === '@supabase/supabase-js') return { createClient: () => ({
    auth: { getUser: async (t) => (t === 'good' ? { data: { user: { id: 'u' } } } : { error: {} }) },
    from: () => ({ select: () => ({ eq: () => ({ single: async () => ({ data: { subscription_tier: tier } }) }) }) }),
    rpc: async () => ({ data: quota }),
  }) };
  return load.call(this, name, ...rest);
};
const handler = require('../api/read-handwriting.js');
const { cleanReading, languageOf, merge, photoNote, READERS } = require('../api/_handwriting.js');
const photo = 'data:image/jpeg;base64,AAAA';
let replies, calls, upright = 'A';
const ai = { run: async (model, body) => {
  calls.push({ model, body });
  if (body.max_tokens === 5) return { choices: [{ message: { content: upright } }] };
  const r = replies[READERS.indexOf(model)];
  if (r instanceof Error) throw r;
  return typeof r === 'object' ? r : { choices: [{ message: { content: r }, finish_reason: 'stop' }] };
} };
async function post(body, { token = 'good', says = 'Je suis allé', binding = ai } = {}) {
  replies = Array.isArray(says) ? says : [says, says, says]; calls = [];
  const res = { status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; }, setHeader() {} };
  await handler({ method: 'POST', ai: binding, headers: token ? { authorization: `Bearer ${token}` } : {}, body }, res);
  return res;
}
(async () => {
  let r = await post({ photo, subject: 'french' });
  assert.deepEqual([r.code, r.body], [200, { text: 'Je suis allé', unread: 0, unsure: [] }]);
  assert.equal(calls.length, 3); assert.match(calls[0].body.messages[0].content, /probably in French/);

  assert.equal((await post({ photo }, { token: null })).code, 401);
  assert.equal((await post({ photo }, { token: 'bad' })).code, 401);
  assert.equal((await post({ photo }, { binding: null })).code, 502);
  for (const bad of ['https://example.com/a.jpg', 'data:image/svg+xml;base64,AAAA', 5, [photo], 'data:image/jpeg;base64,' + 'A'.repeat(4_000_001)]) {
    assert.equal((await post({ photo: bad })).code, 400); assert.equal(calls.length, 0);
  }
  assert.equal((await post({})).body.error, 'missing_photo');
  tier = 'free'; assert.equal((await post({ photo })).code, 403); tier = 'pro_monthly';
  quota = false; assert.equal((await post({ photo })).code, 429); assert.equal(calls.length, 0); quota = true;

  assert.equal((await post({ photo }, { says: 'NO_HANDWRITING' })).body.error, 'no_handwriting');
  assert.equal((await post({ photo }, { says: 'a [?] b [?] c [?] d' })).body.error, 'photo_unclear');
  upright = 'B'; assert.deepEqual((await post({ photo, sheet: photo })).body, { turn: 90 }); assert.equal(calls.length, 1);
  assert.equal((await post({ photo })).body.text, 'Je suis allé'); upright = 'A';
  assert.equal((await post({ photo, sheet: photo })).body.text, 'Je suis allé'); assert.equal(calls.length, 4);
  assert.equal((await post({ photo, sheet: 'https://x' })).code, 400);
  // One reader failing is fine, two is not, and the photo never reaches the log or the reply.
  assert.equal((await post({ photo }, { says: [new Error('x'), 'abc', 'abc'] })).body.text, 'abc');
  const log = console.error; let logged = ''; console.error = (...a) => { logged += a.join(' '); };
  assert.equal((await post({ photo }, { says: [new Error('429'), new Error('429'), 'abc'] })).code, 429);
  console.error = log; assert.ok(!logged.includes('base64'));

  // The majority wins, and every word they disagree on is reported.
  assert.deepEqual(merge(['Je suis allé, là.\nIl fait beau', 'Je suis alle, là.\nIl fait beau', 'Je suis allé là.\nIl fait']),
    { text: 'Je suis allé, là.\nIl fait beau', unsure: ['allé', 'beau'] });
  // A reader that stopped early or looped does not decide the length.
  assert.equal(merge(['a b c d', 'a', 'a b c d']).text, 'a b c d');
  assert.equal(merge(['a b c', 'a b c', 'a b c c c c c c']).text, 'a b c');
  // A line the middle reader skipped comes back when both others have it.
  const lines = ['the war began in', 'nineteen fourteen and it', 'ended four years later in november when both sides stopped'];
  const skipped = merge([lines.join(' '), `${lines[0]} ${lines[2]} with an armistice signed`, `${lines.join(' ')} with an armistice signed`]);
  assert.equal(skipped.text, `${lines.join(' ')} with an armistice signed`);
  assert.equal(skipped.unsure.includes('fourteen'), true);
  // A dollar sign in a word is text, not a replace pattern.
  assert.equal(merge(['(5$&5)', '(5$&5)', '(5)']).text, '(5$&5)');

  assert.deepEqual(merge(['x = -2', 'x = 2', 'x = -2']), { text: 'x = -2', unsure: ['-2'] });
  assert.equal(cleanReading('```\nabc\n```'), 'abc');
  assert.equal(languageOf('Spanish'), 'Spanish'); assert.equal(languageOf('history'), null);
  assert.equal(photoNote(undefined), ''); assert.equal(photoNote('x'), ''); assert.equal(photoNote([5, 'a'.repeat(99)]), '');
  assert.match(photoNote(['allé']), /allé/);
  console.log('handwriting tests passed');
})();
