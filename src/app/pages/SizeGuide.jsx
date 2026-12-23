import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ruler } from 'lucide-react';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import { sizeGuide } from '../../data/content/info.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './SizeGuide.module.css';

const TIPS = [
  'Measure over light clothing, keeping the tape snug but not tight.',
  'Chest: measure around the fullest part of the chest, under the arms.',
  'Waist: measure around the natural waistline, usually just above the belly button.',
  'Height: stand straight against a wall without shoes and measure from the floor to the top of the head.',
];

export default function SizeGuide() {
  usePageTitle('Size Guide');
  const [tab, setTab] = useState('girls');
  const rows = sizeGuide[tab];

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Size Guide' }]} />

      <header ref={revealGroup} className={styles.head}>
        <span className={styles.icon} aria-hidden><Ruler size={26} strokeWidth={1.5} /></span>
        <h1 className={styles.title}>Size Guide</h1>
        <p className={styles.intro}>{sizeGuide.intro}</p>
      </header>

      <section ref={reveal} className={styles.card} aria-labelledby="size-chart-title">
        <div className={styles.cardHead}>
          <h2 id="size-chart-title" className={styles.cardTitle}>Body measurement chart</h2>
          <div className={styles.tabs} role="tablist" aria-label="Choose chart">
            {['girls', 'boys'].map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                id={`size-tab-${g}`}
                aria-selected={tab === g}
                aria-controls="size-panel"
                className={`${styles.tab} ${tab === g ? styles.tabOn : ''}`}
                onClick={() => setTab(g)}
              >
                {g === 'girls' ? 'Girls' : 'Boys'}
              </button>
            ))}
          </div>
        </div>

        <div id="size-panel" role="tabpanel" aria-labelledby={`size-tab-${tab}`} className={styles.tableWrap} tabIndex={0}>
          <table className={styles.table}>
            <caption className="visually-hidden">{tab === 'girls' ? 'Girls' : 'Boys'} size chart by age group</caption>
            <thead>
              <tr>
                {sizeGuide.columns.map((c) => <th key={c} scope="col">{c}</th>)}
              </tr>
            </thead>
            <tbody key={tab} className={styles.rows}>
              {rows.map((r) => (
                <tr key={r.age}>
                  <th scope="row">{r.age}</th>
                  <td>{r.chest}</td>
                  <td>{r.waist}</td>
                  <td>{r.height}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={styles.note}>{sizeGuide.note}</p>
      </section>

      <section ref={reveal} className={styles.tips} aria-labelledby="measure-title">
        <h2 id="measure-title" className={styles.tipsTitle}>How to measure</h2>
        <ol className={styles.tipList}>
          {TIPS.map((t) => <li key={t}>{t}</li>)}
        </ol>
        <p className={styles.help}>
          Between sizes or unsure? <Link to="/pages/contact" className={styles.link}>Contact us</Link> and we&apos;ll help you pick, or read our{' '}
          <Link to="/pages/return-and-exchange-policy" className={styles.link}>Return &amp; Exchange Policy</Link> for size exchanges.
        </p>
      </section>
    </div>
  );
}
