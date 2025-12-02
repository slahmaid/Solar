import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Specs } from './components/sections/Specs';
import { Catalog } from './components/sections/Catalog';
import { Reviews } from './components/sections/Reviews';
import { FAQ } from './components/sections/FAQ';
import { InTheBox } from './components/sections/InTheBox';
import { Footer } from './components/layout/Footer';
import { StickyMobileCTA } from './components/layout/StickyMobileCTA';
import { ProductPage } from './components/pages/ProductPage';
import { AllProducts } from './components/pages/AllProducts';
import { FeaturesPage } from './components/pages/FeaturesPage';
import { OrderModal } from './components/ui/OrderModal';
import { WhatsAppWidget } from './components/ui/WhatsAppWidget';

type ViewState = 'landing' | 'collection' | 'product' | 'features';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [orderProductName, setOrderProductName] = useState('Système de Sécurité Prumysl');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleOpenOrder = (productName: string = 'Système de Sécurité Prumysl') => {
    setOrderProductName(productName);
    setIsOrderOpen(true);
  };

  if (currentView === 'features') {
    return (
      <>
        <FeaturesPage 
          onNavigateHome={() => setCurrentView('landing')} 
          onOpenOrder={() => handleOpenOrder('Prumysl One')}
        />
        <OrderModal 
          isOpen={isOrderOpen} 
          onClose={() => setIsOrderOpen(false)} 
          productName={orderProductName}
        />
        <WhatsAppWidget />
      </>
    );
  }

  if (currentView === 'collection') {
    return (
      <>
        <AllProducts 
          onNavigateHome={() => setCurrentView('landing')} 
          onProductSelect={() => setCurrentView('product')}
          onOpenOrder={handleOpenOrder}
        />
        <OrderModal 
          isOpen={isOrderOpen} 
          onClose={() => setIsOrderOpen(false)} 
          productName={orderProductName}
        />
        <WhatsAppWidget />
      </>
    );
  }

  if (currentView === 'product') {
    return (
      <>
        <ProductPage 
          onNavigateHome={() => setCurrentView('landing')} 
          onOpenOrder={handleOpenOrder}
        />
        <OrderModal 
          isOpen={isOrderOpen} 
          onClose={() => setIsOrderOpen(false)} 
          productName={orderProductName}
        />
        <WhatsAppWidget />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden pb-20 md:pb-0 relative">
      <Navbar 
        onLogoClick={() => setCurrentView('landing')} 
        onMenuClick={(link) => {
          if (link === 'pre-order') handleOpenOrder();
          if (link === 'shop') setCurrentView('collection');
          if (link === 'features') setCurrentView('features');
        }}
        onOpenOrder={() => handleOpenOrder()}
      />
      <main className="w-full">
        <Hero onOpenCheckout={() => handleOpenOrder('Prumysl One (Offre Hero)')} />
        <Features />
        <Specs />
        <Catalog 
          onProductSelect={() => setCurrentView('product')} 
          onViewCollection={() => setCurrentView('collection')}
        />
        <Reviews />
        <FAQ />
        <InTheBox />
      </main>
      <Footer />
      
      {/* Sticky Mobile Elements Stack */}
      <StickyMobileCTA onOpenOrder={() => handleOpenOrder('Prumysl One')} />
      <WhatsAppWidget />
      
      <OrderModal 
        isOpen={isOrderOpen} 
        onClose={() => setIsOrderOpen(false)} 
        productName={orderProductName}
      />
    </div>
  );
};

export default App;
