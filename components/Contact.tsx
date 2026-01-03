
import React from 'react';
import { Container, SectionHeader } from './UI';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20">
      <Container>
        <SectionHeader label="GET IN TOUCH" title="Let's Work Together" />
        
        <div className="max-w-3xl mx-auto text-center md:text-left">
          <p className="text-xl text-gray-500 mb-6">
            I'm always open to discussing digital architecture, cloud-native solutions, or new opportunities in software engineering.
          </p>
        </div>
      </Container>
    </section>
  );
};
