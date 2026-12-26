import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Tiles from './Tiles';
import Contact from './Contact';
import Footer from './Footer';
import CookieBanner from './CookieBanner';

export default function Layout() {
  const { pathname } = useLocation();

  // Every page starts with its own title, so always open it from the top.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <Header />
      <Outlet />
      <Tiles />
      <Contact />
      <Footer />
      <CookieBanner />
    </>
  );
}
