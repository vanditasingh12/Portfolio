import React from 'react';
import { Container, Button } from './UI';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleDownload = () => {
    window.open('https://drive.google.com/file/d/12AgvLQKqrRv9cZvaOMrgIX83ONeGYsrO/view?usp=sharing', '_blank');
  };

  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <Container className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 bg-primary/10 text-primary-dark text-xs font-semibold rounded-full mb-6">
              SOFTWARE ENGINEER @ RELIANCE - FYND
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-semibold text-charcoal leading-[1.1] mb-6">
              Building resilient <span className="text-primary-dark">digital</span> systems.
            </h1>
            <p className="text-lg text-gray-500 max-w-lg mb-8 mx-auto md:mx-0">
              I'm Vandita, a Software Engineer specialized in systems and platform automation. Focused on stable architectures, predictable operations, and maintainable tooling.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-10">
              <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View Projects
              </Button>
              <Button variant="outline" onClick={handleDownload}>
                <Download size={18} />
                Download Resume
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10"
          >
            {/* Profile Image Frame */}
            <div className="relative w-72 h-80 mx-auto md:ml-auto md:mr-0 group">
              <div className="absolute inset-0 bg-primary rounded-[40px] rotate-6 group-hover:rotate-3 transition-transform duration-300 shadow-sm"></div>
              <div className="absolute inset-0 border-2 border-primary rounded-[40px] -rotate-3 group-hover:-rotate-1 transition-transform duration-300"></div>
              <div className="relative w-full h-full overflow-hidden rounded-[40px] shadow-warm bg-gray-100 border-4 border-white">
                <img 
                  src="profile.jpg" 
                  alt="Vandita Singh" 
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 15%' }} // Focuses on the top of the image, cropping the bottom
                  
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
