import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { mainMenu } from '../../data/navigation/navigation.js';
import { useLockBody } from '../../hooks/useLockBody.js';
import styles from './MobileDrawer.module.css';

// Full-width drawer from the left (reference: 0.25s opacity + transform). Items with children expand in place.
export default function MobileDrawer({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const closeRef = useRef(null);
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = mainMenu.filter((i) => i.label !== 'Login');
  const login = mainMenu.find((i) => i.label === 'Login');

  return (
    <>
      <div className={`${styles.overlay} ${open ? styles.show : ''}`} onClick={onClose} aria-hidden />
      <nav className={`${styles.drawer} ${open ? styles.open : ''}`} aria-label="Mobile" aria-hidden={!open} inert={!open || undefined}>
        <div className={styles.top}>
          <button ref={closeRef} className={styles.close} onClick={onClose} aria-label="Close menu">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
        <ul className={styles.menu}>
          {items.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    className={styles.link}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown size={18} strokeWidth={1.5} className={expanded === item.label ? styles.rot : ''} aria-hidden />
                  </button>
                  {expanded === item.label && (
                    <ul className={styles.sub}>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.href} className={styles.subLink} onClick={onClose}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link to={item.href} className={styles.link} onClick={onClose}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          <Link to={login.href} className="text-button" onClick={onClose}>{login.label}</Link>
        </div>
      </nav>
    </>
  );
}
