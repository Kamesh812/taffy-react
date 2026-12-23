import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import brand from '../../config/brand.js';
import { hasValue, isEmail, isPhone, runValidators } from '../../lib/validate.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Contact.module.css';
import forms from '../../styles/forms.module.css';

const BLANK = { name: '', email: '', phone: '', comment: '' };

export default function Contact() {
  usePageTitle('Contact Us');
  const c = brand.contact;
  const [values, setValues] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const { errors: errs, ok } = runValidators({
      name: [values.name, 'Please enter your name.', (v) => hasValue(v, 2)],
      email: [values.email, 'Please enter a valid email address.', isEmail],
      phone: [values.phone, 'Enter a valid 10-digit Indian mobile number (or leave it blank).', (v) => !v.trim() || isPhone(v)],
      comment: [values.comment, 'Please tell us a little more (at least 5 characters).', (v) => hasValue(v, 5)],
    });
    setErrors(errs);
    if (!ok) return;
    setSent({ name: values.name.trim(), email: values.email.trim() });
    setValues(BLANK);
  };

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <header ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>Get in Touch!</h1>
        <p className={styles.intro}>
          At {brand.name}, we value every interaction with our visitors, clients, and partners. Whether you have a
          question, need assistance, want to collaborate, or simply want to say hello, we&apos;re here and eager to
          hear from you :)
        </p>
      </header>

      <section className={styles.formWrap} aria-labelledby="contact-form-title">
        <h2 ref={reveal} id="contact-form-title" className={styles.formTitle}>Let us know how can we help you?</h2>

        {sent ? (
          <div ref={reveal} className={styles.success} role="status">
            <h3>Thanks, {sent.name}!</h3>
            <p>
              Your message has been captured in this demo. Because this storefront has no backend yet, no email was
              actually sent to {c.email}. In a live store your note would reach our support team and we would reply to{' '}
              <strong>{sent.email}</strong> within one working day.
            </p>
            <Button variant="outline" onClick={() => setSent(null)}>Send another message</Button>
          </div>
        ) : (
          <form ref={revealGroup} className={styles.form} onSubmit={submit} noValidate>
            <div className={styles.row2}>
              <div className={forms.field}>
                <label className={`${forms.label} visually-hidden`} htmlFor="contact-name">Name</label>
                <input id="contact-name" className={forms.input} value={values.name} onChange={set('name')} placeholder="Name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
                {errors.name && <p id="contact-name-error" className={forms.error}>{errors.name}</p>}
              </div>
              <div className={forms.field}>
                <label className={`${forms.label} visually-hidden`} htmlFor="contact-email">Email</label>
                <input id="contact-email" className={forms.input} type="email" value={values.email} onChange={set('email')} placeholder="Email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
                {errors.email && <p id="contact-email-error" className={forms.error}>{errors.email}</p>}
              </div>
            </div>
            <div className={forms.field}>
              <label className={`${forms.label} visually-hidden`} htmlFor="contact-phone">Phone number</label>
              <input id="contact-phone" className={forms.input} type="tel" value={values.phone} onChange={set('phone')} placeholder="Phone number" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'contact-phone-error' : undefined} />
              {errors.phone && <p id="contact-phone-error" className={forms.error}>{errors.phone}</p>}
            </div>
            <div className={forms.field}>
              <label className={`${forms.label} visually-hidden`} htmlFor="contact-comment">Comment</label>
              <textarea id="contact-comment" className={`${forms.textarea} ${styles.textarea}`} value={values.comment} onChange={set('comment')} placeholder="Comment" rows={7} aria-invalid={Boolean(errors.comment)} aria-describedby={errors.comment ? 'contact-comment-error' : undefined} />
              {errors.comment && <p id="contact-comment-error" className={forms.error}>{errors.comment}</p>}
            </div>
            <Button type="submit" block className={styles.send}><span className={styles.sendLabel}>Send Message</span></Button>
            <p className={styles.formNote}>Demo form: messages are not sent to a server yet.</p>
          </form>
        )}
      </section>

      <div className={styles.lower}>
        <div ref={reveal} className={styles.quick}>
          <h2 className={styles.quickTitle}>Looking for a quick answer?</h2>
          <p>Many common questions are answered in our help pages.</p>
          <ul className={styles.quickLinks}>
            <li><Link to="/pages/faq">Frequently Asked Questions</Link></li>
            <li><Link to="/pages/shipping-policy">Shipping Policy</Link></li>
            <li><Link to="/pages/return-and-exchange-policy">Return And Exchange Policy</Link></li>
            <li><Link to="/pages/size-guide">Size Guide</Link></li>
          </ul>
        </div>

        <aside ref={reveal} className={styles.contactBox} aria-labelledby="contact-details-title">
          <h2 id="contact-details-title" className={styles.contactTitle}>Contact Us</h2>
          <dl className={styles.contactList}>
            <div>
              <dt><MapPin size={15} strokeWidth={1.6} aria-hidden /> Business Name</dt>
              <dd>{c.companyName}</dd>
            </div>
            <div>
              <dt><MapPin size={15} strokeWidth={1.6} aria-hidden /> Physical Address</dt>
              <dd>{c.address}</dd>
            </div>
            <div>
              <dt><Mail size={15} strokeWidth={1.6} aria-hidden /> Email Address</dt>
              <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
            </div>
            <div>
              <dt><Phone size={15} strokeWidth={1.6} aria-hidden /> Phone</dt>
              <dd><a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></dd>
            </div>
            <div>
              <dt><Clock size={15} strokeWidth={1.6} aria-hidden /> Opening hours</dt>
              <dd>Monday–Saturday {c.officeHours}<br />Sunday Closed</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
