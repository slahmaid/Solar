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
  
  // STATE: Track the specific product ID selected by the user
  const [selectedProductId, setSelectedProductId] = useState<string>('one');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedProductId]);

  const handleOpenOrder = (productName: string = 'Système de Sécurité Prumysl') => {
    setOrderProductName(productName);
    setIsOrderOpen(true);
  };

  // CONTROLLER: Updates ID and switches view
  const handleProductSelect = (id: string) => {
    console.log("Navigating to product:", id);
    setSelectedProductId(id);
    setCurrentView('product');
  };

  // --- VIEW ROUTING ---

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
          onProductSelect={handleProductSelect} // Pass the controller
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
          productId={selectedProductId} // Pass the state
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

  // --- LANDING PAGE VIEW ---

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden pb-32 md:pb-0 relative selection:bg-solar-100 selection:text-solar-900">
      <Navbar 
        onLogoClick={() => setCurrentView('landing')} 
        onMenuClick={(link) => {
          if (link === 'pre-order') handleOpenOrder();
          if (link === 'shop') setCurrentView('collection');
          if (link === 'features') setCurrentView('features');
        }}
        onOpenOrder={() => handleOpenOrder()}
        onContactClick={() => {
           const footer = document.querySelector('footer');
           if (footer) footer.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      <main className="w-full">
        <Hero onOpenCheckout={() => handleOpenOrder('Prumysl One (Offre Hero)')} />
        <Features />
        <Specs />
        {/* Pass the controller to Catalog */}
        <Catalog 
          onProductSelect={handleProductSelect} 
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