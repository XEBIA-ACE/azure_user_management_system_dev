import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { paths } from '../routes/paths';

/**
 * Account Deletion Confirmation Screen.
 *
 * Scaffold only: confirming does not call any API; the deletion flow is not yet specified.
 */
export function AccountDeletionConfirmationScreen() {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="delete-title">
      <h2 id="delete-title">Delete your account?</h2>
      <p className="text-error">This action cannot be undone.</p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button variant="danger" onClick={() => navigate(paths.landing)}>
          Delete account
        </Button>
        <Button variant="secondary" onClick={() => navigate(paths.dashboard)}>
          Cancel
        </Button>
      </div>
    </section>
  );
}
