import { Link } from 'react-router-dom';
import styles from './SectionHeader.module.css';

// Centred Poppins heading, optional one-line subheading, optional underlined text button.
export default function SectionHeader({ heading, subheading, link }) {
  return (
    <div className={styles.header}>
      <h2 className="h-section">{heading}</h2>
      {subheading && <p className={styles.sub}>{subheading}</p>}
      {link && (
        <div className={styles.link}>
          <Link to={link.href} className="text-button">{link.label}</Link>
        </div>
      )}
    </div>
  );
}
