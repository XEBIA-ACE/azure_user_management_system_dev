# UMS Frontend (SCAFFOLD-frontend-app)

React 18 + TypeScript + Vite scaffold for the User Management System.

## Run locally

```bash
cp .env.example .env.local   # fill in VITE_APP_NAME and VITE_API_BASE_URL
npm install
npm run dev
```

If a required variable is missing or invalid the app renders the Error Screen with a
configuration error. There are no built-in default endpoints or secrets.

## Scripts

| Script                 | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the dev server                     |
| `npm run build`        | Type-check and build for production      |
| `npm run lint`         | ESLint (flat config, TS + React hooks)   |
| `npm run format:check` | Prettier check                           |
| `npm test`             | Vitest (AC-1 tests in `tests/`)          |
| `npm run check`        | typecheck + lint + format check + tests  |

## Layout

- `src/config/env.ts` – environment-based config loader (`VITE_APP_NAME`, `VITE_API_BASE_URL`)
- `src/theme/` – approved design tokens/colors and Roboto typography (bundled via `@fontsource/roboto`)
- `src/components/` – `Button`, `InputField`, `AppLayout` (primary nav: Dashboard, Account, Help)
- `src/screens/` – Landing, User Registration, OTP Verification, Login, Dashboard,
  Account Deletion Confirmation, Error
- `src/routes/` – route paths and route shell

## Known gaps (not specified, intentionally not invented)

- Backend API contracts are empty in the spec: registration, OTP, login and account
  deletion forms only navigate between screens (User Registration Flow:
  Landing → Registration → OTP → Login; User Login Flow: Login → Dashboard). No API calls,
  sessions or route guards.
- Detailed flow steps, field validation rules and OTP format were not provided.
- No dedicated Account or Help screen is defined; the nav items point to minimal placeholders
  (Account links to the Account Deletion Confirmation Screen).
- No component/MFE decomposition artifact was available in the repo; a single SPA was scaffolded.
