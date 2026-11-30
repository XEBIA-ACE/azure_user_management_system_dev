import type { FormEvent } from 'react';
import { Button } from '../components/Button';

/**
 * Account Deletion Screen — "User Account Deletion".
 *
 * GAP: Deletion isn't wired up. The account-deletion API contract and its
 * confirmation requirements (e.g. password re-entry) aren't in the approved
 * spec yet.
 */
export function AccountDeletionScreen() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="screen" aria-labelledby="account-deletion-title">
      <h1 id="account-deletion-title">Delete your account</h1>
      <p>This permanently removes your account. This action can't be undone.</p>
      <form onSubmit={handleSubmit}>
        <Button type="submit" variant="danger">
          Delete account
        </Button>
      </form>
    </section>
  );
}
