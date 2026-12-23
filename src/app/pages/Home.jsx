import Hero from '../../components/sections/Hero.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import ProductCarousel from '../../components/sections/ProductCarousel.jsx';
import CollectionTiles from '../../components/sections/CollectionTiles.jsx';
import ScrollingText from '../../components/sections/ScrollingText.jsx';
import FullBanner from '../../components/sections/FullBanner.jsx';
import ImagePanel from '../../components/sections/ImagePanel.jsx';
import TrustBadges from '../../components/sections/TrustBadges.jsx';
import Reviews from '../../components/sections/Reviews.jsx';
import Community from '../../components/sections/Community.jsx';
import { productsInCollection } from '../../data/products/products.js';
import { carousels, girls, boys, scrollingText, trending, wardrobe } from '../../data/content/home.js';
import styles from './Home.module.css';

function CarouselSection({ config }) {
  return (
    <section className={`section ${styles.carousel}`} data-section={config.collection}>
      <SectionHeader heading={config.heading} subheading={config.subheading} link={config.link} />
      <ProductCarousel products={productsInCollection(config.collection)} label={config.heading} />
    </section>
  );
}

// Homepage: the reference's 17 blocks in the same order (announcement, header and footer live in App).
export default function Home() {
  return (
    <>
      <Hero />
      <CarouselSection config={carousels.mainCharacter} />
      <CarouselSection config={carousels.tooCool} />
      <CarouselSection config={carousels.bigStyle} />
      <CollectionTiles heading={girls.heading} tiles={girls.tiles} variant="six" />
      <CollectionTiles heading={boys.heading} tiles={boys.tiles} variant="four" />
      <ScrollingText text={scrollingText} />
      <FullBanner />
      <CollectionTiles heading={trending.heading} tiles={trending.tiles} variant="portrait" />
      <ImagePanel />
      <CollectionTiles heading={wardrobe.heading} subheading={wardrobe.subheading} tiles={wardrobe.tiles} variant="portraitSwipe" afterPanel />
      <TrustBadges />
      <Reviews />
      <Community />
    </>
  );
}
