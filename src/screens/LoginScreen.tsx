import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { TextInput } from '../components/TextInput';
import { ROUTES } from '../routes';

/**
 * Login Screen — "Secure Login Process".
 *
 * GAP: Authentication isn't wired up. The login/session API contract isn't in
 * the approved spec yet.
 */
export function LoginScreen() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="screen" aria-labelledby="login-title">
      <h1 id="login-title">Log in</h1>
      <form onSubmit={handleSubmit} noValidate>
        <TextInput label="Email" name="email" type="email" autoComplete="email" />
        <TextInput
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
        />
        <Button type="submit">Log in</Button>
      </form>
      <p>
        New here? <Link to={ROUTES.registration}>Create an account</Link>
      </p>
    </section>
  );
}
