import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { isEmail } from '../../lib/validate.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import auth from './Account.module.css';
import forms from '../../styles/forms.module.css';

export default function ForgotPassword() {
  usePageTitle('Forgot password');
  const { requestReset } = useAccount();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    requestReset(email);
    setSent(true);
  };

  return (
    <div ref={revealGroup} className={`container ${auth.authPage}`}>
      <h1 className={auth.authTitle}>Forgot password</h1>
      <p className={auth.authSub}>Enter the email you use for your account and we&apos;ll tell you what a reset would look like.</p>

      <div className={auth.demoBox}>
        <strong>Demo only.</strong> No email is sent and passwords cannot be reset in this front-end demo. Use the demo account button on the login page if you just want to look around.
      </div>

      {sent ? (
        <div ref={reveal} className={auth.successPanel} role="status">
          <h2>Check your inbox (not really)</h2>
          <p>
            If an account exists for <strong>{email.trim()}</strong>, a password reset link would be emailed to it. This demo
            does not send email, so nothing else will happen.
          </p>
          <p style={{ marginTop: 16 }}>
            <Button to="/account/login" variant="outline">Back to login</Button>
          </p>
        </div>
      ) : (
        <div className={auth.authCard}>
          <form className={forms.form} onSubmit={submit} noValidate>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="forgot-email">Email</label>
              <input
                id="forgot-email"
                className={forms.input}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'forgot-email-error' : undefined}
                placeholder="you@example.com"
              />
              {error && <p id="forgot-email-error" className={forms.error}>{error}</p>}
            </div>
            <Button type="submit" block>Send reset link</Button>
          </form>
        </div>
      )}

      <p className={auth.switchLine}>
        Remembered it? <Link to="/account/login">Back to login</Link>
      </p>
    </div>
  );
}
