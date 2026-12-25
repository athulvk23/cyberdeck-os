const { test, before, after } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const server = require('../server');

let port;
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', () => { port = server.address().port; resolve(); })));
after(() => new Promise(resolve => server.close(resolve)));

// http.request sends the path untouched; fetch would normalise "..".
const get = (path, method = 'GET') => new Promise((resolve, reject) => {
  http.request({ port, path, method, agent: false }, res => {
    let body = '';
    res.on('data', chunk => { body += chunk; });
    res.on('end', () => resolve({ status: res.statusCode, body }));
  }).on('error', reject).end();
});

test('serves the desktop', async () => {
  const res = await get('/');
  assert.strictEqual(res.status, 200);
  assert.match(res.body, /<html/i);
});

test('reports telemetry', async () => {
  const res = await get('/api/sysinfo');
  assert.strictEqual(JSON.parse(res.body).status, 'ONLINE');
});

test('does not serve dotfiles or files outside the project', async () => {
  for (const path of ['/.git/config', '/%2egit/config', '/../nexus-rag-engine/README.md', '/%2e%2e/lifeos-app/package.json', '/..%5c..%5cON%20PROCESS%5clifeos-app%5cpackage.json']) {
    assert.notStrictEqual((await get(path)).status, 200, path);
  }
});

test('rejects malformed paths and other methods', async () => {
  assert.strictEqual((await get('/%zz')).status, 400);
  assert.strictEqual((await get('/', 'POST')).status, 405);
});
