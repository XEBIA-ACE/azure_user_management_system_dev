import { Link, NavLink, Outlet } from 'react-router-dom';
import { useConfig } from '../config/ConfigContext';
import { PRIMARY_NAV, ROUTES } from '../routes';

/**
 * Shell for signed-in screens, showing the primary navigation
 * (Dashboard, Account Deletion).
 *
 * GAP: Route protection (redirecting signed-out users to Login) isn't
 * implemented. The authentication/session contract isn't in the approved spec
 * yet (api_event_data_contracts is empty).
 */
export function AuthenticatedLayout() {
  const { appName } = useConfig();
  return (
    <>
      <header className="app-header">
        <Link to={ROUTES.dashboard} className="app-header__title">
          {appName}
        </Link>
        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
