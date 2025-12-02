import React from 'react';
import { Button } from '../ui/Button';

interface HeroProps {
  onOpenCheckout?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCheckout }) => {
  return (
    <section className="relative min-h-[90svh] md:min-h-screen flex flex-col items-center justify-start md:justify-center pt-24 pb-12 md:pt-40 md:pb-32 px-6 overflow-hidden bg-luxury-gradient">
      
      {/* Ambient Background Effects - Reduced opacity on mobile to ensure text readability */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[1000px] h-[300px] md:h-[500px] bg-solar-400/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none mix-blend-multiply opacity-60 md:opacity-100" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none z-10" />

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto w-full flex flex-col items-center text-center space-y-8 md:space-y-16">
        
        {/* Text Group */}
        <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards w-full">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-neutral-200 shadow-sm mb-2 md:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-solar-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              Commandes Ouvertes
            </span>
          </div>
          
          {/* Headline - Optimized for Mobile (Text-4xl max to prevent wrapping) */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900 leading-[1.1] md:leading-[1.05]">
            La Sécurité <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-500 to-solar-600">Perpétuelle.</span>
          </h1>
          
          {/* Subheadline */}
          <p className="max-w-xl mx-auto text-base md:text-xl text-neutral-500 font-light tracking-wide leading-relaxed px-2 md:px-0">
            La première caméra sentinelle 4K autonome alimentée par le soleil. Installez-la une fois. Protégé pour toujours.
          </p>

          {/* Actions - Vertical Stack on Mobile for Thumb Reach */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 pt-2 md:pt-6 w-full sm:w-auto">
            <Button variant="primary" icon="arrow" className="w-full sm:w-auto min-h-[50px] shadow-lg shadow-solar-500/20" onClick={onOpenCheckout}>
              Commander • 2 999 Dhs
            </Button>
            <Button variant="secondary" icon="play" className="w-full sm:w-auto min-h-[50px]">
              Voir la Technologie
            </Button>
          </div>
        </div>

        {/* Visual / Product Placeholder - Pushed down on mobile to prioritize CTA */}
        <div className="relative w-full max-w-[280px] md:max-w-4xl mt-4 md:mt-16 group perspective-1000 mx-auto">
          
          {/* Glass Card Container */}
          <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden border border-neutral-200 bg-white/40 backdrop-blur-md shadow-soft-lift transition-transform duration-700 ease-out group-hover:scale-[1.01] group-hover:border-solar-500/20">
            
            {/* Placeholder Visual Representation */}
            <div className="absolute inset-0 flex items-center justify-center bg-soft-radial">
              
              {/* Abstract Camera Lens Representation */}
              <div className="relative w-24 h-24 md:w-48 md:h-48 rounded-full bg-neutral-900 shadow-2xl flex items-center justify-center border border-neutral-800">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 to-transparent opacity-50" />
                
                {/* Inner Lens */}
                <div className="w-16 h-16 md:w-32 md:h-32 bg-black rounded-full border border-neutral-700 flex items-center justify-center overflow-hidden relative">
                   <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,#ffffff_360deg)] opacity-10" />
                   <div className="w-8 h-8 md:w-16 md:h-16 bg-gradient-to-br from-indigo-900 to-black rounded-full shadow-inner flex items-center justify-center">
                     <div className="w-3 h-3 md:w-6 md:h-6 bg-blue-500/50 rounded-full blur-md" />
                   </div>
                </div>

                {/* Status LED */}
                <div className="absolute top-0 right-0 -mr-2 -mt-2 md:-mr-4 md:-mt-4">
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                </div>
              </div>

              {/* Solar Grid Lines */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                 <div className="h-full w-full bg-[linear-gradient(0deg,transparent_49%,#000_50%,transparent_51%)] bg-[size:100%_40px]" />
                 <div className="h-full w-full bg-[linear-gradient(90deg,transparent_49%,#000_50%,transparent_51%)] bg-[size:40px_100%]" />
              </div>

            </div>
          </div>

          {/* Floating UI Elements (Decorations) */}
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-neutral-200 shadow-sm hidden md:block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Batterie 100%</span>
          </div>
          <div className="absolute -right-4 top-1/3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-neutral-200 shadow-sm hidden md:block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-solar-600">Enregistrement 4K</span>
          </div>

        </div>

      </div>
    </section>
  );
};