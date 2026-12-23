import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import brand from '../../config/brand.js';
import { footerMenus } from '../../data/navigation/navigation.js';
import styles from './Footer.module.css';

// Link column: always open on tablet/desktop; a tap-to-open list on mobile.
function LinkColumn({ title, links }) {
  const [open, setOpen] = useState(() => !window.matchMedia('(max-width: 767px)').matches);
  return (
    <details className={styles.col} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className={styles.title}>
        {title}
        <ChevronDown size={16} strokeWidth={1.5} className={styles.chev} aria-hidden />
      </summary>
      <ul className={styles.list}>
        {links.map((l) => <li key={l.label}><Link to={l.href}>{l.label}</Link></li>)}
      </ul>
    </details>
  );
}

export default function Footer() {
  const c = brand.contact;
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.contact}>
          <h2 className={styles.title}>Contact Us</h2>
          <p>Company name: {c.companyName}<br />Address: {c.address}</p>
          <p>Office Time: {c.officeHours}</p>
          <p>Customer care: <a href={`tel:${c.phone.replace(/\s/g, '')}`} className={styles.u}>{c.phone}</a> ({c.phoneHours})</p>
          <p><Link to="/pages/return" className={styles.u}>Return Or Exchange</Link></p>
          <p>Email: <a href={`mailto:${c.email}`} className={styles.u}>{c.email}</a></p>
        </div>
        <LinkColumn title="Quick Links" links={footerMenus.about} />
        <LinkColumn title="Help" links={footerMenus.help} />
      </div>
      {/* Mobile only (hidden from 768px up); decorative, as the copyright line already names the brand */}
      <div className={`container ${styles.brand}`} aria-hidden>
        <div className={styles.brandBox}><span className={styles.brandName}>{brand.name}</span></div>
      </div>
      <div className={`container ${styles.bottom}`}>
        © {brand.copyrightYear} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
