import { Outlet } from 'react-router-dom';

import Footer from '../../components/Footer';
import Header from '../../components/Header';

import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className='main-layout'>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
