import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readApiResponse, api, ApiError} from '../client/src/api.js';
const json = (value, status = 200) => new Response(JSON.stringify(value), {status, headers: {'Content-Type': 'application/json'}});
test('JSON data and anonymous session null parse correctly', async () => {
  assert.deepEqual(await readApiResponse(json({items: []}), '/listings'), {items: []});
  assert.equal(await readApiResponse(json(null), '/auth/me'), null);
});
test('empty response produces useful error, not JSON SyntaxError', async () => {
  await assert.rejects(readApiResponse(new Response('', {status: 200}), '/categories'), e => e instanceof ApiError && /boshe/.test(e.message));
});
test('HTML fallback and malformed JSON are reported clearly', async () => {
  await assert.rejects(readApiResponse(new Response('<html>Vite</html>'), '/listings'), /nuk është JSON/);
  await assert.rejects(readApiResponse(new Response('{"items":'), '/listings'), /nuk është JSON/);
});
test('unavailable proxy/backend produces actionable message', async () => {
  await assert.rejects(readApiResponse(new Response('', {status: 502}), '/auth/me'), e => e.status === 502 && /3001/.test(e.message));
});
test('JSON API errors preserve the server message and status', async () => {
  await assert.rejects(readApiResponse(json({error: 'Hyni në llogari.'}, 401), '/favorites'), e => e.status === 401 && e.message === 'Hyni në llogari.');
});
test('fetch failure is reported as a connection error', async t => {
  t.mock.method(globalThis, 'fetch', async () => {throw new TypeError('Failed to fetch')});
  await assert.rejects(api('/categories'), e => e.status === 0 && /lidhja/.test(e.message));
});
test('invalid CSRF response stops mutation before submission', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () => json({}));
  await assert.rejects(api('/auth/login', {method:'POST', body:{}}), /CSRF/);
  assert.equal(mock.mock.callCount(), 1);
});
