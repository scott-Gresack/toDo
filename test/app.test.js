'use strict';

const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const app = require('../app');

test('home, task list, and first-party script load over HTTP', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(base + '/');
  assert.equal(home.status, 200);
  assert.match(await home.text(), /href="\/toDo"/);
  assert.equal(home.headers.has('x-powered-by'), false);
  const page = await fetch(base + '/toDo');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /src="\/assets\/todo\.js"/);
  const script = await fetch(base + '/assets/todo.js');
  assert.equal(script.status, 200);
  assert.match(script.headers.get('content-type'), /javascript/);
  assert.equal((await fetch(base + '/missing')).status, 404);
});
