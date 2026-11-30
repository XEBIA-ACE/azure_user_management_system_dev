'use strict';

// AC-1: scaffolded service starts and GET /health responds using env-based config only.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig, ConfigError } = require('../src/config');
const { createDb } = require('../src/db');
const { createApp } = require('../src/app');

function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });
}

test('AC-1: config is loaded from environment variables', () => {
  const config = loadConfig({ PORT: '4321', DATABASE_URL: 'postgres://u:p@db.example:5432/ums', NODE_ENV: 'test' });
  assert.equal(config.port, 4321);
  assert.equal(config.nodeEnv, 'test');
  assert.equal(config.db.connectionString, 'postgres://u:p@db.example:5432/ums');
});

test('AC-1: no database endpoint or secret is defaulted', () => {
  const config = loadConfig({});
  assert.equal(config.db.connectionString, undefined);
  assert.equal(config.db.host, undefined);
  assert.equal(config.db.password, undefined);
});

test('AC-1: invalid PORT is rejected', () => {
  assert.throws(() => loadConfig({ PORT: 'abc' }), ConfigError);
});

test('AC-1: db helper builds a pool from env config', async () => {
  let received;
  class FakePool {
    constructor(opts) {
      received = opts;
    }
    async query() {
      return { rows: [{ '?column?': 1 }] };
    }
    async end() {}
  }
  const config = loadConfig({ PGHOST: 'localhost', PGUSER: 'ums', PGPASSWORD: 'secret', PGDATABASE: 'ums' });
  const db = createDb(config.db, FakePool);
  assert.equal(db.configured, true);
  assert.equal(received.host, 'localhost');
  assert.equal(received.password, 'secret');
  assert.equal(await db.ping(), true);
});

test('AC-1: GET /health responds 200 without a database', async () => {
  const db = createDb(loadConfig({}).db);
  const server = await listen(createApp({ db }));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok', database: 'not_configured' });
  } finally {
    server.close();
  }
});

test('AC-1: GET /health reports database down when unreachable', async () => {
  const db = { configured: true, ping: async () => false, close: async () => {} };
  const server = await listen(createApp({ db }));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok', database: 'down' });
  } finally {
    server.close();
  }
});
