import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { load, save } from '../lib/persisted.js';
import brand from '../config/brand.js';

const KEYS = {
  accounts: 'kidswear.accounts.v1',
  session: 'kidswear.session.v1',
  orders: 'kidswear.orders.v1',
  addresses: 'kidswear.addresses.v1',
};

const AccountContext = createContext(null);

// DEMO ONLY: a tiny non-cryptographic hash so demo passwords are not stored in plain text.
// This is NOT real security — real authentication, orders and addresses need a backend.
const weakHash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

const norm = (email) => String(email || '').trim().toLowerCase();
const publicUser = (a) => ({ name: a.name, email: a.email, phone: a.phone || '' });

const DEMO_DOMAIN = brand.contact.email.split('@')[1] || 'example.com';
const DEMO_ACCOUNT = { name: 'Demo Parent', email: `demo@${DEMO_DOMAIN}`, phone: '9876543210' };
export const DEMO_PASSWORD = 'demo1234';

const newId = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

export function AccountProvider({ children }) {
  const [accounts, setAccounts] = useState(() => {
    const raw = load(KEYS.accounts, []);
    return Array.isArray(raw) ? raw.filter((a) => a && a.email && a.pass) : [];
  });
  const [user, setUser] = useState(() => {
    const raw = load(KEYS.session, null);
    return raw && raw.email ? raw : null;
  });
  const [orders, setOrders] = useState(() => {
    const raw = load(KEYS.orders, []);
    return Array.isArray(raw) ? raw : [];
  });
  const [addresses, setAddresses] = useState(() => {
    const raw = load(KEYS.addresses, []);
    return Array.isArray(raw) ? raw : [];
  });
  const [resetEmail, setResetEmail] = useState('');

  useEffect(() => { save(KEYS.accounts, accounts); }, [accounts]);
  useEffect(() => { save(KEYS.session, user); }, [user]);
  useEffect(() => { save(KEYS.orders, orders); }, [orders]);
  useEffect(() => { save(KEYS.addresses, addresses); }, [addresses]);

  const register = useCallback(({ name, email, phone, password }) => {
    const mail = norm(email);
    if (accounts.some((a) => a.email === mail)) {
      return { ok: false, error: 'An account with this email already exists. Try logging in instead.' };
    }
    const account = { name: String(name).trim(), email: mail, phone: String(phone || '').trim(), pass: weakHash(password), createdAt: new Date().toISOString() };
    setAccounts((list) => [...list, account]);
    setUser(publicUser(account));
    return { ok: true };
  }, [accounts]);

  const login = useCallback((email, password) => {
    const mail = norm(email);
    const account = accounts.find((a) => a.email === mail);
    if (!account) return { ok: false, error: 'No demo account found for this email. Create an account or use the demo login.' };
    if (account.pass !== weakHash(password)) return { ok: false, error: 'Incorrect password. Please try again.' };
    setUser(publicUser(account));
    return { ok: true };
  }, [accounts]);

  const loginDemo = useCallback(() => {
    let account = accounts.find((a) => a.email === DEMO_ACCOUNT.email);
    if (!account) {
      account = { ...DEMO_ACCOUNT, pass: weakHash(DEMO_PASSWORD), createdAt: new Date().toISOString() };
      setAccounts((list) => [...list, account]);
    }
    setUser(publicUser(account));
    return { ok: true };
  }, [accounts]);

  const logout = useCallback(() => {
    save(KEYS.session, null); // persist immediately so a reload right after logout can't restore the session
    setUser(null);
  }, []);

  const requestReset = useCallback((email) => {
    setResetEmail(norm(email));
  }, []);

  // Orders & addresses (demo records stored only in this browser)
  const addOrder = useCallback((order) => {
    const record = { ...order, id: order.id || newId('DEMO') };
    setOrders((list) => [record, ...list]);
    return record;
  }, []);

  const getOrder = useCallback((id) => orders.find((o) => o.id === id) || null, [orders]);

  const addAddress = useCallback((address) => {
    if (!user) return null;
    const record = { ...address, id: newId('ADDR'), email: user.email };
    setAddresses((list) => {
      const mine = list.filter((a) => a.email === user.email);
      const makeDefault = address.isDefault || mine.length === 0;
      const cleaned = list.map((a) => (a.email === user.email ? { ...a, isDefault: makeDefault ? false : a.isDefault } : a));
      return [...cleaned, { ...record, isDefault: makeDefault }];
    });
    return record;
  }, [user]);

  const removeAddress = useCallback((id) => {
    setAddresses((list) => {
      const target = list.find((a) => a.id === id);
      const next = list.filter((a) => a.id !== id);
      if (target && target.isDefault) {
        const firstOther = next.find((a) => a.email === target.email);
        if (firstOther) return next.map((a) => (a.id === firstOther.id ? { ...a, isDefault: true } : a));
      }
      return next;
    });
  }, []);

  const setDefaultAddress = useCallback((id) => {
    setAddresses((list) => {
      const target = list.find((a) => a.id === id);
      if (!target) return list;
      return list.map((a) => (a.email === target.email ? { ...a, isDefault: a.id === id } : a));
    });
  }, []);

  const value = useMemo(() => {
    const mail = user ? norm(user.email) : null;
    const myOrders = mail ? orders.filter((o) => norm(o.email) === mail) : [];
    const myAddresses = mail ? addresses.filter((a) => a.email === mail) : [];
    return {
      user,
      isLoggedIn: Boolean(user),
      login, loginDemo, register, logout,
      resetEmail, requestReset,
      orders: myOrders,
      allOrders: orders,
      addOrder, getOrder,
      addresses: myAddresses,
      addAddress, removeAddress, setDefaultAddress,
      demoAccount: DEMO_ACCOUNT,
    };
  }, [user, orders, addresses, login, loginDemo, register, logout, resetEmail, requestReset, addOrder, getOrder, addAddress, removeAddress, setDefaultAddress]);

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export const useAccount = () => useContext(AccountContext);
