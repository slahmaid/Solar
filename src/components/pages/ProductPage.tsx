import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Check, Shield, Truck, RefreshCw, Plus, Minus, Banknote, ChevronLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';

// --- Types ---
interface ProductData {
  id: string;
  name: string;
  tagline: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  images: { id: number; type: string; label: string }[];
}

// --- DATABASE: The Source of Truth ---
const PRODUCT_DATABASE: Record<string, ProductData> = {
  'one': {
    id: 'one',
    name: "Prumysl One",
    tagline: "Sentinelle Solaire Autonome",
    price: 2999,
    rating: 4.9,
    reviews: 128,
    description: "Le premier système de sécurité 4K autonome au monde. Conçu avec de l'aluminium de qualité aérospatiale et notre technologie solaire propriétaire Cœur Infini™, le Prumysl One fonctionne indéfiniment sans réseau électrique ni recharge manuelle.",
    features: [
      "Capteur 4K HDR Sony Starvis",
      "Verre Solaire Cœur Infini™",
      "Traitement IA Embarqué",
      "Chiffrement Militaire",
      "Résistance aux Intempéries IP67"
    ],
    specs: [
      { label: "Résolution", value: "3840 x 2160 (4K)" },
      { label: "Champ de Vision", value: "160° Diagonal" },
      { label: "Batterie", value: "12800mAh + Solaire" },
      { label: "Connectivité", value: "Wi-Fi 6 / LTE Optionnel" },
      { label: "Stockage", value: "128GB Local eMMC" }
    ],
    images: [
      { id: 1, type: "front", label: "Vue de Face" },
      { id: 2, type: "angle", label: "Réseau Solaire" },
      { id: 3, type: "detail", label: "Détail de l'Objectif" },
      { id: 4, type: "lifestyle", label: "Montage" },
    ]
  },
  'pro': {
    id: 'pro',
    name: "Prumysl Pro",
    tagline: "Clarté Ultime & Face ID",
    price: 4999,
    rating: 5.0,
    reviews: 42,
    description: "Le summum de la surveillance autonome. Doté d'un double objectif 8K, d'une reconnaissance faciale locale et d'un stockage doublé. Idéal pour les grands domaines et les zones sensibles nécessitant une identification précise.",
    features: [
      "Double Objectif 8K + Zoom Optique",
      "Reconnaissance Faciale Locale",
      "Stockage SSD 2TB",
      "Sirène Dissuasive 110dB",
      "Projecteur Longue Portée"
    ],
    specs: [
      { label: "Résolution", value: "7680 x 4320 (8K)" },
      { label: "Zoom", value: "5x Optique / 20x Numérique" },
      { label: "Batterie", value: "20000mAh + Dual Solar" },
      { label: "IA", value: "NPU Gen 2 (Reconnaissance)" },
      { label: "Stockage", value: "2TB SSD Chiffré" }
    ],
    images: [
      { id: 1, type: "front", label: "Vue de Face" },
      { id: 2, type: "detail", label: "Double Objectif" },
      { id: 3, type: "angle", label: "Châssis Renforcé" },
      { id: 4, type: "lifestyle", label: "Installation Pro" },
    ]
  },
  '360': {
    id: '360',
    name: "Prumysl 360",
    tagline: "Couverture Totale Pan/Tilt",
    price: 3999,
    rating: 4.8,
    reviews: 89,
    description: "Ne laissez aucun angle mort. Le Prumysl 360 utilise une mécanique de précision pour suivre automatiquement les sujets en mouvement. Parfait pour les grands espaces ouverts et les parkings.",
    features: [
      "Rotation 360° Pan / 90° Tilt",
      "Suivi de Mouvement IA",
      "Mode Patrouille Automatique",
      "Vision Nocturne Couleur 30m",
      "Audio Bidirectionnel HD"
    ],
    specs: [
      { label: "Mouvement", value: "360° Horizontal" },
      { label: "Résolution", value: "4K UHD" },
      { label: "Batterie", value: "Solaire + 15000mAh" },
      { label: "Suivi", value: "Verrouillage Cible IA" },
      { label: "Indice", value: "IP66" }
    ],
    images: [
      { id: 1, type: "angle", label: "Vue Globale" },
      { id: 2, type: "detail", label: "Mécanisme PTZ" },
      { id: 3, type: "front", label: "Capteur" },
      { id: 4, type: "lifestyle", label: "Surveillance" },
    ]
  },
  'mini': {
    id: 'mini',
    name: "Prumysl Mini",
    tagline: "Sécurité Furtive Compacte",
    price: 1999,
    rating: 4.8,
    reviews: 215,
    description: "La puissance Prumysl dans un format de poche. Parfaite pour les appartements, les entrées discrètes ou comme caméra secondaire. Installation magnétique instantanée et 6 mois d'autonomie sans soleil.",
    features: [
      "Format Ultra-Compact (6cm)",
      "Vidéo 2K QHD",
      "Base Magnétique Forte",
      "Détection Humaine",
      "IP65 Extérieur/Intérieur"
    ],
    specs: [
      { label: "Résolution", value: "2560 x 1440 (2K)" },
      { label: "Taille", value: "6cm x 6cm" },
      { label: "Batterie", value: "6000mAh (6 mois)" },
      { label: "Montage", value: "Magnétique 360°" },
      { label: "Audio", value: "Bidirectionnel" }
    ],
    images: [
      { id: 1, type: "front", label: "Vue Compacte" },
      { id: 2, type: "lifestyle", label: "Intérieur" },
      { id: 3, type: "angle", label: "Profil" },
      { id: 4, type: "detail", label: "Base Magnétique" },
    ]
  },
  'beam': {
    id: 'beam',
    name: "Prumysl Beam",
    tagline: "Projecteur & Caméra Hybride",
    price: 2499,
    rating: 4.7,
    reviews: 64,
    description: "Une sécurité qui brille. Le Beam combine une caméra de sécurité 2K avec un projecteur intelligent de 2000 lumens activé par le mouvement pour stopper les intrus avant qu'ils n'agissent.",
    features: [
      "Projecteur LED 2000 Lumens",
      "Sirène 110dB Intégrée",
      "Vision 2K HDR",
      "Déclenchement Intelligent",
      "Alimentation Solaire + Secteur"
    ],
    specs: [
      { label: "Luminosité", value: "2000 Lumens" },
      { label: "Température", value: "4000K (Lumière du jour)" },
      { label: "Caméra", value: "2K QHD" },
      { label: "Détection", value: "PIR 180°" },
      { label: "Alarme", value: "110 Décibels" }
    ],
    images: [
      { id: 1, type: "front", label: "Projecteur" },
      { id: 2, type: "angle", label: "Panneau LED" },
      { id: 3, type: "detail", label: "Capteur PIR" },
      { id: 4, type: "lifestyle", label: "Éclairage" },
    ]
  },
  'solar-max': {
    id: 'solar-max',
    name: "Panneau Solaire Max",
    tagline: "Extension de Charge Extrême",
    price: 999,
    rating: 4.9,
    reviews: 32,
    description: "Pour les zones à très faible luminosité ou à forte activité. Ce panneau additionnel triple la capacité de recharge de n'importe quelle caméra Prumysl. Indispensable pour les climats nordiques.",
    features: [
      "Cellules Monocristallines Grade A",
      "Surface de 5 Watts",
      "Câble Renforcé 4m",
      "Support Orientable 360°",
      "Revêtement Auto-nettoyant"
    ],
    specs: [
      { label: "Puissance", value: "5 Watts" },
      { label: "Efficacité", value: "24.5%" },
      { label: "Câble", value: "4 mètres USB-C" },
      { label: "Dimensions", value: "20cm x 15cm" },
      { label: "Étanchéité", value: "IP68" }
    ],
    images: [
      { id: 1, type: "angle", label: "Panneau" },
      { id: 2, type: "detail", label: "Surface Cellulaire" },
      { id: 3, type: "front", label: "Connecteur" },
      { id: 4, type: "lifestyle", label: "Installation" },
    ]
  },
  'link': {
    id: 'link',
    name: "Prumysl Link",
    tagline: "Partout Avec Vous",
    price: 3499,
    rating: 4.6,
    reviews: 45,
    description: "La sécurité sans frontières. Le Link utilise le réseau 4G/LTE pour protéger les zones sans Wi-Fi : chantiers, fermes, résidences secondaires. Totalement autonome grâce à son panneau solaire élargi.",
    features: [
        "Connectivité 4G LTE Globale",
        "Traceur GPS Intégré",
        "Batterie Haute Capacité",
        "Détection Humaine IA",
        "Stockage Cloud & Local"
    ],
    specs: [
        { label: "Réseau", value: "4G LTE / 3G" },
        { label: "Résolution", value: "2K QHD" },
        { label: "Batterie", value: "15000mAh" },
        { label: "SIM", value: "Nano SIM Incluse" },
        { label: "GPS", value: "Localisation Temps Réel" }
    ],
    images: [
        { id: 1, type: "front", label: "Vue 4G" },
        { id: 2, type: "angle", label: "Antennes" },
        { id: 3, type: "detail", label: "Slot SIM" },
        { id: 4, type: "lifestyle", label: "Chantier" }
    ]
  }
};

// Fallback for missing IDs (generic placeholders)
const GENERIC_PRODUCT: ProductData = {
  id: 'generic',
  name: "Produit Prumysl",
  tagline: "Technologie Solaire",
  price: 2999,
  rating: 4.5,
  reviews: 0,
  description: "Détails du produit en cours de mise à jour. Contactez le support pour plus d'informations.",
  features: ["Haute Qualité", "Solaire", "Sécurisé"],
  specs: [{ label: "Type", value: "Standard" }],
  images: [{ id: 1, type: "front", label: "Aperçu" }]
};

// --- Helpers ---
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Dhs";
};

// --- Composants UI ---

const Breadcrumbs = ({ onBack, currentName }: { onBack: () => void, currentName: string }) => (
  <nav className="flex items-center space-x-2 text-xs text-neutral-400 uppercase tracking-widest mb-6">
    <button onClick={onBack} className="hover:text-neutral-900 cursor-pointer transition-colors flex items-center gap-1">
      <ChevronLeft size={12} />
      <span>Retour</span>
    </button>
    <span>/</span>
    <span className="text-solar-500 font-medium">{currentName}</span>
  </nav>
);

const Accordion: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-neutral-100">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between group active:bg-neutral-50 transition-colors px-2 -mx-2 rounded-lg"
      >
        <span className="text-sm font-medium text-neutral-900 group-hover:text-solar-600 transition-colors uppercase tracking-wider">
          {title}
        </span>
        <div className="text-neutral-400 group-hover:text-solar-500 transition-colors">
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-2 text-sm text-neutral-600 font-light leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Placeholder Image Component (CSS Art)
const ProductImagePlaceholder: React.FC<{ type: string }> = ({ type }) => {
  return (
    <div className="w-full h-full bg-neutral-50 relative overflow-hidden group select-none">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="absolute inset-0 flex items-center justify-center">
        {type === 'front' && (
           <div className="w-48 h-48 md:w-80 md:h-80 rounded-[2rem] bg-white border border-neutral-200 flex items-center justify-center shadow-2xl shadow-neutral-200/50 relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-black/5 to-transparent opacity-5" />
              <div className="w-24 h-24 md:w-40 md:h-40 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shadow-[inset_0_0_40px_rgba(0,0,0,1)]">
                 <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-neutral-800 to-black border border-white/10 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500/30 rounded-full blur-sm" />
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/10 rounded-full blur-md" />
                 </div>
              </div>
           </div>
        )}
        {(type === 'angle' || type === 'detail') && (
           <div className="w-full h-full flex items-center justify-center">
              <div className="w-56 h-56 bg-white border border-neutral-200 skew-y-12 relative overflow-hidden rounded-xl shadow-xl shadow-neutral-200/50 flex items-center justify-center">
                 <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(245,158,11,0.05)_1px,transparent_1px)] bg-[size:10px_10px]" />
                 <div className="text-neutral-200 text-6xl font-bold opacity-30">TECH</div>
              </div>
           </div>
        )}
        {type === 'lifestyle' && (
           <div className="w-full h-full bg-gradient-to-br from-neutral-100 to-white flex items-center justify-center">
              <div className="text-neutral-200 text-[120px] font-black opacity-20 select-none">VIEW</div>
           </div>
        )}
      </div>
    </div>
  );
};

interface ProductPageProps {
  productId: string;
  onNavigateHome: () => void;
  onOpenOrder?: (productName: string) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ productId, onNavigateHome, onOpenOrder }) => {
  // LOOKUP: Get data based on ID, fallback to 'one' or generic if not found
  const product = PRODUCT_DATABASE[productId] || PRODUCT_DATABASE['one'] || GENERIC_PRODUCT;

  const [selectedColor, setSelectedColor] = useState<'black' | 'gold'>('black');
  const [selectedBundle, setSelectedBundle] = useState<'single' | 'double'>('single');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset state when product changes
  useEffect(() => {
    setSelectedColor('black');
    setSelectedBundle('single');
    setQuantity(1);
    setActiveImageIndex(0);
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
  }, [productId]);

  const unitPrice = selectedBundle === 'single' ? product.price : product.price * 2 - 500;
  const totalPrice = unitPrice * quantity;

  const handleOrder = () => {
    if (onOpenOrder) {
      const qtyString = quantity > 1 ? ` (x${quantity})` : '';
      const variantName = `${product.name}${qtyString} (${selectedBundle === 'single' ? 'Unité Seule' : 'Pack Double'} - ${selectedColor === 'black' ? 'Noir' : 'Or'})`;
      onOpenOrder(variantName);
    }
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 pb-32 md:pb-0">
      <Navbar onLogoClick={onNavigateHome} onOpenOrder={() => onOpenOrder && onOpenOrder(product.name)} />
      
      <main className="pt-28 md:pt-32">
        <div className="max-w-[1400px] mx-auto px-0 md:px-6 lg:px-12">
          
          <div className="flex flex-col lg:flex-row gap-0 lg:gap-16">
            
            {/* --- Left Column: Gallery (Mobile Swipe / Desktop Stack) --- */}
            <div className="w-full lg:w-2/3 relative">
              
              {/* Desktop View */}
              <div className="hidden lg:grid grid-cols-2 gap-6">
                {product.images.map((img, i) => (
                  <div key={i} className={`w-full aspect-square bg-neutral-50 rounded-3xl overflow-hidden border border-neutral-100 ${i === 0 ? 'col-span-2 aspect-video' : ''}`}>
                    <ProductImagePlaceholder type={img.type} />
                  </div>
                ))}
              </div>

              {/* Mobile View: Full Width Carousel */}
              <div className="lg:hidden relative">
                <div 
                  ref={scrollRef}
                  className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide aspect-[4/3] w-full touch-pan-x"
                  onScroll={(e) => {
                    const scrollLeft = e.currentTarget.scrollLeft;
                    const width = e.currentTarget.offsetWidth;
                    setActiveImageIndex(Math.round(scrollLeft / width));
                  }}
                >
                  {product.images.map((img, i) => (
                    <div key={i} className="w-full flex-shrink-0 snap-center h-full bg-neutral-50 relative border-b border-neutral-100">
                      <ProductImagePlaceholder type={img.type} />
                    </div>
                  ))}
                </div>
                
                {/* Carousel Dots */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10 pointer-events-none">
                  {product.images.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${
                        activeImageIndex === idx ? 'bg-solar-500 w-6' : 'bg-white/50 w-1.5 backdrop-blur-md'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* --- Right Column: Product Details --- */}
            <div className="w-full lg:w-1/3 relative z-10 px-6 pt-6 lg:pt-0">
              <div className="sticky top-32 lg:pb-24">
                
                <div className="hidden lg:block">
                  <Breadcrumbs onBack={onNavigateHome} currentName={product.name} />
                </div>

                {/* Header */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-start">
                    <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-neutral-900">{product.name}</h1>
                    <div className="flex items-center gap-1 text-solar-500 bg-solar-50 px-2 py-1 rounded-md">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold">{product.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-lg font-light text-neutral-500">{product.tagline}</p>
                  
                  <div className="text-3xl font-normal tracking-tight text-neutral-900">
                    {formatPrice(unitPrice)}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Configuration Panel */}
                <div className="space-y-6 bg-neutral-50/50 rounded-2xl p-4 border border-neutral-100 mb-8">
                  
                  {/* Color */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3 block">Finition</span>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setSelectedColor('black')}
                        className={`flex-1 h-14 rounded-xl border flex items-center gap-3 px-3 transition-all ${selectedColor === 'black' ? 'bg-white border-solar-500 ring-1 ring-solar-500 shadow-sm' : 'bg-white border-neutral-200'}`}
                      >
                         <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700" />
                         <span className="text-xs font-medium text-neutral-900">Noir Minuit</span>
                      </button>
                      <button 
                        onClick={() => setSelectedColor('gold')}
                        className={`flex-1 h-14 rounded-xl border flex items-center gap-3 px-3 transition-all ${selectedColor === 'gold' ? 'bg-white border-solar-500 ring-1 ring-solar-500 shadow-sm' : 'bg-white border-neutral-200'}`}
                      >
                         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-800 to-solar-600" />
                         <span className="text-xs font-medium text-neutral-900">Or & Noir</span>
                      </button>
                    </div>
                  </div>

                  {/* Bundle */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3 block">Pack</span>
                    <div className="grid grid-cols-1 gap-3">
                      <button 
                        onClick={() => setSelectedBundle('single')}
                        className={`w-full px-4 py-3 rounded-xl border flex justify-between items-center transition-all ${selectedBundle === 'single' ? 'bg-white border-solar-500 ring-1 ring-solar-500' : 'bg-white border-neutral-200'}`}
                      >
                        <span className="text-sm font-medium">Unité Seule</span>
                        <span className="text-xs text-neutral-400">Standard</span>
                      </button>
                      <button 
                        onClick={() => setSelectedBundle('double')}
                        className={`w-full px-4 py-3 rounded-xl border flex justify-between items-center transition-all relative overflow-hidden ${selectedBundle === 'double' ? 'bg-orange-50/50 border-solar-500 ring-1 ring-solar-500' : 'bg-white border-neutral-200'}`}
                      >
                         <div className="flex flex-col items-start">
                            <span className="text-sm font-medium">Pack Double</span>
                            <span className="text-[10px] text-green-600 font-bold uppercase tracking-wide">Économisez 500 Dhs</span>
                         </div>
                         <div className="text-xs font-bold bg-solar-500 text-white px-2 py-1 rounded">
                           Populaire
                         </div>
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3 block">Quantité</span>
                    <div className="flex items-center gap-4 bg-white rounded-xl border border-neutral-200 w-fit p-1">
                      <button 
                        onClick={() => handleQuantityChange(-1)} 
                        className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg active:scale-95 transition-all"
                        disabled={quantity <= 1}
                      >
                        <Minus size={18} />
                      </button>
                      <span className="w-8 text-center font-bold text-neutral-900">{quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(1)} 
                        className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg active:scale-95 transition-all"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                    <Shield size={16} className="text-solar-500" />
                    <span className="text-[10px] font-bold uppercase text-neutral-600">Garantie 2 Ans</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                    <Banknote size={16} className="text-solar-500" />
                    <span className="text-[10px] font-bold uppercase text-neutral-600">Paiement Livraison</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                    <Truck size={16} className="text-solar-500" />
                    <span className="text-[10px] font-bold uppercase text-neutral-600">Livraison 48H</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                    <RefreshCw size={16} className="text-solar-500" />
                    <span className="text-[10px] font-bold uppercase text-neutral-600">Retour Gratuit</span>
                  </div>
                </div>

                {/* Accordions */}
                <div className="space-y-1">
                  <Accordion title="Fonctionnalités" defaultOpen>
                    <ul className="space-y-3">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check size={16} className="text-solar-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Accordion>
                  <Accordion title="Spécifications">
                     <div className="grid grid-cols-1 gap-3">
                        {product.specs.map((spec, i) => (
                          <div key={i} className="flex justify-between border-b border-neutral-100 pb-2 last:border-0 last:pb-0">
                            <span className="text-neutral-500 font-medium text-xs uppercase tracking-wide">{spec.label}</span>
                            <span className="text-neutral-900 text-sm font-medium text-right">{spec.value}</span>
                          </div>
                        ))}
                     </div>
                  </Accordion>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar for Mobile Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-neutral-200 lg:hidden z-50 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex gap-4 max-w-lg mx-auto">
          <div className="flex flex-col justify-center">
             <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Total</span>
             <span className="text-lg font-bold text-neutral-900 leading-none">{formatPrice(totalPrice)}</span>
          </div>
          <Button variant="primary" className="flex-1 !py-3 !text-sm shadow-lg shadow-solar-500/20" onClick={handleOrder}>
            Commander
          </Button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};