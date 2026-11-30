import { Link, Outlet } from 'react-router-dom';
import { useConfig } from '../config/ConfigContext';
import { ROUTES } from '../routes';

/** Shell for public screens (Landing, Registration, OTP Verification, Login). */
export function AppLayout() {
  const { appName } = useConfig();
  return (
    <>
      <header className="app-header">
        <Link to={ROUTES.landing} className="app-header__title">
          {appName}
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
