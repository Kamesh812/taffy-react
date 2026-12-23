import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Lock, ShoppingBag, Truck } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useAccount } from '../../context/AccountContext.jsx';
import { hasValue, isEmail, isPhone, isPin, runValidators } from '../../lib/validate.js';
import { formatPrice, formatDate } from '../../utils/format.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Checkout.module.css';
import forms from '../../styles/forms.module.css';

const COD_FEE = 100;

function FieldError({ id, message }) {
  if (!message) return null;
  return <p id={`co-${id}-error`} className={forms.error}>{message}</p>;
}

function Confirmation({ order, loggedIn }) {
  const a = order.address;
  return (
    <div ref={revealGroup} className={`container ${styles.confirm}`}>
      <span className={styles.confirmIcon} aria-hidden><BadgeCheck size={34} strokeWidth={1.5} /></span>
      <h1 className={styles.confirmTitle}>Demo order recorded</h1>
      <p className={styles.confirmLead} role="note">
        <strong>This is a demonstration only.</strong> No payment was taken, no order was sent to any warehouse and
        nothing will be shipped. The order below is saved in this browser (localStorage) so you can see how order
        history would look.
      </p>

      <div className={styles.confirmCard}>
        <div className={styles.confirmTop}>
          <div>
            <p className={styles.confirmNo}>Order {order.id}</p>
            <p className={styles.confirmDate}>Placed {formatDate(order.createdAt)}</p>
          </div>
          <span className={styles.status}>Demo</span>
        </div>

        <ul className={styles.confirmItems}>
          {order.items.map((it) => (
            <li key={`${it.handle}-${it.size}`} className={styles.cItem}>
              <Img src={it.product.images[0]} alt={it.product.title} ratio={[2, 3]} sizes="56px" maxWidth={320} className={styles.cThumb} />
              <div className={styles.cInfo}>
                <span className={styles.cTitle}>{it.product.title}</span>
                <span className={styles.cMeta}>Size: {it.size} · Qty: {it.qty}</span>
              </div>
              <span className={styles.cPrice}>{formatPrice(it.payable)}</span>
            </li>
          ))}
        </ul>

        <dl className={styles.cTotals}>
          <div><dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className={styles.cDiscount}><dt>Buy 2 Get 40% Off</dt><dd>− {formatPrice(order.discount)}</dd></div>}
          <div><dt>Shipping{order.payment === 'cod' ? ' (Cash on Delivery)' : ''}</dt><dd>{order.shipping > 0 ? formatPrice(order.shipping) : 'Free'}</dd></div>
          <div className={styles.cGrand}><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
        </dl>

        <div className={styles.confirmCols}>
          <div>
            <h2>Delivery address</h2>
            <p>{a.name}</p>
            <p>{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
            <p>{a.city}, {a.state} – {a.pin}</p>
            <p>Phone: {order.phone} · Email: {order.email}</p>
          </div>
          <div>
            <h2>Payment method</h2>
            <p>{order.payment === 'cod' ? 'Cash on Delivery — ₹100 shipping fee (demo, nothing is collected)' : 'Prepaid — card / UPI (demo, nothing was charged)'}</p>
            <h2 style={{ marginTop: 12 }}>Status</h2>
            <p>Demo order — not a real purchase</p>
          </div>
        </div>
      </div>

      <div className={styles.confirmActions}>
        {loggedIn ? (
          <Button to={`/account/orders/${order.id}`}>View in my account</Button>
        ) : (
          <Button to={`/account/login?redirect=${encodeURIComponent('/account/orders')}`} variant="outline">Log in to see it in My Account</Button>
        )}
        <Button to="/collections/all" variant={loggedIn ? 'outline' : 'primary'}>Continue shopping</Button>
      </div>
      {!loggedIn && (
        <p className={styles.confirmNote}>
          Guest demo order: it is stored in this browser. Log in (or create a demo account) with <strong>{order.email}</strong> to see it under Orders.
        </p>
      )}
    </div>
  );
}

export default function Checkout() {
  usePageTitle('Checkout');
  const cart = useCart();
  const account = useAccount();
  const { totals } = cart;
  const [placed, setPlaced] = useState(null);

  const defaultAddr = account.addresses.find((a) => a.isDefault) || account.addresses[0];
  const [values, setValues] = useState(() => ({
    name: defaultAddr?.name || account.user?.name || '',
    email: account.user?.email || '',
    phone: defaultAddr?.phone || account.user?.phone || '',
    line1: defaultAddr?.line1 || '',
    line2: defaultAddr?.line2 || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || '',
    pin: defaultAddr?.pin || '',
    payment: 'prepaid',
  }));
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  if (placed) {
    return (
      <Confirmation
        order={{ ...placed, items: placed.items.map((it) => ({ ...it, product: it.product })) }}
        loggedIn={account.isLoggedIn}
      />
    );
  }

  if (totals.count === 0) {
    return (
      <div ref={revealGroup} className={`container ${styles.empty}`}>
        <ShoppingBag size={44} strokeWidth={1.2} aria-hidden />
        <h1>Your cart is empty</h1>
        <p>Add something to your bag before heading to the demo checkout.</p>
        <Button to="/collections/all">Continue shopping</Button>
      </div>
    );
  }

  const codFee = values.payment === 'cod' ? COD_FEE : 0;
  const grandTotal = totals.total + codFee;

  const submit = (e) => {
    e.preventDefault();
    const { errors: errs, ok } = runValidators({
      name: [values.name, 'Enter the recipient\u2019s full name.', (v) => hasValue(v, 2)],
      email: [values.email, 'Enter a valid email address.', isEmail],
      phone: [values.phone, 'Enter a valid 10-digit Indian mobile number.', isPhone],
      line1: [values.line1, 'Enter the street address.', (v) => hasValue(v, 4)],
      city: [values.city, 'Enter the city.', (v) => hasValue(v, 2)],
      state: [values.state, 'Enter the state.', (v) => hasValue(v, 2)],
      pin: [values.pin, 'Enter a valid 6-digit PIN code.', isPin],
    });
    setErrors(errs);
    if (!ok) {
      const first = document.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    const items = totals.items.map((it) => ({
      handle: it.handle,
      size: it.size,
      qty: it.qty,
      unitPrice: it.unitPrice,
      lineTotal: it.lineTotal,
      discount: it.discount,
      payable: it.payable,
    }));
    const record = account.addOrder({
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      address: {
        name: values.name.trim(), phone: values.phone.trim(), line1: values.line1.trim(), line2: values.line2.trim(),
        city: values.city.trim(), state: values.state.trim(), pin: values.pin.trim(),
      },
      items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: codFee,
      total: grandTotal,
      payment: values.payment,
      createdAt: new Date().toISOString(),
      status: 'demo',
    });
    const withProducts = { ...record, items: record.items.map((it, i) => ({ ...it, product: totals.items[i].product })) };
    setPlaced(withProducts);
    cart.clear();
    cart.setOpen(false);
    window.scrollTo(0, 0);
  };

  const fieldProps = (key) => ({
    id: `co-${key}`,
    className: forms.input,
    value: values[key],
    onChange: set(key),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `co-${key}-error` : undefined,
  });
  return (
    <div className={`container ${styles.page}`}>
      <div ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>Checkout</h1>
        <p className={styles.demo} role="note">
          <Lock size={15} strokeWidth={1.7} aria-hidden />
          <span><strong>Demo checkout.</strong> This front-end demo has no payment backend: no payment is collected, no card details are asked for, and no real order is placed.</span>
        </p>
      </div>

      <div className={styles.grid}>
        <form ref={revealGroup} id="checkout-form" className={styles.form} onSubmit={submit} noValidate>
          <fieldset className={styles.block}>
            <legend className={styles.legend}>1. Contact</legend>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="co-email">Email</label>
              <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@example.com" />
              <FieldError id="email" message={errors.email} />
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="co-phone">Phone number</label>
              <input {...fieldProps('phone')} type="tel" autoComplete="tel" placeholder="10-digit mobile number" />
              <FieldError id="phone" message={errors.phone} />
            </div>
          </fieldset>

          <fieldset className={styles.block}>
            <legend className={styles.legend}>2. Delivery address</legend>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="co-name">Full name</label>
              <input {...fieldProps('name')} autoComplete="name" placeholder="Recipient's name" />
              <FieldError id="name" message={errors.name} />
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="co-line1">Address line 1</label>
              <input {...fieldProps('line1')} autoComplete="address-line1" placeholder="House / flat no., building, street" />
              <FieldError id="line1" message={errors.line1} />
            </div>
            <div className={forms.field}>
              <label className={forms.label} htmlFor="co-line2">Address line 2 <span className={forms.optional}>(optional)</span></label>
              <input {...fieldProps('line2')} autoComplete="address-line2" placeholder="Area, landmark" />
            </div>
            <div className={forms.row}>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="co-city">City</label>
                <input {...fieldProps('city')} autoComplete="address-level2" />
                <FieldError id="city" message={errors.city} />
              </div>
              <div className={forms.field}>
                <label className={forms.label} htmlFor="co-state">State</label>
                <input {...fieldProps('state')} autoComplete="address-level1" />
                <FieldError id="state" message={errors.state} />
              </div>
            </div>
            <div className={forms.field} style={{ maxWidth: 220 }}>
              <label className={forms.label} htmlFor="co-pin">PIN code</label>
              <input {...fieldProps('pin')} inputMode="numeric" autoComplete="postal-code" placeholder="6 digits" />
              <FieldError id="pin" message={errors.pin} />
            </div>
          </fieldset>

          <fieldset className={styles.block}>
            <legend className={styles.legend}>3. Payment method (demo)</legend>
            <div className={styles.payOptions}>
              <label className={`${styles.payCard} ${values.payment === 'prepaid' ? styles.payOn : ''}`}>
                <input type="radio" name="payment" value="prepaid" checked={values.payment === 'prepaid'} onChange={set('payment')} />
                <span>
                  <span className={styles.payName}>Prepaid — Card / UPI / Net banking</span>
                  <span className={styles.payDesc}>Free shipping · demo only, no payment details are collected or charged.</span>
                </span>
              </label>
              <label className={`${styles.payCard} ${values.payment === 'cod' ? styles.payOn : ''}`}>
                <input type="radio" name="payment" value="cod" checked={values.payment === 'cod'} onChange={set('payment')} />
                <span>
                  <span className={styles.payName}>Cash on Delivery</span>
                  <span className={styles.payDesc}>₹100 shipping fee added · demo only, no courier will visit.</span>
                </span>
              </label>
            </div>
            <p className={styles.payNote}><Truck size={14} strokeWidth={1.6} aria-hidden /> Standard delivery 5–7 working days across India (not actually shipped in this demo).</p>
          </fieldset>
        </form>

        <aside ref={reveal} className={styles.summary} aria-label="Order summary">
          <h2 className={styles.sumTitle}>Order summary</h2>
          <ul className={styles.items}>
            {totals.items.map((it) => (
              <li key={`${it.handle}-${it.size}`} className={styles.item}>
                <div className={styles.itemThumb}>
                  <Img src={it.product.images[0]} alt={it.product.title} ratio={[2, 3]} sizes="56px" maxWidth={320} />
                  <span className={styles.itemQty} aria-hidden>{it.qty}</span>
                </div>
                <div className={styles.itemInfo}>
                  <span className={styles.itemTitle}>{it.product.title}</span>
                  <span className={styles.itemMeta}>Size: {it.size}</span>
                </div>
                <span className={styles.itemPrice}>
                  {it.discount > 0 && <s>{formatPrice(it.lineTotal)}</s>}
                  {formatPrice(it.payable)}
                </span>
              </li>
            ))}
          </ul>
          <dl className={styles.totals}>
            <div><dt>Subtotal</dt><dd>{formatPrice(totals.subtotal)}</dd></div>
            {totals.discount > 0 && <div className={styles.discount}><dt>Buy 2 Get 40% Off</dt><dd>− {formatPrice(totals.discount)}</dd></div>}
            <div><dt>Shipping</dt><dd>{codFee > 0 ? formatPrice(codFee) : 'Free'}</dd></div>
            <div className={styles.grand}><dt>Total</dt><dd>{formatPrice(grandTotal)}</dd></div>
          </dl>
          <Button type="submit" form="checkout-form" block>Place demo order</Button>
          <p className={styles.sumNote}>You will see a confirmation screen — no payment is taken and nothing ships.</p>
          <Link to="/cart" className={styles.backLink}>← Back to cart</Link>
          <p className={styles.secure}><Lock size={13} strokeWidth={1.7} aria-hidden /> Prices include taxes. Demo store — no real transactions.</p>
        </aside>
      </div>
    </div>
  );
}
