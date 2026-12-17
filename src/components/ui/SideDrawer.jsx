import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLockBody } from '../../hooks/useLockBody.js';
import styles from './SideDrawer.module.css';

/**
 * Accessible side drawer (cart drawer, filter drawer): overlay + panel.
 * Only rendered while open, so closed drawers never add hidden content to the page.
 * Escape or clicking the overlay closes it; focus moves to the close button on open.
 */
export default function SideDrawer({
  open, onClose, side = 'right', title, titleId = 'drawer-title', children, footer, className = '', bodyClassName = '',
}) {
  const closeRef = useRef(null);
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

  if (!open) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden />
      <aside
        className={`${styles.panel} ${side === 'left' ? styles.left : styles.right} ${className}`}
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
