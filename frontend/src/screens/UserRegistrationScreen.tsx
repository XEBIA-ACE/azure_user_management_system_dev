import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { paths } from '../routes/paths';

/**
 * User Registration Screen - step 1 of the User Registration Flow
 * (Registration -> OTP Verification -> Login).
 *
 * Scaffold only: no API call is made; backend contracts are not yet specified.
 */
export function UserRegistrationScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(paths.verifyOtp, { state: { email } });
  }

  return (
    <section aria-labelledby="register-title">
      <h2 id="register-title">Create your account</h2>
      <form className="form" onSubmit={handleSubmit}>
        <InputField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit">Register</Button>
      </form>
      <p>
        Already have an account? <Link to={paths.login}>Log in</Link>
      </p>
    </section>
  );
}
