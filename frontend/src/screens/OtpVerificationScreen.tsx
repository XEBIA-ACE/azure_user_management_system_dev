import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { paths } from '../routes/paths';

/**
 * OTP Verification Screen - step 2 of the User Registration Flow.
 *
 * Scaffold only: no API call is made; OTP format/length is not yet specified.
 */
export function OtpVerificationScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email;
  const [otp, setOtp] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(paths.login);
  }

  return (
    <section aria-labelledby="otp-title">
      <h2 id="otp-title">Verify your account</h2>
      <p>
        Enter the one-time passcode sent to {email ? <strong>{email}</strong> : 'your email'}.
      </p>
      <form className="form" onSubmit={handleSubmit}>
        <InputField
          label="One-time passcode"
          name="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
        <Button type="submit">Verify</Button>
      </form>
    </section>
  );
}
