import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import { about } from '../../data/content/info.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './About.module.css';

export default function About() {
  usePageTitle(about.title);
  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: about.title }]} />
      <article className={styles.article}>
        <h1 ref={reveal} className={styles.title}>{about.title}</h1>
        <div ref={revealGroup} className={styles.intro}>
          {about.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
        {about.sections.map((s) => (
          <section ref={reveal} key={s.heading} className={styles.section}>
            <h2 className={styles.heading}>{s.heading}</h2>
            {s.paragraphs.map((p) => <p key={p.slice(0, 24)} className={styles.para}>{p}</p>)}
          </section>
        ))}
        <div ref={reveal} className={styles.cta}>
          <p>Want to see what we&apos;ve been working on?</p>
          <Button to="/collections/new-arrivals">Shop new arrivals</Button>
          <Button to="/pages/contact" variant="outline">Get in touch</Button>
        </div>
      </article>
    </div>
  );
}
