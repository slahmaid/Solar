import React from 'react';
import { Sun, Shield, Eye, Cpu, LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon: Icon, className = '' }) => {
  return (
    <div className={`group relative bg-white rounded-3xl p-8 md:p-10 border border-neutral-200 overflow-hidden transition-all duration-700 ease-out hover:scale-[1.01] hover:border-solar-500/20 hover:shadow-soft-lift min-h-[250px] flex flex-col justify-start ${className}`}>
      
      {/* Hover Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-solar-50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Icon */}
      <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-center mb-6 md:mb-8 text-neutral-500 group-hover:text-solar-600 group-hover:border-solar-500/30 transition-all duration-500">
        <Icon size={20} strokeWidth={1.5} className="md:w-6 md:h-6" />
      </div>

      {/* Content */}
      <div className="relative z-10 mt-auto">
        <h3 className="text-xl md:text-2xl font-medium text-neutral-900 mb-3 md:mb-4 tracking-tight">{title}</h3>
        <p className="text-base text-neutral-500 leading-relaxed font-light">{description}</p>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-solar-400/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </div>
  );
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="relative py-20 md:py-40 bg-neutral-50 px-6 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-24">
          <h2 className="text-xs font-bold tracking-[0.2em] text-solar-600 uppercase mb-4 md:mb-6 pl-1">
            Spécifications
          </h2>
          <h3 className="text-3xl md:text-6xl font-medium text-neutral-900 tracking-tight leading-tight">
            Conçu pour une <br/>
            <span className="text-neutral-400">Autonomie Totale.</span>
          </h3>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Large Card: Infinite Solar Core */}
          <FeatureCard 
            title="Cœur Infini™"
            description="Récolte l'énergie de la lumière ambiante. 1 heure de soleil offre 72 heures de surveillance continue."
            icon={Sun}
            className="md:col-span-2"
          />

          {/* Tall Card: Encryption */}
          <FeatureCard 
            title="Chiffrement Coffre-fort"
            description="Vos images restent sur l'appareil. Aucun frais mensuel. Pas de fuites dans le cloud. 100% Privé."
            icon={Shield}
            className="md:row-span-2"
          />

          {/* Small Card: Night Vision */}
          <FeatureCard 
            title="Nuit TrueColor"
            description="Objectif à ouverture f/1.6 capturant des couleurs vibrantes, même dans l'obscurité totale."
            icon={Eye}
          />

          {/* Small Card: AI Threat Detection */}
          <FeatureCard 
            title="Sentinelle Neurale"
            description="L'IA embarquée distingue les humains des animaux et des feuilles. Zéro fausse alerte."
            icon={Cpu}
          />

        </div>
      </div>
    </section>
  );
};