import React from 'react';

export const Specs: React.FC = () => {
  const specs = [
    { label: "Optique", value: "4K Ultra HD HDR" },
    { label: "Champ de Vision", value: "160° Ultra-large" },
    { label: "Batterie", value: "Réserve de 365 Jours" },
    { label: "Construction", value: "Aluminium Aérospatial" },
    { label: "Indice de Protection", value: "Étanchéité IP67" },
  ];

  return (
    <section id="specs" className="relative bg-white py-20 md:py-40 px-6 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">
        
        {/* Left Side: Artistic Lens Visual */}
        <div className="relative group w-full max-w-lg mx-auto lg:max-w-none">
            {/* Glow behind */}
            <div className="absolute inset-0 bg-solar-400/10 blur-[80px] md:blur-[100px] rounded-full pointer-events-none mix-blend-multiply" />
            
            <div className="relative aspect-square rounded-full overflow-hidden border border-neutral-200 bg-white shadow-2xl">
              {/* Lens Outer Ring */}
              <div className="absolute inset-8 md:inset-12 rounded-full border-[2px] border-neutral-200 bg-neutral-50 shadow-inner flex items-center justify-center overflow-hidden">
                  
                  {/* Lens Glass Elements (CSS Art) */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.8)_0%,_transparent_20%),_radial-gradient(circle_at_center,_#e5e5e5_0%,_#a3a3a3_100%)]" />
                  
                  {/* Iris */}
                  <div className="relative w-3/4 h-3/4 rounded-full border border-neutral-300 bg-neutral-800 overflow-hidden shadow-[inset_0_0_60px_rgba(0,0,0,0.5)]">
                      {/* Aperture Blades (Abstract) */}
                      <div className="absolute inset-0 bg-[conic-gradient(from_0deg,_#262626_0deg,_#404040_20deg,_#262626_40deg,_#404040_60deg,_#262626_80deg,_#404040_100deg,_#262626_120deg,_#404040_140deg,_#262626_160deg,_#404040_180deg,_#262626_200deg,_#404040_220deg,_#262626_240deg,_#404040_260deg,_#262626_280deg,_#404040_300deg,_#262626_320deg,_#404040_340deg,_#262626_360deg)] opacity-30" />
                      
                      {/* Inner Lens Pupil */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-black rounded-full border border-neutral-700 shadow-[0_0_30px_rgba(0,0,0,1)] flex items-center justify-center">
                         <div className="w-1/2 h-1/2 bg-blue-500/30 rounded-full blur-md" />
                      </div>

                      {/* Reflections */}
                      <div className="absolute top-1/4 left-1/4 w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-full blur-2xl" />
                      <div className="absolute bottom-1/4 right-1/4 w-16 h-16 md:w-24 md:h-24 bg-solar-500/10 rounded-full blur-3xl" />
                  </div>
              </div>

              {/* Text Overlay for context */}
              <div className="absolute bottom-4 md:bottom-6 left-0 right-0 flex justify-center opacity-60">
                <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-neutral-400">Assemblage Optique • f/1.6</span>
              </div>
            </div>
        </div>

        {/* Right Side: Specs List */}
        <div className="space-y-10 md:space-y-16">
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-xs font-bold tracking-[0.2em] text-solar-600 uppercase">
              Spécifications Techniques
            </h2>
            <h3 className="text-3xl md:text-5xl font-medium text-neutral-900 tracking-tight">
              Un Chef-d'œuvre d'Ingénierie.
            </h3>
            <p className="text-neutral-500 font-light max-w-md leading-relaxed text-base md:text-lg">
              Chaque composant du Prumysl One est calibré pour une performance extrême dans les environnements les plus rudes.
            </p>
          </div>

          <div className="space-y-2">
            {specs.map((spec, index) => (
              <div 
                key={index}
                className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-6 md:py-8 border-b border-neutral-200 hover:border-solar-500/30 transition-colors duration-500"
              >
                <span className="text-sm font-medium text-neutral-500 group-hover:text-neutral-900 transition-colors uppercase tracking-wider mb-1 sm:mb-0">
                  {spec.label}
                </span>
                <span className="text-lg font-light text-neutral-900 tracking-wide">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 md:pt-6">
             <button className="text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-2 group p-2 -ml-2 rounded-lg active:bg-neutral-100">
                <span className="border-b border-solar-500 pb-0.5">Télécharger la fiche technique complète</span>
             </button>
          </div>
        </div>

      </div>
    </section>
  );
};