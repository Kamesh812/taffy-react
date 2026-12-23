import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLockBody } from '../../hooks/useLockBody.js';
import styles from './SideDrawer.module.css';

/**
 * Accessible side drawer (cart drawer, filter drawer): overlay + panel.
 * Only rendered while open (and for the short slide-out after closing), so closed drawers never add hidden content to the page.
 * Escape or clicking the overlay closes it; focus moves to the close button on open.
 */
export default function SideDrawer({
  open, onClose, side = 'right', title, titleId = 'drawer-title', children, footer, className = '', bodyClassName = '',
}) {
  const closeRef = useRef(null);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  const closing = mounted && !open;
  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return (
    <>
      <div className={`${styles.overlay} ${closing ? styles.closing : ''}`} onClick={onClose} aria-hidden />
      <aside
        className={`${styles.panel} ${side === 'left' ? styles.left : styles.right} ${closing ? styles.closing : ''} ${className}`}
        inert={closing || undefined}
        onAnimationEnd={(e) => { if (closing && e.target === e.currentTarget) setMounted(false); }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.head}>
          <h2 id={titleId} className={styles.title}>{title}</h2>
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
        <div className={`${styles.body} ${bodyClassName}`}>{children}</div>
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </aside>
    </>
  );
}
