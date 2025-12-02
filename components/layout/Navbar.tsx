import React, { useState, useEffect } from 'react';
import { Mail, Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface NavbarProps {
  onLogoClick?: () => void;
  onMenuClick?: (link: string) => void;
  onOpenOrder?: () => void;
  onContactClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogoClick, onMenuClick, onOpenOrder, onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
        when: "afterChildren",
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onLogoClick) onLogoClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (link: string) => {
    if (onMenuClick) onMenuClick(link);
    setIsMobileMenuOpen(false);
  };

  const handleContact = () => {
    if (onContactClick) {
      onContactClick();
    } else {
      const footer = document.querySelector('footer');
      if (footer) footer.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleOrder = () => {
    if (onOpenOrder) onOpenOrder();
    setIsMobileMenuOpen(false);
  }

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/85 backdrop-blur-xl border-neutral-200 py-3 md:py-4 shadow-sm' 
            : 'bg-transparent border-transparent py-4 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 group cursor-pointer z-50 min-h-[44px]"
            onClick={handleLogoClick}
          >
            <div className="w-8 h-8 bg-solar-500 rounded-sm rotate-45 group-hover:rotate-0 transition-transform duration-500 ease-out flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="ml-2 text-lg md:text-xl font-bold tracking-[0.2em] transition-colors text-neutral-900">
              PRUMYSL
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => handleLinkClick('features')} className="text-xs font-medium text-neutral-500 hover:text-solar-600 tracking-widest uppercase transition-colors">Fonctionnalités</button>
            <a href="#specs" className="text-xs font-medium text-neutral-500 hover:text-solar-600 tracking-widest uppercase transition-colors">Technologie</a>
            <button onClick={() => handleLinkClick('shop')} className="text-xs font-medium text-neutral-500 hover:text-solar-600 tracking-widest uppercase transition-colors">Boutique</button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-neutral-900 hover:text-solar-500 transition-colors" onClick={handleContact}>
              <Mail className="w-5 h-5" />
            </button>
            <Button 
              variant="primary" 
              className="!px-6 !py-2 !text-xs !uppercase !tracking-widest"
              onClick={handleOrder}
            >
              Commander
            </Button>
          </div>

          {/* Mobile Toggle Button (Large Touch Target) */}
          <button 
            className="md:hidden text-neutral-900 z-50 relative p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-50 md:hidden bg-white/98 backdrop-blur-xl flex flex-col"
          >
            {/* Header (Close Button) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 min-h-[80px]">
              <span className="text-sm font-bold tracking-widest text-neutral-400 uppercase">Menu</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-neutral-900 p-2 hover:text-solar-500 transition-colors rounded-full border border-neutral-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Fermer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-8 pb-20 px-6">
              <motion.button 
                variants={linkVariants}
                className="text-3xl font-medium tracking-tight text-neutral-900 active:text-solar-500 transition-colors w-full text-center py-2"
                onClick={() => handleLinkClick('features')}
              >
                Fonctionnalités
              </motion.button>
              <motion.a 
                href="#specs" 
                variants={linkVariants}
                className="text-3xl font-medium tracking-tight text-neutral-900 active:text-solar-500 transition-colors w-full text-center py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Technologie
              </motion.a>
              <motion.button 
                variants={linkVariants}
                className="text-3xl font-medium tracking-tight text-neutral-900 active:text-solar-500 transition-colors w-full text-center py-2"
                onClick={() => handleLinkClick('shop')}
              >
                Boutique
              </motion.button>
              
              <div className="w-12 h-[1px] bg-neutral-200 my-2" />

              <motion.button 
                 variants={linkVariants}
                 className="text-xl font-normal text-neutral-500 active:text-neutral-900 transition-colors w-full text-center py-2"
                 onClick={handleContact}
              >
                Contact & Support
              </motion.button>
              
              <motion.div variants={linkVariants} className="pt-6 w-full max-w-xs">
                 <Button variant="primary" className="w-full !text-base !py-4 shadow-xl" onClick={handleOrder}>
                   Commander Maintenant
                 </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
