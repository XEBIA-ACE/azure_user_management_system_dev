'use strict';

const { loadConfig } = require('./config');
const { createDb } = require('./db');
const { createApp } = require('./app');

function start() {
  const config = loadConfig();
  const db = createDb(config.db);
  const app = createApp({ db });

  const server = app.listen(config.port, () => {
    console.log(`User Management API listening on port ${config.port} (${config.nodeEnv})`);
  });

  const shutdown = () => {
    server.close(() => {
      db.close().finally(() => process.exit(0));
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  return server;
}

if (require.main === module) {
  start();
}

module.exports = { start };
