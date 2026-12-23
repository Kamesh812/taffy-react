import { useState } from 'react';
import { Check, Plus, Star, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { hasValue, isPhone, isPin, runValidators } from '../../lib/validate.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal } from '../../lib/reveal.js';
import styles from './Account.module.css';
import forms from '../../styles/forms.module.css';

const BLANK = { name: '', phone: '', line1: '', line2: '', city: '', state: '', pin: '', isDefault: false };

export default function Addresses() {
  usePageTitle('Saved addresses');
  const { user, addresses, addAddress, removeAddress, setDefaultAddress } = useAccount();
  const [open, setOpen] = useState(addresses.length === 0);
  const [values, setValues] = useState({ ...BLANK, name: user?.name || '', phone: user?.phone || '' });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const { errors: errs, ok } = runValidators({
      name: [values.name, 'Enter the full name.', (v) => hasValue(v, 2)],
      phone: [values.phone, 'Enter a valid 10-digit Indian mobile number.', isPhone],
      line1: [values.line1, 'Enter the street address.', (v) => hasValue(v, 4)],
      city: [values.city, 'Enter the city.', (v) => hasValue(v, 2)],
      state: [values.state, 'Enter the state.', (v) => hasValue(v, 2)],
      pin: [values.pin, 'Enter a valid 6-digit PIN code.', isPin],
    });
    setErrors(errs);
    if (!ok) return;
    addAddress(values);
    setValues({ ...BLANK, name: user?.name || '', phone: user?.phone || '' });
    setOpen(false);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <section aria-labelledby="addr-title">
      <div className={styles.orderTop}>
        <div>
          <h2 id="addr-title" className={styles.panelTitle}>Saved addresses</h2>
          <p className={styles.panelSub}>Stored in this browser for demo checkouts only.</p>
        </div>
        {!open && <Button size="sm" onClick={() => setOpen(true)}><Plus size={15} strokeWidth={1.8} aria-hidden /> Add address</Button>}
      </div>

      <span className="visually-hidden" role="status">{saved ? 'Address saved' : ''}</span>

      {addresses.length === 0 && !open && (
        <div ref={reveal} className={styles.emptyPanel} style={{ marginTop: 18 }}>
          <h2>No addresses saved</h2>
          <p>Add a delivery address to speed up your next demo checkout.</p>
          <Button onClick={() => setOpen(true)}>Add address</Button>
        </div>
      )}

      {addresses.length > 0 && (
        <ul className={styles.addrGrid}>
          {addresses.map((a) => (
            <li ref={reveal} key={a.id} className={`${styles.addrCard} ${a.isDefault ? styles.addrDefault : ''}`}>
              <p className={styles.addrName}>{a.name}{a.isDefault && <span className={styles.addrDefaultTag}>Default</span>}</p>
              <p>{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
              <p>{a.city}, {a.state} – {a.pin}</p>
              <p>Phone: {a.phone}</p>
              <div className={styles.addrActions}>
                {!a.isDefault && (
                  <button type="button" onClick={() => setDefaultAddress(a.id)}><Star size={13} strokeWidth={1.7} aria-hidden /> Set as default</button>
                )}
                {a.isDefault && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Check size={13} strokeWidth={1.8} aria-hidden /> Default address</span>}
                <button type="button" onClick={() => removeAddress(a.id)} aria-label={`Remove address for ${a.name}`}><Trash2 size={13} strokeWidth={1.7} aria-hidden /> Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div ref={reveal} className={styles.addFormWrap}>
          <h3>Add a new address</h3>
          <form className={forms.form} onSubmit={submit} noValidate>
            <div className={forms.row}>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="addr-name">Full name</label>
                <input id="addr-name" className={forms.input} autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} placeholder="Recipient's name" />
                {errors.name && <p className={forms.error}>{errors.name}</p>}
              </div>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="addr-phone">Phone number</label>
                <input id="addr-phone" className={forms.input} type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} placeholder="10-digit mobile number" />
                {errors.phone && <p className={forms.error}>{errors.phone}</p>}
              </div>
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="addr-line1">Address line 1</label>
              <input id="addr-line1" className={forms.input} autoComplete="address-line1" value={values.line1} onChange={set('line1')} aria-invalid={Boolean(errors.line1)} placeholder="House / flat no., building, street" />
              {errors.line1 && <p className={forms.error}>{errors.line1}</p>}
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="addr-line2">Address line 2 <span className={forms.optional}>(optional)</span></label>
              <input id="addr-line2" className={forms.input} autoComplete="address-line2" value={values.line2} onChange={set('line2')} placeholder="Area, landmark" />
            </div>
            <div className={forms.row}>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="addr-city">City</label>
                <input id="addr-city" className={forms.input} autoComplete="address-level2" value={values.city} onChange={set('city')} aria-invalid={Boolean(errors.city)} />
                {errors.city && <p className={forms.error}>{errors.city}</p>}
              </div>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="addr-state">State</label>
                <input id="addr-state" className={forms.input} autoComplete="address-level1" value={values.state} onChange={set('state')} aria-invalid={Boolean(errors.state)} />
                {errors.state && <p className={forms.error}>{errors.state}</p>}
              </div>
            </div>
            <div className={forms.field} style={{ maxWidth: 220 }}>
              <label className={forms.label} htmlFor="addr-pin">PIN code</label>
              <input id="addr-pin" className={forms.input} inputMode="numeric" autoComplete="postal-code" value={values.pin} onChange={set('pin')} aria-invalid={Boolean(errors.pin)} placeholder="6 digits" />
              {errors.pin && <p className={forms.error}>{errors.pin}</p>}
            </div>
            <label className={forms.check} htmlFor="addr-default">
              <input id="addr-default" type="checkbox" checked={values.isDefault} onChange={set('isDefault')} />
              <span>Set as my default address</span>
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Button type="submit">Save address</Button>
              {addresses.length > 0 && <Button type="button" variant="ghost" onClick={() => { setOpen(false); setErrors({}); }}>Cancel</Button>}
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
