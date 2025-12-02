import React from 'react';
import { Button } from '../ui/Button';
import { ArrowUpRight, Aperture, ScanEye, Orbit, Signal, Lightbulb, Minimize, ArrowRight, ChevronRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  specs: string[];
  icon: React.ElementType;
}

const products: Product[] = [
  {
    id: 'one',
    name: "Prumysl One",
    tagline: "Le Vaisseau Amiral",
    price: "2 999 Dhs",
    specs: ["Vision 4K HDR", "Solaire Infini", "Sentinelle IA"],
    icon: Aperture
  },
  {
    id: 'pro',
    name: "Prumysl Pro",
    tagline: "Clarté Ultime",
    price: "4 999 Dhs",
    specs: ["Double Objectif 8K", "Coffre Local 2TB", "Face ID"],
    icon: ScanEye
  },
  {
    id: '360',
    name: "Prumysl 360",
    tagline: "Couverture Totale",
    price: "3 999 Dhs",
    specs: ["PTZ 360°", "Suivi Auto", "Dissuasion Active"],
    icon: Orbit
  },
  {
    id: 'link',
    name: "Prumysl Link",
    tagline: "Partout Avec Vous",
    price: "3 499 Dhs",
    specs: ["4G LTE Global", "Traceur GPS", "Aile Solaire"],
    icon: Signal
  },
  {
    id: 'beam',
    name: "Prumysl Beam",
    tagline: "Lumière Nocturne",
    price: "2 499 Dhs",
    specs: ["Projecteur 2000lm", "Nuit Couleur", "Sirène 110dB"],
    icon: Lightbulb
  },
  {
    id: 'mini',
    name: "Prumysl Mini",
    tagline: "Unité Furtive",
    price: "1 999 Dhs",
    specs: ["Format Compact", "Dissimulable", "Magnétique"],
    icon: Minimize
  }
];

interface CatalogProps {
  onProductSelect?: (productId: string) => void;
  onViewCollection?: () => void;
}

const ProductCard: React.FC<{ product: Product; onSelect?: () => void }> = ({ product, onSelect }) => {
  const Icon = product.icon;

  return (
    <div 
      className="group relative bg-white rounded-3xl border border-neutral-200 overflow-hidden flex flex-col h-full min-w-[85vw] md:min-w-0 snap-center md:snap-align-none mr-4 md:mr-0 last:mr-0 transition-all duration-300 active:scale-95 md:active:scale-100"
      onClick={onSelect}
    >
      
      {/* Schematic Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Visual Header */}
      <div className="relative h-48 md:h-56 flex items-center justify-center border-b border-neutral-100 bg-neutral-50/50 group-hover:bg-neutral-50 transition-colors duration-500">
        
        {/* Glowing Backdrop */}
        <div className="absolute w-24 h-24 bg-solar-400/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Technical Icon Representation */}
        <div className="relative z-10 w-20 h-20 rounded-full border border-neutral-200 bg-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-solar-500/30 transition-all duration-500">
          <Icon size={32} strokeWidth={1} className="text-neutral-400 group-hover:text-solar-600 transition-colors duration-500" />
        </div>

        {/* Status Light */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
           <span className="text-[9px] uppercase tracking-widest text-neutral-400 group-hover:text-solar-600/70 transition-colors">En Veille</span>
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]" />
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10">
        
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-medium text-neutral-900 tracking-tight">{product.name}</h3>
          <span className="text-lg font-light text-neutral-900 tracking-wide group-hover:text-solar-600 transition-colors duration-300">{product.price}</span>
        </div>
        
        <p className="text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6 group-hover:text-solar-600/80 transition-colors duration-300">
          {product.tagline}
        </p>

        <div className="space-y-3 mb-8">
          {product.specs.map((spec, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1 h-1 bg-neutral-300 rounded-full group-hover:bg-solar-500 transition-colors duration-500" />
              <span className="text-sm text-neutral-500 font-light tracking-wide">{spec}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
           <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider group-hover:text-neutral-900 transition-colors">Détails</span>
           <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-solar-50 transition-colors">
              <ArrowUpRight size={16} className="text-neutral-400 group-hover:text-solar-600" />
           </div>
        </div>
      </div>
    </div>
  );
};

export const Catalog: React.FC<CatalogProps> = ({ onProductSelect, onViewCollection }) => {
  return (
    <section id="catalog" className="relative py-12 md:py-32 bg-neutral-50 px-0 md:px-6 border-t border-neutral-200 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-4 px-6 md:px-0">
          <div className="max-w-2xl">
            <h2 className="text-xs font-bold tracking-[0.2em] text-solar-600 uppercase mb-4 pl-1">
              La Collection
            </h2>
            <h3 className="text-3xl md:text-5xl font-medium text-neutral-900 tracking-tight">
              Votre Sentinelle.
            </h3>
          </div>
          <p className="text-neutral-500 font-light max-w-sm text-sm md:text-base leading-relaxed hidden md:block">
            Du vaisseau amiral One au Mini dissimulable. Même chiffrement militaire, avantages tactiques différents.
          </p>
        </div>

        {/* Mobile Swipe / Desktop Grid */}
        <div className="relative">
          {/* Mobile Swipe Hint Overlay (Optional, fades out on interact usually, simple text for now) */}
          <div className="md:hidden px-6 mb-2 flex items-center gap-2 text-solar-600/70">
            <span className="text-[10px] uppercase tracking-widest font-bold">Glisser pour voir</span>
            <ArrowRight size={12} />
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory px-6 md:px-0 pb-8 md:pb-0 gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 scrollbar-hide">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onSelect={() => onProductSelect && onProductSelect(product.id)}
              />
            ))}
            
            {/* Mobile View All Card (End of List) */}
            <div className="md:hidden min-w-[40vw] flex items-center justify-center snap-center">
               <button onClick={onViewCollection} className="flex flex-col items-center gap-3 text-neutral-400 active:text-solar-600 transition-colors">
                  <div className="w-14 h-14 rounded-full border border-neutral-200 flex items-center justify-center bg-white shadow-sm">
                    <ChevronRight size={24} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest">Voir Tout</span>
               </button>
            </div>
          </div>
        </div>

        {/* Desktop View All Button */}
        <div className="mt-12 md:mt-20 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 hidden md:flex">
          <Button variant="secondary" onClick={onViewCollection} className="!px-10" icon="arrow">
            Voir Toute La Collection
          </Button>
        </div>

      </div>
    </section>
  );
};