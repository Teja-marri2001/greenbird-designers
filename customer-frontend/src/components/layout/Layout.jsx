import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from '../common/ScrollToTop';
import FloatingWhatsApp from '../common/FloatingWhatsApp';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-stone-800">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Layout;
