import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Eye, Shield, Cpu, WifiOff, Smartphone, ChevronLeft, Zap, Moon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';

interface FeaturesPageProps {
  onNavigateHome: () => void;
  onOpenOrder?: () => void;
}

const Section: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <section className={`py-20 md:py-32 px-6 md:px-12 ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const FeatureHero: React.FC = () => (
  <div className="relative pt-32 pb-20 px-6 md:px-12 bg-neutral-900 text-white overflow-hidden min-h-[60vh] flex flex-col justify-center">
    {/* Abstract Background */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#d97706_0%,_transparent_40%)] opacity-20" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

    <div className="relative z-10 max-w-4xl">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6">
        <Cpu size={14} className="text-solar-500" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-300">Architecture Solaire</span>
      </div>
      <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
        L'Intelligence <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-400 to-solar-600">Pure & Autonome.</span>
      </h1>
      <p className="text-lg md:text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed">
        Découvrez comment nous avons compressé une infrastructure de sécurité de niveau militaire dans un boîtier monobloc sans fil.
      </p>
    </div>
  </div>
);

const SolarSection: React.FC = () => (
  <Section className="bg-white text-neutral-900">
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
      <div className="w-full lg:w-1/2">
        <div className="aspect-square rounded-3xl bg-neutral-100 relative overflow-hidden flex items-center justify-center border border-neutral-200">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
          {/* Solar Panel Visualization */}
          <div className="w-64 h-64 bg-neutral-900 rounded-2xl grid grid-cols-4 gap-1 p-2 shadow-2xl rotate-12 relative group">
             {[...Array(16)].map((_, i) => (
               <div key={i} className="bg-neutral-800 rounded-sm relative overflow-hidden">
                 <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-solar-500/20 transition-colors duration-700" />
               </div>
             ))}
             <div className="absolute -top-10 -right-10 text-solar-500 animate-pulse">
               <Sun size={64} strokeWidth={1.5} />
             </div>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="w-12 h-12 bg-solar-50 rounded-2xl flex items-center justify-center text-solar-600">
          <Zap size={24} />
        </div>
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight">Cœur Infini™</h2>
        <p className="text-neutral-500 text-lg leading-relaxed">
          Notre technologie propriétaire de micro-cellules monocristallines capture l'énergie même par temps couvert.
        </p>
        <ul className="space-y-4">
          <li className="flex items-start gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-solar-500 mt-2.5" />
            <div>
              <h4 className="font-bold text-neutral-900">Autonomie Perpétuelle</h4>
              <p className="text-sm text-neutral-500">1 heure de soleil = 3 jours de veille.</p>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-solar-500 mt-2.5" />
            <div>
              <h4 className="font-bold text-neutral-900">Réserve Hivernale</h4>
              <p className="text-sm text-neutral-500">Batterie interne de 12 800 mAh pour les mois sans soleil.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </Section>
);

const OpticsSection: React.FC = () => (
  <Section className="bg-neutral-50 border-t border-neutral-200">
    <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center text-white">
          <Eye size={24} />
        </div>
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight">Vision Nocturne 4K</h2>
        <p className="text-neutral-500 text-lg leading-relaxed">
          Oubliez les images granuleuses en noir et blanc. Le capteur Sony Starvis intégré capture la nuit en couleur avec une clarté chirurgicale.
        </p>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-4 bg-white rounded-xl border border-neutral-200">
              <span className="block text-2xl font-bold text-neutral-900 mb-1">f/1.6</span>
              <span className="text-xs text-neutral-400 uppercase tracking-wider">Ouverture</span>
           </div>
           <div className="p-4 bg-white rounded-xl border border-neutral-200">
              <span className="block text-2xl font-bold text-neutral-900 mb-1">8MP</span>
              <span className="text-xs text-neutral-400 uppercase tracking-wider">Résolution</span>
           </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2">
         {/* Night Vision Comparison Visualization */}
         <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-black group">
            <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center">
               <Moon size={48} className="text-neutral-600 mb-2" />
               <span className="absolute bottom-4 text-xs font-mono text-neutral-500">STANDARD IR</span>
            </div>
            {/* Slider / Reveal Effect */}
            <motion.div 
               initial={{ width: "0%" }}
               whileInView={{ width: "100%" }}
               transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
               className="absolute inset-y-0 left-0 bg-cover bg-center overflow-hidden border-r-2 border-solar-500"
               style={{ 
                 backgroundImage: 'url("https://images.unsplash.com/photo-1519810755548-39243d427932?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80")',
                 backgroundColor: '#1a1a1a' 
               }}
            >
               <div className="absolute bottom-4 right-4 bg-solar-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                 PRUMYSL COLOR NIGHT™
               </div>
            </motion.div>
         </div>
      </div>
    </div>
  </Section>
);

const PrivacySection: React.FC = () => (
  <Section className="bg-neutral-900 text-white">
    <div className="max-w-4xl mx-auto text-center space-y-12">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-white/10 text-solar-500 mb-4">
        <Shield size={32} />
      </div>
      <h2 className="text-3xl md:text-6xl font-medium tracking-tight">Vos Données. Pas les Nôtres.</h2>
      <p className="text-neutral-400 text-xl max-w-2xl mx-auto">
        Contrairement à nos concurrents, Prumysl ne stocke pas vos vidéos sur le cloud. Tout est chiffré localement sur l'appareil.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
          <WifiOff className="mb-6 text-neutral-400" />
          <h3 className="text-lg font-bold mb-2">100% Hors-Ligne</h3>
          <p className="text-sm text-neutral-500">Continue d'enregistrer même si le Wi-Fi est coupé.</p>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
          <Smartphone className="mb-6 text-neutral-400" />
          <h3 className="text-lg font-bold mb-2">Zéro Abonnement</h3>
          <p className="text-sm text-neutral-500">Toutes les fonctionnalités sont incluses à vie.</p>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
          <Shield className="mb-6 text-neutral-400" />
          <h3 className="text-lg font-bold mb-2">Chiffrement AES-256</h3>
          <p className="text-sm text-neutral-500">Niveau militaire. Vous seul avez la clé.</p>
        </div>
      </div>
    </div>
  </Section>
);

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigateHome, onOpenOrder }) => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar onLogoClick={onNavigateHome} onMenuClick={() => {}} onOpenOrder={onOpenOrder} />
      
      <div className="relative">
        {/* Back Button (Sticky) */}
        <div className="fixed top-24 left-6 z-30 md:hidden">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur border border-neutral-200 rounded-full shadow-sm text-xs font-bold uppercase tracking-wider"
          >
            <ChevronLeft size={14} /> Retour
          </button>
        </div>

        <main>
          <FeatureHero />
          <SolarSection />
          <OpticsSection />
          <PrivacySection />
          
          {/* Final CTA */}
          <Section className="bg-white text-center">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8 text-neutral-900">
              Prêt à sécuriser votre monde ?
            </h2>
            <div className="flex justify-center">
               <Button onClick={onOpenOrder} className="!px-12 !py-5 text-lg shadow-xl shadow-solar-500/20">
                 Commander Prumysl One
               </Button>
            </div>
          </Section>
        </main>
      </div>

      <Footer />
    </div>
  );
};
