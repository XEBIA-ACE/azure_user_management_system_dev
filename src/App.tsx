import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './layout/AppLayout';
import { AuthenticatedLayout } from './layout/AuthenticatedLayout';
import { ROUTES } from './routes';
import { AccountDeletionScreen } from './screens/AccountDeletionScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { LandingScreen } from './screens/LandingScreen';
import { LoginScreen } from './screens/LoginScreen';
import { OtpVerificationScreen } from './screens/OtpVerificationScreen';
import { RegistrationScreen } from './screens/RegistrationScreen';

/** Route shell. Expects to be rendered inside a Router and a ConfigProvider. */
export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.landing} element={<LandingScreen />} />
        <Route path={ROUTES.registration} element={<RegistrationScreen />} />
        <Route path={ROUTES.otpVerification} element={<OtpVerificationScreen />} />
        <Route path={ROUTES.login} element={<LoginScreen />} />
      </Route>
      <Route element={<AuthenticatedLayout />}>
        <Route path={ROUTES.dashboard} element={<DashboardScreen />} />
        <Route path={ROUTES.accountDeletion} element={<AccountDeletionScreen />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.landing} replace />} />
    </Routes>
  );
}
