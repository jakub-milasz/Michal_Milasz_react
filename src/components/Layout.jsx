import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Tiles from './Tiles';
import Contact from './Contact';
import CookieBanner from './CookieBanner';

export default function Layout() {
  const { pathname } = useLocation();

  // On the home page start at the top; on subpages scroll past the hero to the content.
  useEffect(() => {
    if (pathname === '/') {
      window.scrollTo({ top: 0 });
    } else {
      document.querySelector('main')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [pathname]);

  return (
    <>
      <Header />
      <Outlet />
      <Tiles />
      <Contact />
      <CookieBanner />
    </>
  );
}
