
import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-2.5 rounded-2xl font-medium transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-sm active:scale-95";
  const variants = {
    primary: "bg-primary text-charcoal hover:bg-primary-dark shadow-warm",
    outline: "border-2 border-primary text-charcoal hover:bg-primary/10",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

// Added onClick prop to support clickable cards in sections like Blog
export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    onClick={onClick}
    className={`bg-white rounded-[24px] p-8 border border-gray-100 shadow-warm hover:shadow-warm-hover transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

export const SectionHeader: React.FC<{ label: string; title: string; className?: string }> = ({ label, title, className = '' }) => (
  <div className={`mb-12 ${className}`}>
    <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 block mb-2">{label}</span>
    <h2 className="text-3xl md:text-4xl font-display text-primary font-semibold">{title}</h2>
    <div className="w-16 h-[2px] bg-primary mt-4 rounded-full"></div>
  </div>
);

export const Container: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`max-w-6xl mx-auto px-6 ${className}`}>
    {children}
  </div>
);
