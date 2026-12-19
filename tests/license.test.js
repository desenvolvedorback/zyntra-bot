const test = require('node:test');
const assert = require('node:assert/strict');
const { validateApiKeyRemote } = require('../src/security/validator');
const { redact } = require('../src/security/security');

test('bloqueia quando ZYNTRA_API_KEY está ausente', async () => {
  const res = await validateApiKeyRemote({ apiKey: '' });
  assert.equal(res.valid, false);
  assert.equal(res.status, 'MISSING');
});

test('redige credenciais em logs de erro', () => {
  const msg = 'Erro com header x-api-key: zyn_abc123456 e Bearer zyn_xyz987';
  const safe = redact(msg);
  assert.equal(safe.includes('zyn_abc123456'), false);
  assert.equal(safe.includes('zyn_xyz987'), false);
});