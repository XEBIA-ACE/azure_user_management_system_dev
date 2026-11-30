# azure_user_management_system_dev
The User Management System (UMS) is a lightweight end-to-end web application that demonstrates secure user onboarding and authentication with minimal features. Users can register, verify their account using an OTP, log in securely, and delete their own account. 

## Frontend

React + TypeScript app built with Vite.

### Getting started

```bash
npm install
cp .env.example .env.local   # then set VITE_API_BASE_URL
npm run dev
```

### Configuration

All configuration comes from environment variables. Nothing is hardcoded. Variables are read and validated in `src/config/env.ts`. If a required value is missing or invalid, the app shows a configuration error instead of starting.

| Variable            | Required | Description                                      |
| ------------------- | -------- | ------------------------------------------------ |
| `VITE_API_BASE_URL` | yes      | Absolute http(s) base URL of the UMS backend     |
| `VITE_APP_NAME`     | no       | Display name (default: `User Management System`) |

`VITE_*` values are embedded in the browser bundle. Never put secrets in them.

### Scripts

| Command                | Purpose                     |
| ---------------------- | --------------------------- |
| `npm run dev`          | Start the dev server        |
| `npm run build`        | Type-check and build        |
| `npm test`             | Run unit tests (Vitest)     |
| `npm run lint`         | ESLint                      |
| `npm run format:check` | Prettier check              |
| `npm run typecheck`    | TypeScript check            |

### Structure

```
src/
  config/         environment-based configuration loading
  design-system/  design tokens (colors, typography)
  components/     reusable UI components: Button, TextInput
  layout/         public shell and signed-in shell (primary navigation)
  screens/        Landing, Registration, OTP Verification, Login, Dashboard, Account Deletion
  routes.ts       route paths and primary navigation
```

| Screen               | Route             | Flow                                    |
| -------------------- | ----------------- | --------------------------------------- |
| Landing              | `/`               | Entry point                             |
| Registration         | `/register`       | User Registration with OTP Verification |
| OTP Verification     | `/verify-otp`     | User Registration with OTP Verification |
| Login                | `/login`          | Secure Login Process                    |
| Dashboard            | `/dashboard`      | Primary nav                             |
| Account Deletion     | `/account/delete` | User Account Deletion, primary nav      |

### Known gaps (SCAFFOLD-frontend-app)

The approved spec has no API, event, or data contracts (`api_event_data_contracts: []`), so the screens are UI shells only. These items are not implemented, and no workarounds were added:

- Registration, OTP verification and resend, login, and account-deletion submissions aren't connected to any backend.
- There's no session handling or route protection. Dashboard and Account Deletion can be reached without signing in.
- Field validation rules aren't specified: password policy, OTP length and expiry.
- No component/MFE decomposition document was found in the repository. The structure above follows the screens, navigation, and flows listed in the spec.
