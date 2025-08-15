import React from 'react';
import Header from './Header';
import Footer from './Footer';
import ParticleSystem from '@/components/common/ParticleSystem';
import ScrollToTop from '@/components/common/ScrollToTop';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      {/* Background Particle System */}
      <ParticleSystem />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default Layout;
