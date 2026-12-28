const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const { once } = require('node:events');

test('contact submissions require a confirmed write and never request a read', async t => {
  process.env.SUPABASE_URL = '';
  const db = require('./src/config/supabase');
  const app = express();
  app.use(express.json());
  const route = require.resolve('./src/routes/contact');
  const form = { name: 'Test User', email: 'test@example.com', message: 'Synthetic message' };
  let saved;
  const configure = client => {
    db.supabase = client;
    delete require.cache[route];
    return require(route);
  };
  let handler = configure(null);
  app.use((req,res,next) => handler(req,res,next));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const send = body => fetch('http://127.0.0.1:' + server.address().port, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)
  });
  assert.equal((await send({})).status, 400);
  assert.equal((await send(form)).status, 503);
  handler = configure({ from: table => {
    assert.equal(table, 'contacts');
    return { insert: async rows => { saved = rows[0]; return {error:null}; } };
  } });
  const response = await send(form);
  assert.equal(response.status, 200);
  assert.equal(saved.email, form.email);
  assert.equal((await response.json()).data, undefined);
  handler = configure({ from: () => ({insert: async () => ({error:{code:'TEST'}})}) });
  assert.equal((await send(form)).status, 502);
});
