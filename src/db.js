'use strict';

const { Pool } = require('pg');
const { isDbConfigured } = require('./config');

// PostgreSQL connection helper. All settings come from config (environment variables).
function createDb(dbConfig, PoolImpl = Pool) {
  if (!isDbConfigured(dbConfig)) {
    return {
      configured: false,
      async query() {
        throw new Error('Database is not configured (set DATABASE_URL or PGHOST)');
      },
      async ping() {
        return false;
      },
      async close() {},
    };
  }

  const pool = new PoolImpl({
    connectionString: dbConfig.connectionString,
    host: dbConfig.host,
    port: dbConfig.port,
    database: dbConfig.database,
    user: dbConfig.user,
    password: dbConfig.password,
    ssl: dbConfig.ssl,
    max: dbConfig.max,
  });

  return {
    configured: true,
    query: (text, params) => pool.query(text, params),
    async ping() {
      try {
        await pool.query('SELECT 1');
        return true;
      } catch {
        return false;
      }
    },
    close: () => pool.end(),
  };
}

module.exports = { createDb };
