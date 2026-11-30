import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useConfig } from '../config/ConfigContext';
import { ROUTES } from '../routes';

export function LandingScreen() {
  const { appName } = useConfig();
  const navigate = useNavigate();

  return (
    <section className="screen" aria-labelledby="landing-title">
      <h1 id="landing-title">Welcome to {appName}</h1>
      <p>Create an account, verify it with a one-time passcode, and sign in securely.</p>
      <div className="screen__actions">
        <Button onClick={() => navigate(ROUTES.registration)}>Register</Button>
        <Button variant="secondary" onClick={() => navigate(ROUTES.login)}>
          Log in
        </Button>
      </div>
    </section>
  );
}
