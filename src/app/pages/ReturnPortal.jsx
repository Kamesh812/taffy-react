import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, RotateCcw, Undo2 } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import { returnReasons } from '../../data/content/info.js';
import { hasValue, isEmail, runValidators } from '../../lib/validate.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './ReturnPortal.module.css';
import forms from '../../styles/forms.module.css';

const BLANK = { order: '', email: '', item: '', reason: '', resolution: 'exchange', comment: '' };

export default function ReturnPortal() {
  usePageTitle('Return or Exchange');
  const [values, setValues] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const { errors: errs, ok } = runValidators({
      order: [values.order, 'Enter your order number (for example DEMO-XXXX or your store order ID).', (v) => hasValue(v, 4)],
      email: [values.email, 'Enter a valid email address.', isEmail],
      item: [values.item, 'Tell us which item you want to return or exchange.', (v) => hasValue(v, 2)],
      reason: [values.reason, 'Please choose a reason.', (v) => hasValue(v, 1)],
      comment: [values.comment, 'Please add a short note (at least 5 characters) so we can help.', (v) => (values.reason === 'Other' ? hasValue(v, 5) : !v.trim() || hasValue(v, 5))],
    });
    setErrors(errs);
    if (!ok) return;
    setDone({ ref: `RET-${Date.now().toString(36).toUpperCase().slice(-6)}`, ...values });
    setValues(BLANK);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Return or Exchange' }]} />

      <header ref={revealGroup} className={styles.head}>
        <span className={styles.icon} aria-hidden><RotateCcw size={26} strokeWidth={1.5} /></span>
        <h1 className={styles.title}>Return or Exchange</h1>
        <p className={styles.intro}>
          Changed your mind or need another size? Request a return or size exchange within 7 days of delivery. Read the{' '}
          <Link to="/pages/return-and-exchange-policy" className={styles.link}>Return And Exchange Policy</Link> for eligibility and fees.
        </p>
      </header>

      <p ref={reveal} className={styles.demo} role="note">
        <strong>Demo portal.</strong> This storefront has no order or logistics backend, so requests submitted here are
        not sent anywhere and no pickup is scheduled. In a live store this form would create a return ticket.
      </p>

      {done ? (
        <section ref={reveal} className={styles.success} aria-labelledby="return-done-title">
          <span className={styles.successIcon} aria-hidden><CheckCircle2 size={34} strokeWidth={1.5} /></span>
          <h2 id="return-done-title">Request captured (demo)</h2>
          <p className={styles.ref}>Reference: <strong>{done.ref}</strong></p>
          <p>
            We noted a <strong>{done.resolution === 'exchange' ? 'size exchange' : 'return'}</strong> for item{' '}
            <strong>{done.item}</strong> from order <strong>{done.order}</strong> because of “{done.reason}”. No email
            was sent to {done.email} and no courier will contact you — this is a front-end demonstration only.
          </p>
          <p className={styles.successLinks}>
            <Button variant="outline" onClick={() => setDone(null)}>Start another request</Button>
            <Button to="/pages/return-and-exchange-policy" variant="ghost">Read the policy</Button>
          </p>
        </section>
      ) : (
        <div className={styles.layout}>
          <section ref={reveal} className={styles.card} aria-labelledby="return-form-title">
            <h2 id="return-form-title" className={styles.cardTitle}>Start a request</h2>
            <form className={`${forms.form} ${styles.form}`} onSubmit={submit} noValidate>
              <div className={forms.row}>
                <div className={forms.field}>
                  <label className={forms.label} htmlFor="ret-order">Order number</label>
                  <input id="ret-order" className={forms.input} value={values.order} onChange={set('order')} placeholder="e.g. DEMO-1234" autoComplete="off" aria-invalid={Boolean(errors.order)} aria-describedby={errors.order ? 'ret-order-error' : undefined} />
                  {errors.order && <p id="ret-order-error" className={forms.error}>{errors.order}</p>}
                </div>
                <div className={forms.field}>
                  <label className={forms.label} htmlFor="ret-email">Email address</label>
                  <input id="ret-email" className={forms.input} type="email" value={values.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'ret-email-error' : undefined} />
                  {errors.email && <p id="ret-email-error" className={forms.error}>{errors.email}</p>}
                </div>
              </div>

              <div className={forms.field}>
                <label className={forms.label} htmlFor="ret-item">Item to return or exchange</label>
                <input id="ret-item" className={forms.input} value={values.item} onChange={set('item')} placeholder="Product name and size, e.g. Floral Dress (4-5 Years)" aria-invalid={Boolean(errors.item)} aria-describedby={errors.item ? 'ret-item-error' : undefined} />
                {errors.item && <p id="ret-item-error" className={forms.error}>{errors.item}</p>}
              </div>

              <div className={forms.row}>
                <div className={forms.field}>
                  <label className={forms.label} htmlFor="ret-reason">Reason</label>
                  <div className={forms.selectWrap}>
                    <select id="ret-reason" className={forms.select} value={values.reason} onChange={set('reason')} aria-invalid={Boolean(errors.reason)} aria-describedby={errors.reason ? 'ret-reason-error' : undefined}>
                      <option value="">Select a reason</option>
                      {returnReasons.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <ChevronDown size={17} strokeWidth={1.6} aria-hidden />
                  </div>
                  {errors.reason && <p id="ret-reason-error" className={forms.error}>{errors.reason}</p>}
                </div>
                <div className={forms.field}>
                  <span className={forms.label} id="ret-resolution-label">Resolution</span>
                  <div className={styles.radios} role="radiogroup" aria-labelledby="ret-resolution-label">
                    <label className={`${styles.radio} ${values.resolution === 'exchange' ? styles.radioOn : ''}`}>
                      <input type="radio" name="resolution" value="exchange" checked={values.resolution === 'exchange'} onChange={set('resolution')} />
                      <span><Undo2 size={14} strokeWidth={1.7} aria-hidden /> Size exchange</span>
                    </label>
                    <label className={`${styles.radio} ${values.resolution === 'refund' ? styles.radioOn : ''}`}>
                      <input type="radio" name="resolution" value="refund" checked={values.resolution === 'refund'} onChange={set('resolution')} />
                      <span>Return / refund</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className={forms.field}>
                <label className={forms.label} htmlFor="ret-comment">Additional comments <span className={forms.optional}>(optional unless “Other”)</span></label>
                <textarea id="ret-comment" className={forms.textarea} value={values.comment} onChange={set('comment')} placeholder="Tell us what went wrong or which size you need instead." rows={5} aria-invalid={Boolean(errors.comment)} aria-describedby={errors.comment ? 'ret-comment-error' : undefined} />
                {errors.comment && <p id="ret-comment-error" className={forms.error}>{errors.comment}</p>}
              </div>

              <div>
                <Button type="submit">Submit request</Button>
              </div>
              <p className={forms.hint}>Demo form — nothing is sent or saved.</p>
            </form>
          </section>

          <aside ref={reveal} className={styles.side} aria-labelledby="return-help-title">
            <h2 id="return-help-title" className={styles.sideTitle}>Good to know</h2>
            <ul className={styles.facts}>
              <li><strong>7-day window</strong> from the date of delivery. Only one return or exchange per order.</li>
              <li><strong>Unused &amp; tagged:</strong> items must be unworn, unwashed and in original packaging.</li>
              <li><strong>₹100 fee</strong> applies to returns and exchanges; COD orders have ₹200 deducted from the refund.</li>
              <li><strong>Offer purchases:</strong> Buy 2 Get 40% Off items can be returned or exchanged (refunds as store credit). Some other offers are exchange-only or non-returnable.</li>
              <li><strong>Not returnable:</strong> innerwear, nightwear, socks, hair accessories and final-sale items.</li>
            </ul>
            <p className={styles.sideLinks}>
              <Link to="/pages/return-and-exchange-policy" className={styles.link}>Full policy</Link>
              <Link to="/pages/faq" className={styles.link}>FAQs</Link>
              <Link to="/pages/contact" className={styles.link}>Contact support</Link>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
