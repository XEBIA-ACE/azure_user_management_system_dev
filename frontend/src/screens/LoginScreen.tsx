import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { paths } from '../routes/paths';

/**
 * Login Screen - User Login Flow (Login -> Dashboard).
 *
 * Scaffold only: no API call / session handling is made; auth contracts are not yet specified.
 */
export function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(paths.dashboard);
  }

  return (
    <section aria-labelledby="login-title">
      <h2 id="login-title">Log in</h2>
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit">Log in</Button>
      </form>
      <p>
        New here? <Link to={paths.register}>Create an account</Link>
      </p>
    </section>
  );
}
