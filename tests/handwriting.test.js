// Run with: node tests/handwriting.test.js  (no network)
const assert = require('assert');
const Module = require('module');
process.env.GROQ_API_KEY = 'x'; process.env.SUPABASE_URL = 'http://x'; process.env.SUPABASE_SERVICE_ROLE_KEY = 'x';

let tier = 'pro_monthly', reply = 'Je suis allé', finish = 'stop', calls = [], quota = true;
const load = Module._load;
Module._load = function (name, ...rest) {
  if (name === 'groq-sdk') return class { constructor() { this.chat = { completions: { create: async (p) => { calls.push(p); return { choices: [{ message: { content: reply }, finish_reason: finish }] }; } } }; } };
  if (name === '@supabase/supabase-js') return { createClient: () => ({
    auth: { getUser: async (t) => (t === 'good' ? { data: { user: { id: 'u' } } } : { error: {} }) },
    from: () => ({ select: () => ({ eq: () => ({ single: async () => ({ data: { subscription_tier: tier } }) }) }) }),
    rpc: async () => ({ data: quota }),
  }) };
  return load.call(this, name, ...rest);
};
const handler = require('../api/read-handwriting.js');
const { cleanReading, languageOf } = require('../api/_handwriting.js');
const photo = 'data:image/jpeg;base64,AAAA';
async function post(body, token = 'good') {
  const res = { status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; }, setHeader() {} };
  calls = [];
  await handler({ method: 'POST', headers: token ? { authorization: `Bearer ${token}` } : {}, body }, res);
  return res;
}
(async () => {
  let r = await post({ photo, subject: 'french' });
  assert.equal(r.code, 200); assert.equal(r.body.text, 'Je suis allé');
  assert.match(calls[0].messages[0].content, /probably in French/);
  assert.equal((await post({ photo }, null)).code, 401);
  assert.equal((await post({ photo }, 'bad')).code, 401);
  for (const bad of ['https://example.com/a.jpg', 'data:image/svg+xml;base64,AAAA', 5, 'data:image/jpeg;base64,' + 'A'.repeat(4_000_001)]) {
    assert.equal((await post({ photo: bad })).code, 400); assert.equal(calls.length, 0);
  }
  assert.equal((await post({ photo: [photo] })).body.error, 'invalid_photo');
  assert.equal((await post({})).body.error, 'missing_photo');
  tier = 'free'; assert.equal((await post({ photo })).code, 403); tier = 'pro_monthly';
  quota = false; assert.equal((await post({ photo })).code, 429); assert.equal(calls.length, 0); quota = true;
  reply = 'NO_HANDWRITING'; assert.equal((await post({ photo })).body.error, 'no_handwriting');
  reply = 'a [?] b [?] c [?] d'; assert.equal((await post({ photo })).body.error, 'photo_unclear');
  reply = 'TURN_90'; r = await post({ photo }); assert.equal(r.code, 200); assert.deepEqual(r.body, { turn: 90 });
  reply = 'text'; finish = 'length'; assert.equal((await post({ photo })).body.error, 'answer_too_long');
  assert.equal(cleanReading('```\nabc\n```'), 'abc');
  assert.equal(languageOf('Spanish'), 'Spanish'); assert.equal(languageOf('history'), null);
  console.log('handwriting tests passed');
})();
