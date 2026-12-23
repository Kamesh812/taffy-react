import { useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteLayout from './layout/SiteLayout.jsx';
import RequireAuth from './RequireAuth.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';
import CollectionsIndex from './pages/CollectionsIndex.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Search from './pages/Search.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import AccountLayout from './pages/AccountLayout.jsx';
import Account from './pages/Account.jsx';
import Orders from './pages/Orders.jsx';
import OrderDetail from './pages/OrderDetail.jsx';
import Addresses from './pages/Addresses.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Faq from './pages/Faq.jsx';
import Policy from './pages/Policy.jsx';
import SizeGuide from './pages/SizeGuide.jsx';
import Sitemap from './pages/Sitemap.jsx';
import Blogs from './pages/Blogs.jsx';
import ReturnPortal from './pages/ReturnPortal.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Short fade when the page changes (opacity only, so fixed bars inside pages keep their position).
function PageFade() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    if (previous.current === pathname) return undefined;
    previous.current = pathname;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const fade = document.getElementById('main')?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
    return () => fade?.cancel();
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <PageFade />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Shop */}
          <Route path="/collections" element={<CollectionsIndex />} />
          <Route path="/collections/:handle" element={<Collection />} />
          <Route path="/products/:handle" element={<Product />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:id" element={<OrderConfirmation />} />

          {/* Auth (demo, localStorage only) */}
          <Route path="/account/login" element={<Login />} />
          <Route path="/account/register" element={<Register />} />
          <Route path="/account/forgot" element={<ForgotPassword />} />

          {/* Account (demo) */}
          <Route
            path="/account"
            element={(
              <RequireAuth>
                <AccountLayout />
              </RequireAuth>
            )}
          >
            <Route index element={<Account />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="addresses" element={<Addresses />} />
          </Route>

          {/* Information pages */}
          <Route path="/pages/about-us" element={<About />} />
          <Route path="/pages/about" element={<About />} />
          <Route path="/pages/contact" element={<Contact />} />
          <Route path="/pages/faq" element={<Faq />} />
          <Route path="/pages/frequently-asked-questions" element={<Faq />} />
          <Route path="/pages/size-guide" element={<SizeGuide />} />
          <Route path="/pages/sitemap" element={<Sitemap />} />
          <Route path="/pages/blogs" element={<Blogs />} />
          <Route path="/pages/return" element={<ReturnPortal />} />
          <Route path="/pages/shipping-policy" element={<Policy policyKey="shipping" />} />
          <Route path="/pages/return-and-exchange-policy" element={<Policy policyKey="returns" />} />
          <Route path="/pages/privacy-policy" element={<Policy policyKey="privacy" />} />
          <Route path="/pages/terms-and-conditions" element={<Policy policyKey="terms" />} />
          <Route path="/pages/terms-and-conditions-page" element={<Policy policyKey="terms" />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteLayout>
    </>
  );
}
