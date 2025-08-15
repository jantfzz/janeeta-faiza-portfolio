import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS, TECH_CATEGORIES } from '@/utils/constants';
import InfiniteScroll from '@/components/ui/InfiniteScroll';
import SkillCard from '@/components/ui/SkillCard';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const categories = [
    { id: 'all', label: 'All Skills', color: 'from-space-gold to-accent-purple' },
    { id: 'Programming', label: 'Programming', color: 'from-accent-cyan to-accent-purple' },
    { id: 'Agricultural', label: 'Agricultural Tech', color: 'from-accent-emerald to-accent-cyan' },
    { id: 'Research', label: 'Research', color: 'from-accent-coral to-accent-orange' },
    { id: 'Management', label: 'Management', color: 'from-accent-purple to-accent-coral' },
    { id: 'Language', label: 'Languages', color: 'from-accent-orange to-space-gold' }
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative overflow-hidden" ref={elementRef}>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-gradient-to-br from-accent-purple/10 to-accent-cyan/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-gradient-to-bl from-space-gold/10 to-accent-emerald/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 font-inter text-sm font-medium mb-6"
          >
            🚀 Technical Arsenal
          </motion.span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-space font-bold text-gradient mb-6">
            Skills & Technologies
          </h2>
          
          <p className="text-white/70 font-inter text-lg max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit spanning programming, agricultural technology, research methodologies, 
            and leadership skills developed through hands-on experience and continuous learning.
          </p>
        </motion.div>

        {/* Infinite Scrolling Tech Categories */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl sm:text-3xl font-space font-bold text-white mb-8 text-center"
          >
            Technology Stack
          </motion.h3>
          
          {/* Programming Languages Row */}
          <InfiniteScroll
            items={TECH_CATEGORIES.PROGRAMMING}
            direction="left"
            speed={30}
            className="mb-6"
            itemClassName="bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20"
          />
          
          {/* Agricultural Technologies Row */}
          <InfiniteScroll
            items={TECH_CATEGORIES.AGRICULTURAL}
            direction="right"
            speed={25}
            className="mb-6"
            itemClassName="bg-gradient-to-r from-accent-emerald/20 to-accent-cyan/20"
          />
          
          {/* Tools & Instruments Row */}
          <InfiniteScroll
            items={TECH_CATEGORIES.TOOLS}
            direction="left"
            speed={35}
            className="mb-6"
            itemClassName="bg-gradient-to-r from-accent-coral/20 to-accent-orange/20"
          />
          
          {/* Soft Skills Row */}
          <InfiniteScroll
            items={TECH_CATEGORIES.SOFT_SKILLS}
            direction="right"
            speed={20}
            className="mb-6"
            itemClassName="bg-gradient-to-r from-accent-orange/20 to-space-gold/20"
          />
        </div>

        {/* Skill Categories Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                px-6 py-3 rounded-full font-inter font-medium text-sm transition-all duration-300
                ${selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-space-blue shadow-lg`
                  : 'glass text-white hover:bg-white/20'
                }
              `}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: 0.8 + index * 0.1,
                type: "spring",
                stiffness: 100
              }}
            >
              <SkillCard skill={skill} />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <p className="text-white/70 font-inter text-lg mb-6 max-w-2xl mx-auto">
            Always learning and expanding my skillset. Interested in collaborating on innovative projects?
          </p>
          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 30px rgba(255, 215, 0, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-space-gold to-accent-purple text-space-blue font-inter font-semibold text-lg rounded-full hover:from-accent-purple hover:to-space-gold transition-all duration-300"
          >
            Let's Work Together
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
