import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { isEmail, isPhone, runValidators } from '../../lib/validate.js';
import { safeRedirect } from '../../lib/redirect.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { revealGroup } from '../../lib/reveal.js';
import auth from './Account.module.css';
import forms from '../../styles/forms.module.css';

export default function Register() {
  usePageTitle('Create account');
  const account = useAccount();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const dest = safeRedirect(params.get('redirect'));
  const [values, setValues] = useState({ name: '', email: '', phone: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  if (account.isLoggedIn) return <Navigate to={dest} replace />;

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setFormError('');
    const { errors: errs, ok } = runValidators({
      name: [values.name, 'Enter your name.', (v) => v.trim().length >= 2],
      email: [values.email, 'Enter a valid email address.', isEmail],
      phone: [values.phone, 'Enter a valid 10-digit Indian mobile number (or leave it blank).', (v) => !v.trim() || isPhone(v)],
      password: [values.password, 'Password must be at least 8 characters.', (v) => v.length >= 8],
      confirm: [values.confirm, 'Passwords do not match.', (v) => v === values.password && v.length > 0],
      terms: [values.terms, 'Please accept the demo terms to continue.', Boolean],
    });
    setErrors(errs);
    if (!ok) return;
    const res = account.register({ name: values.name, email: values.email, phone: values.phone, password: values.password });
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    navigate(dest, { replace: true });
  };

  return (
    <div ref={revealGroup} className={`container ${auth.authPage} ${auth.authWide}`}>
      <h1 className={auth.authTitle}>Create account</h1>
      <p className={auth.authSub}>Save your details for a faster demo checkout and keep track of demo orders in this browser.</p>

      <div className={auth.demoBox}>
        <strong>Demo only.</strong> New accounts live in this browser&apos;s localStorage and are not sent anywhere. Do not use a real password.
      </div>

      <div className={auth.authCard}>
        <form className={forms.form} onSubmit={submit} noValidate>
          {formError && <p className={`${forms.notice} ${forms.noticeError}`} role="alert">{formError}</p>}
          <div className={forms.field}>
            <label className={forms.label} htmlFor="reg-name">Full name</label>
            <input id="reg-name" className={forms.input} autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'reg-name-error' : undefined} placeholder="Parent's name" />
            {errors.name && <p id="reg-name-error" className={forms.error}>{errors.name}</p>}
          </div>
          <div className={forms.field}>
            <label className={forms.label} htmlFor="reg-email">Email</label>
            <input id="reg-email" className={forms.input} type="email" autoComplete="email" value={values.email} onChange={set('email')} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'reg-email-error' : undefined} placeholder="you@example.com" />
            {errors.email && <p id="reg-email-error" className={forms.error}>{errors.email}</p>}
          </div>
          <div className={forms.field}>
            <label className={forms.label} htmlFor="reg-phone">Phone number <span className={forms.optional}>(optional)</span></label>
            <input id="reg-phone" className={forms.input} type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'reg-phone-error' : undefined} placeholder="10-digit mobile number" />
            {errors.phone && <p id="reg-phone-error" className={forms.error}>{errors.phone}</p>}
          </div>
          <div className={forms.row}>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="reg-password">Password</label>
              <input id="reg-password" className={forms.input} type="password" autoComplete="new-password" value={values.password} onChange={set('password')} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'reg-password-error' : 'reg-password-hint'} placeholder="At least 8 characters" />
              {errors.password ? <p id="reg-password-error" className={forms.error}>{errors.password}</p> : <p id="reg-password-hint" className={forms.hint}>Use 8+ characters (demo only).</p>}
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="reg-confirm">Confirm password</label>
              <input id="reg-confirm" className={forms.input} type="password" autoComplete="new-password" value={values.confirm} onChange={set('confirm')} aria-invalid={Boolean(errors.confirm)} aria-describedby={errors.confirm ? 'reg-confirm-error' : undefined} placeholder="Repeat password" />
              {errors.confirm && <p id="reg-confirm-error" className={forms.error}>{errors.confirm}</p>}
            </div>
          </div>
          <div>
            <label className={forms.check} htmlFor="reg-terms">
              <input id="reg-terms" type="checkbox" checked={values.terms} onChange={set('terms')} aria-invalid={Boolean(errors.terms)} aria-describedby={errors.terms ? 'reg-terms-error' : undefined} />
              <span>I agree to the demo <Link to="/pages/terms-and-conditions" className={auth.inlineLink}>Terms &amp; Conditions</Link> and <Link to="/pages/privacy-policy" className={auth.inlineLink}>Privacy Policy</Link>.</span>
            </label>
            {errors.terms && <p id="reg-terms-error" className={`${forms.error}`} style={{ marginTop: 4 }}>{errors.terms}</p>}
          </div>
          <Button type="submit" block>Create account</Button>
        </form>
      </div>

      <p className={auth.switchLine}>
        Already have an account? <Link to={`/account/login${params.get('redirect') ? `?redirect=${encodeURIComponent(params.get('redirect'))}` : ''}`}>Log in</Link>
      </p>
    </div>
  );
}
