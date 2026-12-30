import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Footer from '../../components/Footer';
import Header from '../../components/Header';

import './MainLayout.css';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='main-layout'>
      {/* The key closes the mobile menu when the page changes */}
      <Header key={pathname} />
      <main className='main-content'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
