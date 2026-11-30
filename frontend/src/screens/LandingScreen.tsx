import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useConfig } from '../config/ConfigContext';
import { paths } from '../routes/paths';

/** Landing Screen - entry point to the User Registration and User Login flows. */
export function LandingScreen() {
  const { appName } = useConfig();
  const navigate = useNavigate();
  return (
    <section aria-labelledby="landing-title">
      <h2 id="landing-title">Welcome to {appName}</h2>
      <p>Register a new account or log in to continue.</p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button onClick={() => navigate(paths.register)}>Register</Button>
        <Button variant="secondary" onClick={() => navigate(paths.login)}>
          Log in
        </Button>
      </div>
    </section>
  );
}
