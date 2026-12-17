import AnnouncementBar from '../../components/layout/AnnouncementBar.jsx';
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import CartDrawer from '../../components/shop/CartDrawer.jsx';

/** The frame shared by every page: announcement bar, header, the page itself, footer (+ cart drawer). */
export default function SiteLayout({ children }) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
    </>
  );
}
