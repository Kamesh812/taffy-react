import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products } from '../../data/products/products.js';
import { formatPrice } from '../../utils/format.js';
import { useLockBody } from '../../hooks/useLockBody.js';
import Img from '../media/Img.jsx';
import styles from './SearchOverlay.module.css';

// Search panel that drops from the top. Shows up to 6 instant matches; Enter opens the full results page.
export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const input = useRef(null);
  const navigate = useNavigate();
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return products.filter((p) => terms.every((t) => p.title.toLowerCase().includes(t))).slice(0, 6);
  }, [q]);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <>
      <div className={`${styles.overlay} ${open ? styles.show : ''}`} onClick={onClose} aria-hidden />
      <div className={`${styles.panel} ${open ? styles.open : ''}`} role="dialog" aria-modal="true" aria-label="Search" inert={!open || undefined}>
        <form className={styles.form} onSubmit={submit} role="search">
          <Search size={20} strokeWidth={1.5} aria-hidden />
          <input ref={input} className={styles.input} type="search" placeholder="Search our store" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close search">
            <X size={22} strokeWidth={1.5} />
          </button>
        </form>
        {q.trim() && (
          <div className={styles.results}>
            {results.length ? (
              <ul>
                {results.map((p) => (
                  <li key={p.handle}>
                    <Link to={`/products/${p.handle}`} className={styles.result} onClick={onClose}>
                      <Img src={p.images[0]} sizes="48px" maxWidth={320} />
                      <span className={styles.rTitle}>{p.title}</span>
                      <span className={styles.rPrice}>{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>No products found for “{q.trim()}”.</p>
            )}
            <button type="button" className="text-button" onClick={submit}>View all results</button>
          </div>
        )}
      </div>
    </>
  );
}
