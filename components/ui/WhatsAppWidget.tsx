import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const phoneNumber = "212600000000"; // Replace with actual business number
  const message = encodeURIComponent("Bonjour, je suis intéressé par la caméra Prumysl One. Pourriez-vous m'aider ?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-12 right-6 z-40 flex items-center gap-3 group"
      aria-label="Contacter sur WhatsApp"
    >
      <div className="bg-white text-neutral-900 text-xs font-bold py-2 px-4 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
        Besoin d'aide ? Discutez avec nous
      </div>
      <div className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl hover:shadow-green-500/30">
        <MessageCircle className="w-7 h-7 text-white fill-current" />
      </div>
    </a>
  );
};