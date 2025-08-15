import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Skill } from '@/types';
import { useMagneticHover } from '@/hooks/useScrollAnimation';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { elementRef, position } = useMagneticHover(0.3);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Programming':
        return 'from-accent-cyan to-accent-purple';
      case 'Agricultural':
        return 'from-accent-emerald to-accent-cyan';
      case 'Research':
        return 'from-accent-coral to-accent-orange';
      case 'Management':
        return 'from-accent-purple to-accent-coral';
      case 'Language':
        return 'from-accent-orange to-space-gold';
      default:
        return 'from-space-gold to-accent-purple';
    }
  };

  const categoryColor = getCategoryColor(skill.category);

  return (
    <motion.div
      ref={elementRef}
      className="relative group cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Card Background */}
      <motion.div
        className="relative glass backdrop-blur-lg border border-white/20 rounded-xl p-6 h-full overflow-hidden"
        whileHover={{
          scale: 1.02,
          rotateY: 5,
          rotateX: 5,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Hover Glow Effect */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${categoryColor} opacity-0 rounded-xl`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Animated Border */}
        <motion.div
          className={`absolute inset-0 rounded-xl bg-gradient-to-br ${categoryColor} opacity-0`}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            padding: '1px',
            background: isHovered ? `linear-gradient(135deg, var(--tw-gradient-stops))` : 'transparent',
          }}
        >
          <div className="w-full h-full bg-space-blue/90 rounded-xl" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          {/* Icon and Category */}
          <div className="flex items-center justify-between mb-4">
            <motion.div
              className="text-3xl"
              animate={isHovered ? { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {skill.icon}
            </motion.div>
            <span className={`px-2 py-1 bg-gradient-to-r ${categoryColor} text-space-blue text-xs font-inter font-medium rounded-full`}>
              {skill.category}
            </span>
          </div>

          {/* Skill Name */}
          <h3 className="font-space font-bold text-lg text-white mb-2 group-hover:text-gradient transition-all duration-300">
            {skill.name}
          </h3>

          {/* Description */}
          {skill.description && (
            <p className="text-white/70 font-inter text-sm mb-4 leading-relaxed">
              {skill.description}
            </p>
          )}

          {/* Proficiency Bar */}
          <div className="mb-2">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/80 font-inter text-sm">Proficiency</span>
              <span className="text-space-gold font-inter font-semibold text-sm">
                {skill.proficiency}%
              </span>
            </div>
            
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${categoryColor} rounded-full relative`}
                initial={{ width: 0 }}
                animate={{ width: `${skill.proficiency}%` }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
              >
                {/* Animated shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={isHovered ? { x: ['-100%', '100%'] } : {}}
                  transition={{ duration: 1, repeat: isHovered ? Infinity : 0, ease: "linear" }}
                />
              </motion.div>
            </div>
          </div>

          {/* Skill Level Badge */}
          <div className="flex justify-center mt-4">
            <span className={`
              px-3 py-1 rounded-full text-xs font-inter font-semibold
              ${skill.proficiency >= 90 
                ? 'bg-gradient-to-r from-accent-emerald to-accent-cyan text-space-blue' 
                : skill.proficiency >= 75 
                ? 'bg-gradient-to-r from-space-gold to-accent-orange text-space-blue'
                : skill.proficiency >= 60
                ? 'bg-gradient-to-r from-accent-purple to-accent-coral text-white'
                : 'bg-white/20 text-white/80'
              }
            `}>
              {skill.proficiency >= 90 ? 'Expert' : 
               skill.proficiency >= 75 ? 'Advanced' : 
               skill.proficiency >= 60 ? 'Intermediate' : 'Beginner'}
            </span>
          </div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-space-gold rounded-full opacity-0"
              animate={isHovered ? {
                opacity: [0, 1, 0],
                y: [0, -50],
                x: [0, Math.random() * 20 - 10],
              } : {}}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: isHovered ? Infinity : 0,
              }}
              style={{
                left: `${20 + i * 30}%`,
                bottom: '10%',
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SkillCard;
