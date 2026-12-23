import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import Button from '../../components/ui/Button.jsx';
import Img from '../../components/media/Img.jsx';
import { blogs } from '../../data/content/info.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { reveal, revealGroup } from '../../lib/reveal.js';
import styles from './Blogs.module.css';

export default function Blogs() {
  usePageTitle('Blogs');
  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blogs' }]} />

      <header ref={revealGroup} className={styles.head}>
        <h1 className={styles.title}>Blogs</h1>
        <p className={styles.intro}>{blogs.intro}</p>
      </header>

      <p ref={reveal} className={styles.note} role="note">Preview only — articles are not published yet. These cards show the planned journal layout.</p>

      <ul className={styles.grid}>
        {blogs.posts.map((post) => (
          <li ref={reveal} key={post.title} className={styles.card}>
            <div className={styles.media}>
              <Img src={post.image} alt="" ratio={[4, 3]} sizes="(min-width: 900px) 30vw, (min-width: 600px) 45vw, 92vw" maxWidth={1080} />
              <span className={styles.tag}>{post.tag}</span>
            </div>
            <div className={styles.body}>
              <p className={styles.date}>{post.date}</p>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <span className={styles.soon} aria-disabled="true">Article coming soon</span>
            </div>
          </li>
        ))}
      </ul>

      <div ref={reveal} className={styles.cta}>
        <p>In the meantime, explore what&apos;s new in store.</p>
        <Button to="/collections/new-arrivals">Shop new arrivals</Button>
      </div>
    </div>
  );
}
