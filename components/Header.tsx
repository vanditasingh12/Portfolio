
import React, { useState, useEffect } from 'react';
import { Container } from './UI';
import { Menu, X, Github, Linkedin, Code, BookOpen, Mail } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    { icon: <Code size={20} />, href: 'https://leetcode.com/u/vandita_singh/', label: 'LeetCode' },
    { icon: <Github size={20} />, href: 'https://github.com/vanditasingh12', label: 'GitHub' },
    { icon: <BookOpen size={20} />, href: 'https://medium.com/@vanditalko', label: 'Medium' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/vandita-singh-73440529a/', label: 'LinkedIn' },
    { icon: <Mail size={20} />, href: 'mailto:vandita680@gmail.com', label: 'Email' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-cream/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <Container className="flex items-center justify-between">
        <a href="#" className="font-display text-2xl font-semibold text-charcoal">
          Vandita<span className="text-primary">.</span>Singh
        </a>

        {/* Desktop Nav Social Icons */}
        <nav className="hidden md:flex items-center gap-6">
          {socialLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-charcoal/60 hover:text-primary transition-colors p-2"
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-charcoal" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </Container>

      {/* Mobile Nav Social Icons */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-cream border-b border-gray-100 p-6 flex flex-row justify-center gap-6 shadow-lg md:hidden animate-in fade-in slide-in-from-top-4">
          {socialLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="text-charcoal/80 p-3 bg-white rounded-full shadow-sm"
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
