'use strict';

// Environment-based configuration. No secrets or endpoints are hardcoded:
// database settings must come from the environment (or a local, untracked .env file).
require('dotenv').config();

class ConfigError extends Error {}

function parsePort(value, name) {
  const port = Number.parseInt(value, 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConfigError(`${name} must be an integer between 1 and 65535`);
  }
  return port;
}

function loadConfig(env = process.env) {
  return Object.freeze({
    nodeEnv: env.NODE_ENV || 'development',
    port: parsePort(env.PORT || '3000', 'PORT'),
    db: Object.freeze({
      // Either DATABASE_URL or the discrete PG* variables may be supplied.
      connectionString: env.DATABASE_URL || undefined,
      host: env.PGHOST || undefined,
      port: env.PGPORT ? parsePort(env.PGPORT, 'PGPORT') : undefined,
      database: env.PGDATABASE || undefined,
      user: env.PGUSER || undefined,
      password: env.PGPASSWORD || undefined,
      ssl: env.PGSSL === 'true' ? { rejectUnauthorized: env.PGSSL_REJECT_UNAUTHORIZED !== 'false' } : undefined,
      max: env.PGPOOL_MAX ? Number.parseInt(env.PGPOOL_MAX, 10) : 10,
    }),
  });
}

function isDbConfigured(dbConfig) {
  return Boolean(dbConfig.connectionString || dbConfig.host);
}

module.exports = { loadConfig, isDbConfigured, ConfigError };
