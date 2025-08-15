import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Experience } from '@/types';
import { useMagneticHover } from '@/hooks/useScrollAnimation';

interface ExperienceCardProps {
  experience: Experience;
  onClick: () => void;
  delay?: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ 
  experience, 
  onClick, 
  delay = 0 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const { elementRef, position } = useMagneticHover(0.2);
  const cardRef = useRef<HTMLDivElement>(null);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Research':
        return 'from-accent-emerald to-accent-cyan';
      case 'Leadership':
        return 'from-accent-purple to-accent-coral';
      case 'Academic':
        return 'from-accent-cyan to-accent-purple';
      case 'Professional':
        return 'from-accent-orange to-space-gold';
      default:
        return 'from-space-gold to-accent-purple';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Research':
        return '🔬';
      case 'Leadership':
        return '👥';
      case 'Academic':
        return '🎓';
      case 'Professional':
        return '💼';
      default:
        return '🌟';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateXValue = (e.clientY - centerY) / 10;
    const rotateYValue = (centerX - e.clientX) / 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const categoryColor = getCategoryColor(experience.category);
  const categoryIcon = getCategoryIcon(experience.category);

  return (
    <motion.div
      ref={elementRef}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      className="relative group cursor-pointer perspective-1000"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <motion.div
        ref={cardRef}
        className="relative glass backdrop-blur-lg border border-white/20 rounded-xl p-6 overflow-hidden"
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        whileHover={{
          scale: 1.02,
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Animated Background Gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${categoryColor} opacity-0 rounded-xl`}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Glowing Border Effect */}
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
        <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <motion.div
                className="text-2xl"
                animate={isHovered ? { 
                  rotate: [0, -10, 10, 0],
                  scale: [1, 1.1, 1]
                } : {}}
                transition={{ duration: 0.5 }}
              >
                {categoryIcon}
              </motion.div>
              <div>
                <span className={`px-3 py-1 bg-gradient-to-r ${categoryColor} text-space-blue text-xs font-inter font-medium rounded-full`}>
                  {experience.category}
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-space-gold font-inter font-semibold text-sm">
                {experience.period.start}
              </div>
              <div className="text-white/60 font-inter text-xs">
                {experience.period.end}
              </div>
            </div>
          </div>

          {/* Title and Organization */}
          <h3 className="font-space font-bold text-lg text-white mb-2 group-hover:text-gradient transition-all duration-300">
            {experience.title}
          </h3>
          
          <p className="text-white/80 font-inter text-sm mb-4">
            {experience.organization}
          </p>

          {/* Description */}
          <p className="text-white/70 font-inter text-sm mb-4 leading-relaxed line-clamp-3">
            {experience.description}
          </p>

          {/* Key Achievements Preview */}
          <div className="mb-4">
            <h4 className="text-white font-inter font-medium text-sm mb-2">
              Key Highlights
            </h4>
            <ul className="space-y-1">
              {experience.achievements.slice(0, 2).map((achievement, index) => (
                <li key={index} className="flex items-start space-x-2 text-white/60 font-inter text-xs">
                  <span className="text-space-gold mt-1 text-xs">•</span>
                  <span className="line-clamp-1">{achievement}</span>
                </li>
              ))}
              {experience.achievements.length > 2 && (
                <li className="text-white/40 font-inter text-xs italic">
                  +{experience.achievements.length - 2} more achievements...
                </li>
              )}
            </ul>
          </div>

          {/* Metrics */}
          {experience.metrics && (
            <div className="grid grid-cols-2 gap-3 mb-4">
              {experience.metrics.slice(0, 2).map((metric, index) => (
                <div key={index} className="text-center p-2 bg-white/5 rounded-lg">
                  <div className="text-lg font-space font-bold text-gradient mb-1">
                    {metric.value}
                  </div>
                  <div className="text-white/60 font-inter text-xs">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {experience.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-white/10 text-white/80 font-inter text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
            {experience.skills.length > 3 && (
              <span className="px-2 py-1 bg-white/10 text-white/60 font-inter text-xs rounded-full">
                +{experience.skills.length - 3}
              </span>
            )}
          </div>

          {/* Call to Action */}
          <motion.div
            className="flex items-center justify-between"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-white/60 font-inter text-sm">
              Click to view details
            </span>
            <motion.svg
              className="w-5 h-5 text-space-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={isHovered ? { x: 5 } : { x: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-space-gold rounded-full opacity-0"
              animate={isHovered ? {
                opacity: [0, 1, 0],
                y: [0, -30],
                x: [0, Math.random() * 20 - 10],
                scale: [0, 1, 0],
              } : {}}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: isHovered ? Infinity : 0,
              }}
              style={{
                left: `${20 + i * 15}%`,
                bottom: '20%',
              }}
            />
          ))}
        </div>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0"
          animate={isHovered ? {
            x: ['-100%', '100%'],
            opacity: [0, 1, 0],
          } : {}}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
};

export default ExperienceCard;
