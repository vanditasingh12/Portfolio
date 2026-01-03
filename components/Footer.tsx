
import React from 'react';
import { Container } from './UI';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-gray-100">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-gray-400">
          © 2024 Vandita Singh. Built with professional care and a focus on reliability.
        </p>
        <div className="flex items-center gap-8">
          <a href="#" className="text-xs font-semibold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="text-xs font-semibold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">Terms</a>
          <a href="#" className="text-xs font-semibold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">Colophon</a>
        </div>
      </Container>
    </footer>
  );
};
