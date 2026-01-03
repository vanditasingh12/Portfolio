
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Blog } from './components/Blog';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-charcoal relative">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Blog />
        <Education />
        <Skills />
        <Contact />
      </main>
    </div>
  );
};

export default App;