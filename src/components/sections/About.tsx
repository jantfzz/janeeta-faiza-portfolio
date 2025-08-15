import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFESSIONAL_SUMMARY, ACHIEVEMENTS } from '@/utils/constants';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState('story');
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  // Counter animations
  const { count: gpaCount, startAnimation: startGpa } = useCountUp(3.63, 2000, 0);
  const { count: yearsCount, startAnimation: startYears } = useCountUp(4, 1500, 0);
  const { count: projectsCount, startAnimation: startProjects } = useCountUp(15, 2500, 0);

  React.useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        startGpa();
        startYears();
        startProjects();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, startGpa, startYears, startProjects]);

  const tabs = [
    { id: 'story', label: 'My Story', icon: '📖' },
    { id: 'journey', label: 'Academic Journey', icon: '🎓' },
    { id: 'achievements', label: 'Achievements', icon: '🏆' },
    { id: 'values', label: 'Values & Vision', icon: '💡' }
  ];

  const educationTimeline = [
    {
      year: '2021-2025',
      title: 'Bio-Agricultural Engineering',
      institution: 'Institut Teknologi Bandung',
      gpa: '3.63/4.00',
      highlights: ['Dean\'s List Student', 'Research Excellence Award', 'Leadership Program Graduate']
    },
    {
      year: '2018-2021',
      title: 'High School',
      institution: 'SMAN 1 Bandung',
      gpa: '95.2/100',
      highlights: ['Valedictorian', 'Science Olympiad Winner', 'Student Council President']
    }
  ];

  const personalValues = [
    {
      title: 'Sustainability First',
      description: 'Committed to developing agricultural solutions that preserve our planet for future generations.',
      icon: '🌱'
    },
    {
      title: 'Innovation Through Research',
      description: 'Believing that rigorous research and innovative thinking can solve complex agricultural challenges.',
      icon: '🔬'
    },
    {
      title: 'Collaborative Leadership',
      description: 'Leading by example and empowering others to achieve collective success.',
      icon: '🤝'
    },
    {
      title: 'Continuous Learning',
      description: 'Embracing every opportunity to expand knowledge and skills in emerging technologies.',
      icon: '📚'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'story':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-space font-bold text-white mb-4">
                  Passionate About Sustainable Agriculture
                </h3>
                <div className="space-y-4 text-white/80 font-inter leading-relaxed">
                  <p>
                    Growing up in Indonesia, I witnessed firsthand the challenges facing our agricultural 
                    sector - from climate change impacts to food security concerns. This sparked my 
                    passion for bio-agricultural engineering and sustainable farming solutions.
                  </p>
                  <p>
                    {PROFESSIONAL_SUMMARY}
                  </p>
                  <p>
                    My journey has been driven by a simple yet powerful belief: that through innovative 
                    research and collaborative leadership, we can create agricultural technologies that 
                    not only increase productivity but also protect our environment.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative glass p-8 rounded-2xl"
                >
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <motion.div
                        className="text-3xl font-space font-bold text-gradient mb-2"
                        animate={{ scale: isVisible ? [1, 1.1, 1] : 1 }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {gpaCount.toFixed(2)}
                      </motion.div>
                      <div className="text-white/60 font-inter text-sm">Current GPA</div>
                    </div>
                    <div className="text-center">
                      <motion.div
                        className="text-3xl font-space font-bold text-gradient mb-2"
                        animate={{ scale: isVisible ? [1, 1.1, 1] : 1 }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      >
                        {yearsCount}+
                      </motion.div>
                      <div className="text-white/60 font-inter text-sm">Years Experience</div>
                    </div>
                    <div className="text-center col-span-2">
                      <motion.div
                        className="text-3xl font-space font-bold text-gradient mb-2"
                        animate={{ scale: isVisible ? [1, 1.1, 1] : 1 }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                      >
                        {projectsCount}+
                      </motion.div>
                      <div className="text-white/60 font-inter text-sm">Projects Completed</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        );

      case 'journey':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-space font-bold text-white text-center mb-8">
              Educational Timeline
            </h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-space-gold to-accent-purple opacity-50"></div>
              
              {educationTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative flex items-start space-x-6 mb-12"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-space-gold to-accent-purple rounded-full flex items-center justify-center flex-shrink-0 border-4 border-space-blue">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="glass p-6 rounded-xl flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-space font-bold text-white mb-1">
                          {item.title}
                        </h4>
                        <p className="text-white/80 font-inter">{item.institution}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-space-gold font-inter font-semibold">{item.year}</div>
                        <div className="text-white/60 font-inter text-sm">{item.gpa}</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/10 text-white/80 font-inter text-sm rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 'achievements':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-space font-bold text-white text-center mb-8">
              Recognition & Awards
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACHIEVEMENTS.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass p-6 rounded-xl text-center hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-4xl mb-4">
                    {achievement.position.includes('1st') || achievement.position.includes('Winner') ? '🥇' :
                     achievement.position.includes('2nd') || achievement.position.includes('Silver') ? '🥈' :
                     achievement.position.includes('3rd') ? '🥉' : '🏆'}
                  </div>
                  <h4 className="font-space font-bold text-white mb-2">{achievement.title}</h4>
                  <p className="text-space-gold font-inter font-semibold text-sm mb-2">
                    {achievement.position}
                  </p>
                  <p className="text-white/60 font-inter text-sm mb-2">
                    {achievement.organization} • {achievement.year}
                  </p>
                  <p className="text-white/70 font-inter text-xs leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 'values':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <h3 className="text-2xl font-space font-bold text-white mb-4">
                Core Values & Vision
              </h3>
              <p className="text-white/70 font-inter text-lg max-w-2xl mx-auto">
                The principles that guide my research, leadership, and approach to sustainable agriculture.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {personalValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                  className="glass p-6 rounded-xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{value.icon}</div>
                    <div>
                      <h4 className="font-space font-bold text-white mb-2">{value.title}</h4>
                      <p className="text-white/70 font-inter text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden" ref={elementRef}>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-80 h-80 bg-gradient-to-bl from-space-gold/10 to-accent-emerald/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-40 w-80 h-80 bg-gradient-to-tr from-accent-purple/10 to-accent-cyan/10 rounded-full blur-3xl"></div>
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
            👋 Get to Know Me
          </motion.span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-space font-bold text-gradient mb-6">
            About Janeeta
          </h2>
          
          <p className="text-white/70 font-inter text-lg max-w-3xl mx-auto leading-relaxed">
            Discover the journey, values, and vision driving my passion for sustainable 
            bio-agricultural engineering and research excellence.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center space-x-2 px-6 py-3 rounded-full font-inter font-medium text-sm 
                transition-all duration-300
                ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-space-gold to-accent-purple text-space-blue shadow-lg'
                  : 'glass text-white hover:bg-white/20'
                }
              `}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {renderTabContent()}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-white/70 font-inter text-lg mb-6 max-w-2xl mx-auto">
            Ready to explore my work and discuss potential collaborations in sustainable agriculture?
          </p>
          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 30px rgba(255, 215, 0, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-space-gold to-accent-purple text-space-blue font-inter font-semibold text-lg rounded-full hover:from-accent-purple hover:to-space-gold transition-all duration-300"
          >
            Explore My Experience
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
