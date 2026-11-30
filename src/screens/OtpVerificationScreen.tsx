import type { FormEvent } from 'react';
import { Button } from '../components/Button';
import { TextInput } from '../components/TextInput';

/**
 * OTP Verification Screen — second step of "User Registration with OTP Verification".
 *
 * GAP: Verification and resend aren't wired up. The OTP API contract (code
 * length, expiry, resend policy) isn't in the approved spec yet.
 */
export function OtpVerificationScreen() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="screen" aria-labelledby="otp-title">
      <h1 id="otp-title">Verify your account</h1>
      <p>Enter the one-time passcode we sent you.</p>
      <form onSubmit={handleSubmit} noValidate>
        <TextInput
          label="One-time passcode"
          name="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
        />
        <Button type="submit">Verify</Button>
      </form>
    </section>
  );
}
