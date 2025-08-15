import React from 'react';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Research from '@/components/sections/Research';
import Contact from '@/components/sections/Contact';

const Home: React.FC = () => {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Research />
      <Contact />
    </div>
  );
};

export default Home;
