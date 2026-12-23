import { Link } from 'react-router-dom';
import { products } from '../../data/products/products.js';
import Img from '../media/Img.jsx';
import { revealGroup } from '../../lib/reveal.js';
import styles from './WardrobeRail.module.css';

// Two rails of three: the most popular girls' and boys' styles, alternating.
const top = (gender) => products.filter((p) => p.gender === gender).sort((a, b) => b.popularity - a.popularity).slice(0, 3);
const [girls, boys] = [top('girls'), top('boys')];
const RAILS = [[girls[0], boys[0], girls[1]], [boys[1], girls[2], boys[2]]].map((r) => r.filter(Boolean));

/**
 * Fills the open space beside the "Too Cool for School" photo (tablet/desktop): product photos on
 * hangers, swinging gently from two clothes rails. Each one links to its product.
 */
export default function WardrobeRail() {
  return (
    <div className={styles.rack}>
      {RAILS.map((rail) => (
        <ul key={rail[0].handle} ref={revealGroup} className={styles.rail} aria-label="Styles on the rail">
          {rail.map((p) => (
            <li key={p.handle} className={styles.item}>
              <Link to={`/products/${p.handle}`} className={styles.hanger} aria-label={p.title}>
                <svg className={styles.hook} viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M44 7a6 6 0 1 1 9 5.2c-2 1.2-3 2.400-3 4.800v2L3 39h94L50 19" />
                </svg>
                <span className={styles.photo}><Img src={p.images[0]} alt="" sizes="14vw" maxWidth={640} /></span>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
