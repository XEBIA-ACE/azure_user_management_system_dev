import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { AccountDeletionConfirmationScreen } from '../screens/AccountDeletionConfirmationScreen';
import { AccountScreen } from '../screens/AccountScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { ErrorScreen } from '../screens/ErrorScreen';
import { HelpScreen } from '../screens/HelpScreen';
import { LandingScreen } from '../screens/LandingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OtpVerificationScreen } from '../screens/OtpVerificationScreen';
import { UserRegistrationScreen } from '../screens/UserRegistrationScreen';
import { paths } from './paths';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={paths.landing} element={<LandingScreen />} />
        <Route path={paths.register} element={<UserRegistrationScreen />} />
        <Route path={paths.verifyOtp} element={<OtpVerificationScreen />} />
        <Route path={paths.login} element={<LoginScreen />} />
        <Route path={paths.dashboard} element={<DashboardScreen />} />
        <Route path={paths.account} element={<AccountScreen />} />
        <Route path={paths.accountDelete} element={<AccountDeletionConfirmationScreen />} />
        <Route path={paths.help} element={<HelpScreen />} />
        <Route path={paths.error} element={<ErrorScreen />} />
        <Route path="*" element={<ErrorScreen />} />
      </Route>
    </Routes>
  );
}
