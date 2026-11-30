import { Link } from 'react-router-dom';
import { paths } from '../routes/paths';

/**
 * Placeholder target for the "Account" primary-nav item.
 * GAP: no dedicated Account screen is defined in the UX artifacts; this only links to the
 * approved Account Deletion Confirmation Screen.
 */
export function AccountScreen() {
  return (
    <section aria-labelledby="account-title">
      <h2 id="account-title">Account</h2>
      <p>
        <Link to={paths.accountDelete}>Delete my account</Link>
      </p>
    </section>
  );
}
