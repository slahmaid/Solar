import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { X, Check, ShieldCheck, AlertCircle, ChevronDown } from 'lucide-react';
import { Button } from './Button';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

const MOROCCAN_CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Agadir",
  "Fès",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Autre"
];

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, productName = "Système de Sécurité Prumysl" }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: ''
  });
  const [errors, setErrors] = useState<{phone?: string, city?: string}>({});

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Reset state when reopened
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setIsLoading(false);
      setErrors({});
      setFormData({ name: '', phone: '', city: '' });
    }
  }, [isOpen]);

  const validatePhone = (phone: string) => {
    // Basic validation for Moroccan formats: 05, 06, 07 (10 digits) or +212
    const regex = /^(?:(?:\+|00)212|0)[5-7]\d{8}$/;
    return regex.test(phone.replace(/\s/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {phone?: string, city?: string} = {};

    if (!validatePhone(formData.phone)) {
      newErrors.phone = "Format invalide (Ex: 06 12 34 56 78)";
    }
    if (!formData.city) {
      newErrors.city = "Veuillez sélectionner une ville";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id as keyof typeof errors]) {
      setErrors({ ...errors, [e.target.id]: undefined });
    }
  };

  // Animation variants
  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants: Variants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", damping: 25, stiffness: 300 }
    },
    exit: { y: "100%", opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-[60] flex items-end md:items-center justify-center"
          >
            {/* Modal / Sheet Container */}
            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
              className="w-full md:max-w-md bg-white rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] md:max-h-[85vh] flex flex-col relative"
            >
              
              {/* Mobile Drag Handle */}
              <div className="w-full flex justify-center pt-3 pb-1 md:hidden" onClick={onClose}>
                <div className="w-12 h-1.5 bg-neutral-200 rounded-full" />
              </div>

              {/* Close Button (Desktop) */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 transition-colors p-2 z-10 hidden md:block"
              >
                <X size={20} />
              </button>

              <div className="p-6 md:p-8 overflow-y-auto">
                {!isSubmitted ? (
                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-solar-500 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-solar-600">
                          Paiement à la Livraison
                        </span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-medium text-neutral-900 tracking-tight leading-tight">
                        {productName}
                      </h2>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">Nom Complet</label>
                          <input 
                            type="text" 
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Votre nom"
                            className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3.5 text-base text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-solar-500 focus:ring-1 focus:ring-solar-500 transition-all appearance-none"
                          />
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">Téléphone</label>
                          <input 
                            type="tel" 
                            id="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="06 00 00 00 00"
                            className={`w-full bg-neutral-50 border rounded-xl px-4 py-3.5 text-base text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-1 transition-all appearance-none ${errors.phone ? 'border-red-500 ring-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-solar-500 focus:ring-solar-500'}`}
                          />
                          {errors.phone && (
                            <div className="flex items-center gap-1 mt-1 text-red-500 text-xs font-medium">
                              <AlertCircle size={12} />
                              <span>{errors.phone}</span>
                            </div>
                          )}
                        </div>

                        <div>
                          <label htmlFor="city" className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">Ville</label>
                          <div className="relative">
                            <select 
                              id="city"
                              value={formData.city}
                              onChange={handleChange}
                              required
                              className={`w-full bg-neutral-50 border rounded-xl px-4 py-3.5 text-base text-neutral-900 focus:outline-none focus:ring-1 transition-all appearance-none cursor-pointer ${errors.city ? 'border-red-500 ring-red-500' : 'border-neutral-200 focus:border-solar-500'}`}
                            >
                              <option value="" disabled>Sélectionner...</option>
                              {MOROCCAN_CITIES.map(city => (
                                <option key={city} value={city}>{city}</option>
                              ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-neutral-500">
                              <ChevronDown size={16} />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 pb-safe">
                        <Button 
                          variant="primary" 
                          type="submit" 
                          disabled={isLoading}
                          className="w-full !py-4 flex items-center justify-center gap-2 text-base font-semibold shadow-lg shadow-solar-500/20"
                        >
                          {isLoading ? (
                            <span className="animate-pulse">Validation...</span>
                          ) : (
                            <>
                              <span>Confirmer la Commande</span>
                              <ShieldCheck size={18} />
                            </>
                          )}
                        </Button>
                        <p className="text-center text-[10px] text-neutral-400 mt-4 uppercase tracking-wider font-medium">
                          Paiement en espèces à la livraison
                        </p>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center text-center space-y-6">
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center border border-green-100 animate-in zoom-in duration-300">
                      <Check size={40} className="text-green-500" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-medium text-neutral-900 mb-2">Merci !</h2>
                      <p className="text-neutral-500 text-sm max-w-[260px] mx-auto leading-relaxed">
                        Votre commande est enregistrée. Un agent vous appellera au <strong>{formData.phone}</strong> sous 24h pour confirmer l'expédition.
                      </p>
                    </div>
                    <Button variant="secondary" onClick={onClose} className="!px-8 !mt-4 w-full md:w-auto">
                      Fermer
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};