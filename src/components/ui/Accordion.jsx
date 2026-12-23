import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import styles from './Accordion.module.css';

/**
 * Accordion item: a button that shows/hides its panel (plus/minus icon on the right).
 * Works uncontrolled (`defaultOpen`) or controlled (`open` + `onToggle`).
 */
export default function Accordion({
  title, children, defaultOpen = false, open: controlledOpen, onToggle, id, headingLevel = 3, className = '',
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const [toggled, setToggled] = useState(false); // no animation for items that start open
  const autoId = useId();
  const isOpen = controlledOpen === undefined ? uncontrolled : controlledOpen;
  const rootId = id || `acc-${autoId.replace(/:/g, '')}`;
  const panelId = `${rootId}-panel`;
  const buttonId = `${rootId}-button`;
  const Heading = headingLevel === 4 ? 'h4' : headingLevel === 2 ? 'h2' : 'h3';

  const toggle = () => {
    setToggled(true);
    if (onToggle) onToggle(!isOpen);
    if (controlledOpen === undefined) setUncontrolled((o) => !o);
  };

  return (
    <div id={id} className={`${styles.item} ${isOpen ? styles.open : ''} ${toggled ? styles.toggled : ''} ${className}`}>
      <Heading className={styles.heading}>
        <button type="button" id={buttonId} className={styles.trigger} aria-expanded={isOpen} aria-controls={panelId} onClick={toggle}>
          <span>{title}</span>
          <span className={styles.icon} aria-hidden>{isOpen ? <Minus size={18} strokeWidth={1.5} /> : <Plus size={18} strokeWidth={1.5} />}</span>
        </button>
      </Heading>
      <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.panel} hidden={!isOpen}>
        <div className={styles.inner}>{children}</div>
      </div>
    </div>
  );
}
