import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { TextInput } from '../components/TextInput';
import { ROUTES } from '../routes';

/**
 * Registration Screen — first step of "User Registration with OTP Verification".
 *
 * GAP: Submission isn't wired up. The registration API contract isn't in the
 * approved spec yet (api_event_data_contracts is empty). Field validation
 * rules aren't specified either.
 */
export function RegistrationScreen() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="screen" aria-labelledby="registration-title">
      <h1 id="registration-title">Create your account</h1>
      <form onSubmit={handleSubmit} noValidate>
        <TextInput label="Email" name="email" type="email" autoComplete="email" />
        <TextInput label="Password" name="password" type="password" autoComplete="new-password" />
        <Button type="submit">Register</Button>
      </form>
      <p>
        Already have an account? <Link to={ROUTES.login}>Log in</Link>
      </p>
    </section>
  );
}
