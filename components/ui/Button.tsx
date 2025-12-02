import React, { ButtonHTMLAttributes } from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: 'arrow' | 'play';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  icon, 
  children, 
  className = '',
  ...props 
}) => {
  // active:scale-95 for better mobile touch feedback
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 touch-manipulation rounded-full";
  
  const variants = {
    primary: "bg-solar-500 text-white hover:bg-solar-600 shadow-[0_4px_14px_0_rgba(217,119,6,0.39)] hover:shadow-[0_6px_20px_rgba(217,119,6,0.23)]",
    secondary: "bg-transparent border border-neutral-200 text-neutral-900 hover:bg-neutral-50 hover:border-neutral-300 backdrop-blur-sm",
    ghost: "bg-transparent text-neutral-500 hover:text-neutral-900"
  };

  const IconComponent = icon === 'arrow' ? ArrowRight : icon === 'play' ? Play : null;

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {IconComponent && (
        <IconComponent className={`ml-2 w-4 h-4 ${variant === 'primary' ? 'stroke-2' : ''}`} />
      )}
    </button>
  );
};