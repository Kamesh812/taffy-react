import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import { policies, POLICY_NOTE } from '../../data/content/info.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import NotFound from './NotFound.jsx';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Policy.module.css';

const ORDER = ['shipping', 'returns', 'privacy', 'terms'];

/** Policy page for shipping / returns / privacy / terms (copy lives in src/data/content/info.js). */
export default function Policy({ policyKey }) {
  const policy = policies[policyKey];
  usePageTitle(policy ? policy.title : 'Policy not found');

  if (!policy) return <NotFound />;

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: policy.title }]} />

      <article className={styles.article}>
        <header ref={revealGroup} className={styles.head}>
          <h1 className={styles.title}>{policy.title}</h1>
          <p className={styles.intro}>{policy.intro}</p>
        </header>

        <p ref={reveal} className={styles.note} role="note">{POLICY_NOTE}</p>

        <nav ref={reveal} className={styles.toc} aria-label="On this page">
          <p className={styles.tocTitle}>On this page</p>
          <ol>
            {policy.sections.map((s, i) => (
              <li key={s.heading}><a href={`#section-${i}`}>{s.heading}</a></li>
            ))}
          </ol>
        </nav>

        <div className={styles.body}>
          {policy.sections.map((s, i) => (
            <section ref={reveal} key={s.heading} id={`section-${i}`} className={styles.section}>
              <h2 className={styles.heading}>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p.slice(0, 32)} className={styles.para}>{p}</p>)}
              {s.list && (
                <ul className={styles.list}>
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.link && <p className={styles.para}><Link to={s.link.to} className={styles.link}>{s.link.label}</Link></p>}
            </section>
          ))}
        </div>

        <footer ref={reveal} className={styles.foot}>
          <p className={styles.otherTitle}>Other policies</p>
          <ul className={styles.other}>
            {ORDER.filter((k) => k !== policyKey).map((k) => (
              <li key={k}><Link to={`/pages/${policies[k].slug}`}>{policies[k].title}</Link></li>
            ))}
            <li><Link to="/pages/faq">Frequently Asked Questions</Link></li>
            <li><Link to="/pages/contact">Contact Us</Link></li>
          </ul>
        </footer>
      </article>
    </div>
  );
}
