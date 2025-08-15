import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTypewriter, useCountUp } from '@/hooks/useScrollAnimation';
import { PERSONAL_INFO, PROFESSIONAL_SUMMARY, STATISTICS } from '@/utils/constants';

const Hero: React.FC = () => {
  const [, setIsLoaded] = useState(false);
  
  // Typewriter effects
  const { displayText: nameText, isComplete: nameComplete } = useTypewriter(PERSONAL_INFO.name, 100);
  const { displayText: titleText, isComplete: titleComplete } = useTypewriter(
    nameComplete ? PERSONAL_INFO.title : '', 80
  );
  const { displayText: subtitleText } = useTypewriter(
    titleComplete ? PERSONAL_INFO.subtitle : '', 60
  );

  // Counter animations
  const { count: papersCount, startAnimation: startPapers } = useCountUp(STATISTICS.researchPapers, 2000);
  const { count: awardsCount, startAnimation: startAwards } = useCountUp(STATISTICS.competitionAwards, 1500);
  const { count: studentsCount, startAnimation: startStudents } = useCountUp(STATISTICS.studentsMentored, 2500);
  const { count: growthCount, startAnimation: startGrowth } = useCountUp(STATISTICS.revenueGrowth, 2000);

  useEffect(() => {
    setIsLoaded(true);
    
    // Start counter animations after a delay
    const timer = setTimeout(() => {
      startPapers();
      startAwards();
      startStudents();
      startGrowth();
    }, 2000);

    return () => clearTimeout(timer);
  }, [startPapers, startAwards, startStudents, startGrowth]);

  

  const statsData = [
    { label: "Research Papers", value: papersCount, suffix: "+" },
    { label: "Competition Awards", value: awardsCount, suffix: "" },
    { label: "Students Mentored", value: studentsCount, suffix: "+" },
    { label: "Revenue Growth", value: growthCount, suffix: "%" }
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient animate-gradient bg-[length:400%_400%]" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-20 h-20 border border-white/20 rounded-full`}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Content Column */}
          <div className="text-center lg:text-left">
            
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 font-inter text-sm font-medium">
                👋 Hello! I'm
              </span>
            </motion.div>

            {/* Name with Typewriter Effect */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="font-space font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4"
            >
              <span className="text-gradient">
                {nameText}
                {!nameComplete && (
                  <span className="animate-blink text-space-gold">|</span>
                )}
              </span>
            </motion.h1>

            {/* Title with Typewriter Effect */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="font-inter font-semibold text-xl sm:text-2xl lg:text-3xl text-white/90 mb-2"
            >
              {titleText}
              {nameComplete && !titleComplete && (
                <span className="animate-blink text-space-gold">|</span>
              )}
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2.5 }}
              className="font-inter text-lg sm:text-xl text-white/80 mb-6"
            >
              {subtitleText}
              {titleComplete && (
                <span className="animate-blink text-space-gold">|</span>
              )}
            </motion.p>

            {/* Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3 }}
              className="font-inter text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              {PROFESSIONAL_SUMMARY}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(255, 215, 0, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-space-gold to-accent-purple text-space-blue font-inter font-semibold text-lg rounded-full hover:from-accent-purple hover:to-space-gold transition-all duration-300"
                onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Research
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white/30 text-white font-inter font-semibold text-lg rounded-full hover:bg-white/10 hover:border-space-gold transition-all duration-300"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Collaborate
              </motion.button>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {statsData.map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 4 + index * 0.1, type: "spring", stiffness: 200 }}
                    className="text-2xl sm:text-3xl font-space font-bold text-gradient mb-1"
                  >
                    {stat.value}{stat.suffix}
                  </motion.div>
                  <div className="text-white/60 font-inter text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Profile Column */}
          <div className="relative flex justify-center lg:justify-end">
            
            {/* Main Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                rotate: 0,
                y: [0, -20, 0]
              }}
              transition={{ 
                opacity: { duration: 1, delay: 1 },
                scale: { duration: 1, delay: 1 },
                rotate: { duration: 1, delay: 1 },
                y: {
                  duration: 6,
                  ease: "easeInOut" as const,
                  repeat: Infinity,
                }
              }}
              className="relative z-10"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Geometric Frame */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-space-gold via-accent-purple to-accent-emerald p-1">
                  <div className="w-full h-full rounded-full bg-space-blue/80 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-6xl sm:text-7xl lg:text-8xl">
                      👩‍🔬
                    </div>
                  </div>
                </div>
                
                {/* Rotating Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-white/30"
                />
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-space-gold/20 to-accent-purple/20 blur-xl animate-pulse" />
              </div>
            </motion.div>

            {/* Floating Achievement Badges */}
            {[
              { icon: "🥉", label: "3rd Place", position: { top: "10%", left: "10%" } },
              { icon: "🥈", label: "Silver Medal", position: { top: "20%", right: "10%" } },
              { icon: "🏆", label: "Winner", position: { bottom: "30%", left: "5%" } },
              { icon: "📚", label: "25+ Papers", position: { bottom: "10%", right: "15%" } },
              { icon: "👥", label: "100+ Students", position: { top: "50%", left: "-10%" } },
            ].map((badge, index) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: 0,
                  transition: {
                    delay: 3 + index * 0.2,
                    duration: 0.8,
                    ease: "backOut" as const
                  }
                }}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="absolute w-16 h-16 sm:w-20 sm:h-20 glass rounded-full flex flex-col items-center justify-center text-xs sm:text-sm font-inter font-medium text-white cursor-pointer"
                style={badge.position}
              >
                <span className="text-lg sm:text-xl mb-1">{badge.icon}</span>
                <span className="text-[10px] sm:text-xs text-center leading-tight">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/60"
      >
        <span className="font-inter text-sm mb-2">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
