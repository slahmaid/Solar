import React from 'react';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <li>
    <a 
      href={href} 
      className="text-neutral-500 hover:text-neutral-900 transition-colors duration-300 text-sm font-light tracking-wide"
    >
      {children}
    </a>
  </li>
);

const FooterColumn: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-6 md:space-y-8">
    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-900">
      {title}
    </h4>
    <ul className="space-y-3 md:space-y-4">
      {children}
    </ul>
  </div>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 pt-16 md:pt-32 pb-32 md:pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16 md:mb-24">
          
          <FooterColumn title="Boutique">
            <FooterLink href="#">Prumysl One</FooterLink>
            <FooterLink href="#">Panneaux Solaires</FooterLink>
            <FooterLink href="#">Supports et Accessoires</FooterLink>
            <FooterLink href="#">Packs</FooterLink>
          </FooterColumn>

          <FooterColumn title="Support">
            <FooterLink href="#">Guide d'Installation</FooterLink>
            <FooterLink href="#">Dépannage</FooterLink>
            <FooterLink href="#">Garantie</FooterLink>
            <FooterLink href="#">Nous Contacter</FooterLink>
          </FooterColumn>

          <FooterColumn title="Entreprise">
            <FooterLink href="#">Notre Histoire</FooterLink>
            <FooterLink href="#">Durabilité</FooterLink>
            <FooterLink href="#">Presse</FooterLink>
            <FooterLink href="#">Carrières</FooterLink>
          </FooterColumn>

          <FooterColumn title="Légal">
            <FooterLink href="#">Politique de Confidentialité</FooterLink>
            <FooterLink href="#">Conditions d'Utilisation</FooterLink>
            <FooterLink href="#">Paramètres des Cookies</FooterLink>
          </FooterColumn>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-neutral-200 gap-6">
          
          {/* Logo Mark */}
          <div className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity duration-500">
            <div className="w-4 h-4 bg-neutral-900 rounded-sm rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
            <span className="text-xs font-bold tracking-[0.2em] text-neutral-900">
              PRUMYSL
            </span>
          </div>

          <p className="text-[10px] text-neutral-400 font-medium tracking-widest uppercase">
            © 2025 Prumysl Sécurité Solaire. Conçu en Europe.
          </p>
        </div>
      </div>
    </footer>
  );
};