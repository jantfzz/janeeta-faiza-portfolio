import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCES } from '@/utils/constants';
import ExperienceCard from '@/components/ui/ExperienceCard';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Experience as ExperienceType } from '@/types';

const Experience: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedExperience, setSelectedExperience] = useState<ExperienceType | null>(null);
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const categories = [
    { id: 'all', label: 'All Experience', icon: '🌟', color: 'from-space-gold to-accent-purple' },
    { id: 'Research', label: 'Research', icon: '🔬', color: 'from-accent-emerald to-accent-cyan' },
    { id: 'Leadership', label: 'Leadership', icon: '👥', color: 'from-accent-purple to-accent-coral' },
    { id: 'Academic', label: 'Academic', icon: '🎓', color: 'from-accent-cyan to-accent-purple' },
    { id: 'Professional', label: 'Professional', icon: '💼', color: 'from-accent-orange to-space-gold' }
  ];

  const filteredExperiences = selectedCategory === 'all' 
    ? EXPERIENCES 
    : EXPERIENCES.filter(exp => exp.category === selectedCategory);

  // Sort experiences by start date (most recent first)
  const sortedExperiences = [...filteredExperiences].sort((a, b) => {
    const getYear = (period: string) => {
      if (period === 'Present') return new Date().getFullYear();
      return parseInt(period.split(' ')[1] || period);
    };
    return getYear(b.period.start) - getYear(a.period.start);
  });

  return (
    <section id="experience" className="py-20 relative overflow-hidden" ref={elementRef}>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-br from-accent-emerald/10 to-accent-cyan/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -right-40 w-80 h-80 bg-gradient-to-bl from-accent-purple/10 to-accent-coral/10 rounded-full blur-3xl"></div>
        
        {/* Floating geometric shapes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-16 h-16 border border-white/10 rounded-lg"
            style={{
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 2) * 60}%`,
            }}
            animate={{
              rotate: [0, 180, 360],
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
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
            💼 Professional Journey
          </motion.span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-space font-bold text-gradient mb-6">
            Experience & Leadership
          </h2>
          
          <p className="text-white/70 font-inter text-lg max-w-3xl mx-auto leading-relaxed">
            A diverse portfolio of research, leadership, and academic experiences that showcase 
            my commitment to excellence and innovation in bio-agricultural engineering.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center space-x-2 px-6 py-3 rounded-full font-inter font-medium text-sm 
                transition-all duration-300
                ${selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-space-blue shadow-lg`
                  : 'glass text-white hover:bg-white/20'
                }
              `}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-space-gold via-accent-purple to-accent-emerald opacity-30"></div>
          
          {/* Experience Cards */}
          <div className="space-y-12">
            {sortedExperiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <motion.div
                  className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-br from-space-gold to-accent-purple rounded-full border-4 border-space-blue z-20"
                  whileHover={{ scale: 1.2 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(255, 215, 0, 0.4)",
                      "0 0 0 10px rgba(255, 215, 0, 0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                {/* Experience Card */}
                <div className={`w-full md:w-5/12 ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}>
                  <ExperienceCard 
                    experience={experience} 
                    onClick={() => setSelectedExperience(experience)}
                    delay={index * 0.1}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-20"
        >
          <p className="text-white/70 font-inter text-lg mb-6 max-w-2xl mx-auto">
            Looking for opportunities to apply my research expertise and leadership experience 
            to innovative projects in sustainable agriculture.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(255, 215, 0, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-space-gold to-accent-purple text-space-blue font-inter font-semibold text-lg rounded-full hover:from-accent-purple hover:to-space-gold transition-all duration-300"
            >
              View Research Work
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-white/30 text-white font-inter font-semibold text-lg rounded-full hover:bg-white/10 hover:border-space-gold transition-all duration-300"
            >
              Collaborate With Me
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-2xl p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-space font-bold text-gradient mb-2">
                    {selectedExperience.title}
                  </h3>
                  <p className="text-white/80 font-inter text-lg">
                    {selectedExperience.organization}
                  </p>
                  <p className="text-white/60 font-inter text-sm">
                    {selectedExperience.period.start} - {selectedExperience.period.end}
                  </p>
                </div>
                
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="text-white/80 font-inter mb-6 leading-relaxed">
                {selectedExperience.description}
              </p>

              <div className="mb-6">
                <h4 className="text-lg font-inter font-semibold text-white mb-3">
                  Key Achievements
                </h4>
                <ul className="space-y-2">
                  {selectedExperience.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start space-x-2 text-white/70 font-inter text-sm">
                      <span className="text-space-gold mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedExperience.metrics && (
                <div className="grid grid-cols-2 gap-4">
                  {selectedExperience.metrics.map((metric, index) => (
                    <div key={index} className="text-center p-4 glass rounded-lg">
                      <div className="text-2xl font-space font-bold text-gradient mb-1">
                        {metric.value}
                      </div>
                      <div className="text-white/60 font-inter text-sm">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
