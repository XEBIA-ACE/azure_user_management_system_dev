/** Route paths for the screens defined in the approved UX artifacts. */
export const ROUTES = {
  landing: '/',
  registration: '/register',
  otpVerification: '/verify-otp',
  login: '/login',
  dashboard: '/dashboard',
  accountDeletion: '/account/delete',
} as const;

/** Primary navigation as defined in the approved UX artifacts. */
export const PRIMARY_NAV = [
  { label: 'Dashboard', to: ROUTES.dashboard },
  { label: 'Account Deletion', to: ROUTES.accountDeletion },
] as const;
