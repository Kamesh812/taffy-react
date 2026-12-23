import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Accordion from '../../components/ui/Accordion.jsx';
import { faq } from '../../data/content/info.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Faq.module.css';

function Answer({ item }) {
  return (
    <>
      <p>{item.a}{item.link ? ' ' : ''}{item.link && <Link to={item.link.to} className={styles.link}>{item.link.label}</Link>}{item.after ? ` ${item.after}` : ''}</p>
      {item.list && (
        <ul className={styles.list}>
          {item.list.map((li) => <li key={li}>{li}</li>)}
        </ul>
      )}
    </>
  );
}

export default function Faq() {
  usePageTitle('Frequently Asked Questions');
  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Frequently Asked Questions' }]} />

      <header ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <p className={styles.intro}>Everything you need to know about ordering, shipping, returns and more. Can&apos;t find your answer? <Link to="/pages/contact" className={styles.link}>Get in touch</Link>.</p>
      </header>

      <nav ref={reveal} className={styles.jump} aria-label="FAQ topics">
        <ul>
          {faq.map((group, i) => (
            <li key={group.heading}><a href={`#faq-${i}`}>{group.heading}</a></li>
          ))}
        </ul>
      </nav>

      <div className={styles.groups}>
        {faq.map((group, i) => (
          <section ref={reveal} key={group.heading} id={`faq-${i}`} className={styles.group} aria-labelledby={`faq-heading-${i}`}>
            <h2 id={`faq-heading-${i}`} className={styles.groupTitle}>{group.heading}</h2>
            <div className={styles.items}>
              {group.items.map((item, j) => (
                <Accordion key={item.q} id={`faq-${i}-${j}`} title={item.q} defaultOpen={i === 0 && j === 0} headingLevel={3}>
                  <Answer item={item} />
                </Accordion>
              ))}
            </div>
          </section>
        ))}
      </div>

      <aside ref={reveal} className={styles.help} aria-label="More help">
        <h2>Still need help?</h2>
        <p>Our support team is happy to answer anything not covered here.</p>
        <ul>
          <li><Link to="/pages/contact">Contact us</Link></li>
          <li><Link to="/pages/shipping-policy">Shipping Policy</Link></li>
          <li><Link to="/pages/return-and-exchange-policy">Return &amp; Exchange Policy</Link></li>
          <li><Link to="/pages/return">Start a return or exchange</Link></li>
        </ul>
      </aside>
    </div>
  );
}
