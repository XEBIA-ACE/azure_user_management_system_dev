import { NavLink, Outlet } from 'react-router-dom';
import { useConfig } from '../config/ConfigContext';
import { paths } from '../routes/paths';

/** Primary navigation as defined: Dashboard, Account, Help. */
const primaryNav = [
  { label: 'Dashboard', to: paths.dashboard },
  { label: 'Account', to: paths.account },
  { label: 'Help', to: paths.help },
] as const;

export function AppLayout() {
  const { appName } = useConfig();
  return (
    <>
      <header className="app-header">
        <h1 className="app-header__title">{appName}</h1>
        <nav aria-label="Primary" className="primary-nav">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </>
  );
}
