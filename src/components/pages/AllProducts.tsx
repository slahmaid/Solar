import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { Button } from '../ui/Button';
import { Filter, Aperture, Scan, CircleDot, View, Zap, BatteryCharging, Triangle } from 'lucide-react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  badge?: string;
  category: 'camera' | 'accessory';
  icon: React.ElementType;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: 'one',
    name: 'Prumysl One',
    tagline: 'Le Vaisseau Amiral',
    price: '2 999 Dhs',
    badge: 'Meilleure Vente',
    category: 'camera',
    icon: Aperture
  },
  {
    id: 'pro',
    name: 'Prumysl Pro',
    tagline: 'Haute Performance',
    price: '4 999 Dhs',
    badge: 'Nouveau',
    category: 'camera',
    icon: Scan
  },
  {
    id: '360',
    name: 'Prumysl 360',
    tagline: 'Pan-Tilt-Zoom',
    price: '3 999 Dhs',
    category: 'camera',
    icon: CircleDot
  },
  {
    id: 'mini',
    name: 'Prumysl Mini',
    tagline: 'Furtivité Compacte',
    price: '1 999 Dhs',
    category: 'camera',
    icon: View
  },
  {
    id: 'beam', // Corrected ID to match DB
    name: 'Prumysl Beam',
    tagline: 'Lumière de Sécurité',
    price: '2 499 Dhs',
    category: 'accessory',
    icon: Zap
  },
  {
    id: 'solar-max',
    name: 'Panneau Solaire Max',
    tagline: 'Extension de Charge',
    price: '999 Dhs',
    category: 'accessory',
    icon: BatteryCharging
  },
  {
    id: 'link', // Corrected ID to match DB
    name: 'Prumysl Link',
    tagline: 'Système 4G LTE',
    price: '3 499 Dhs',
    badge: 'Premium',
    category: 'camera',
    icon: Triangle
  }
];

// --- Sub-components ---

const ProductCard: React.FC<{ product: Product; index: number; onSelect?: () => void; onOrder?: (name: string) => void }> = ({ product, index, onSelect, onOrder }) => {
  const Icon = product.icon;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-white border border-neutral-200 rounded-3xl overflow-hidden hover:shadow-soft-lift hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col h-full"
      onClick={onSelect}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-20 bg-solar-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm shadow-md">
          {product.badge}
        </div>
      )}

      {/* Image / Visual Area */}
      <div className="relative h-64 bg-neutral-100/50 overflow-hidden flex items-center justify-center group-hover:bg-neutral-100 transition-colors duration-700">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Abstract Technical Shape */}
        <div className="relative z-10 w-32 h-32 md:w-40 md:h-40">
           {/* Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-solar-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
           
           {/* Main Housing */}
           <div className="absolute inset-0 bg-white rounded-2xl border border-neutral-200 shadow-xl flex items-center justify-center group-hover:border-solar-500/30 transition-colors duration-500">
             <Icon size={48} strokeWidth={1} className="text-neutral-600 group-hover:text-solar-600 transition-colors duration-500" />
             
             {/* Tech Decals */}
             <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-neutral-200 rounded-full group-hover:bg-red-500 transition-colors duration-300" />
             <div className="absolute bottom-3 left-3 w-8 h-[2px] bg-neutral-200" />
           </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 md:p-8 flex flex-col flex-grow bg-white relative z-10">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-xl font-medium text-neutral-900 tracking-tight">{product.name}</h3>
            <span className="text-sm font-light text-neutral-500">{product.price}</span>
          </div>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest group-hover:text-solar-600/80 transition-colors">
            {product.tagline}
          </p>
        </div>

        <div className="mt-auto pt-6 border-t border-neutral-100 flex items-center justify-between opacity-60 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest group-hover:text-neutral-600">Voir Spécifications</span>
          <Button 
            variant="secondary" 
            className="!px-4 !py-2 !text-xs !h-auto !min-h-0 relative z-20 hover:!bg-neutral-50"
            onClick={(e) => {
              e.stopPropagation();
              if (onOrder) onOrder(product.name);
            }}
          >
             Précommander
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

interface AllProductsProps {
  onNavigateHome: () => void;
  onProductSelect: (productId: string) => void;
  onOpenOrder?: (productName: string) => void;
}

export const AllProducts: React.FC<AllProductsProps> = ({ onNavigateHome, onProductSelect, onOpenOrder }) => {
  const [filter, setFilter] = useState<'all' | 'camera' | 'accessory'>('all');

  const filteredProducts = PRODUCTS.filter(p => filter === 'all' || p.category === filter);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-solar-100 selection:text-solar-900">
      <Navbar onLogoClick={onNavigateHome} onMenuClick={() => {}} onOpenOrder={() => onOpenOrder && onOpenOrder('Gamme Complète')} />
      
      <main className="pt-32 pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-medium tracking-tighter text-neutral-900">
                La Collection
              </h1>
              <p className="text-neutral-500 font-light max-w-md text-base leading-relaxed">
                Matériel de sécurité de précision. Alimenté par la lumière, connecté par l'intelligence.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="flex items-center gap-2 p-1 bg-neutral-100 rounded-lg border border-neutral-200">
              {(['all', 'camera', 'accessory'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    filter === f 
                      ? 'bg-neutral-900 text-white shadow-lg' 
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  {f === 'all' ? 'Tout' : f === 'camera' ? 'Caméras' : 'Accessoires'}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="min-h-[400px]">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, index) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    index={index}
                    onSelect={() => onProductSelect(product.id)}
                    onOrder={onOpenOrder}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-32 text-neutral-400">
                <Filter size={48} strokeWidth={1} className="mb-4 opacity-50" />
                <p className="text-sm font-medium tracking-widest uppercase">Aucun produit trouvé</p>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};