# azure_user_management_system_dev
The User Management System (UMS) is a lightweight end-to-end web application that demonstrates secure user onboarding and authentication with minimal features. Users can register, verify their account using an OTP, log in securely, and delete their own account. 

## User Management API (SCAFFOLD-SVC-001)

Node.js (Express) + PostgreSQL service scaffold.

```bash
npm install
cp .env.example .env   # fill in values locally; .env is git-ignored
npm start              # listens on $PORT (default 3000)
curl http://localhost:3000/health
```

| Script | Purpose |
| --- | --- |
| `npm test` | Run tests (`node --test`) |
| `npm run lint` | ESLint |
| `npm run format` / `format:check` | Prettier |

### Configuration (environment variables)

| Variable | Description |
| --- | --- |
| `PORT` | HTTP port (default `3000`) |
| `NODE_ENV` | Environment name (default `development`) |
| `DATABASE_URL` | PostgreSQL connection string (alternative to `PG*` vars) |
| `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD` | Discrete PostgreSQL settings |
| `PGSSL`, `PGSSL_REJECT_UNAUTHORIZED` | Enable TLS / certificate verification |
| `PGPOOL_MAX` | Pool size (default `10`) |

No database host or credentials are defaulted. `GET /health` returns `200 {"status":"ok","database":"up|down|not_configured"}`.
