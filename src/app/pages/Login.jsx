import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import { useAccount, DEMO_PASSWORD } from '../../context/AccountContext.jsx';
import { isEmail, runValidators } from '../../lib/validate.js';
import { safeRedirect } from '../../lib/redirect.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { revealGroup } from '../../lib/reveal.js';
import auth from './Account.module.css';
import forms from '../../styles/forms.module.css';

export default function Login() {
  usePageTitle('Login');
  const account = useAccount();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const dest = safeRedirect(params.get('redirect'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  if (account.isLoggedIn) return <Navigate to={dest} replace />;

  const submit = (e) => {
    e.preventDefault();
    setFormError('');
    const { errors: errs, ok } = runValidators({
      email: [email, 'Enter a valid email address.', isEmail],
      password: [password, 'Enter your password.', (v) => v.length > 0],
    });
    setErrors(errs);
    if (!ok) return;
    const res = account.login(email, password);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    navigate(dest, { replace: true });
  };

  const useDemo = () => {
    account.loginDemo();
    navigate(dest, { replace: true });
  };

  return (
    <div ref={revealGroup} className={`container ${auth.authPage}`}>
      <h1 className={auth.authTitle}>Login</h1>
      <p className={auth.authSub}>Welcome back! Sign in to see your demo orders and saved addresses.</p>

      <div className={auth.demoBox}>
        <strong>Demo login.</strong> Accounts are stored only in this browser (localStorage) — this is not real authentication.
        <div className={auth.demoRow}>
          <span>Demo email <code>{account.demoAccount.email}</code> · password <code>{DEMO_PASSWORD}</code></span>
          <Button type="button" size="sm" variant="ghost" onClick={useDemo}>Use demo account</Button>
        </div>
      </div>

      <div className={auth.authCard}>
        <form className={forms.form} onSubmit={submit} noValidate>
          {formError && <p className={`${forms.notice} ${forms.noticeError}`} role="alert">{formError}</p>}
          <div className={forms.field}>
            <label className={forms.label} htmlFor="login-email">Email</label>
            <input
              id="login-email"
              className={forms.input}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              placeholder="you@example.com"
            />
            {errors.email && <p id="login-email-error" className={forms.error}>{errors.email}</p>}
          </div>
          <div className={forms.field}>
            <label className={forms.label} htmlFor="login-password">Password</label>
            <div className={auth.passWrap}>
              <input
                id="login-password"
                className={forms.input}
                type={show ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                placeholder="Your password"
              />
              <button type="button" className={auth.passToggle} onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show}>
                {show ? <EyeOff size={18} strokeWidth={1.6} /> : <Eye size={18} strokeWidth={1.6} />}
              </button>
            </div>
            {errors.password && <p id="login-password-error" className={forms.error}>{errors.password}</p>}
          </div>
          <div className={auth.formRow}>
            <span />
            <Link to="/account/forgot" className={auth.inlineLink}>Forgot password?</Link>
          </div>
          <Button type="submit" block>Sign in</Button>
        </form>
      </div>

      <p className={auth.switchLine}>
        New here? <Link to={`/account/register${params.get('redirect') ? `?redirect=${encodeURIComponent(params.get('redirect'))}` : ''}`}>Create an account</Link>
      </p>
    </div>
  );
}
