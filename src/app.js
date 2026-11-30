'use strict';

const express = require('express');

function createApp({ db }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  // GET /health -- Health check endpoint (existing API contract).
  // Liveness is reported as "ok"; database reachability is reported separately so the
  // service can be verified locally even before a database is provisioned.
  app.get('/health', async (_req, res) => {
    let database = 'not_configured';
    if (db.configured) {
      database = (await db.ping()) ? 'up' : 'down';
    }
    res.status(200).json({ status: 'ok', database });
  });

  // TODO: POST /users, POST /users/login, DELETE /users/{userId}, POST /otp/send,
  // POST /otp/verify are defined in the architecture but out of scope for this scaffold.

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not Found' });
  });

  return app;
}

module.exports = { createApp };
