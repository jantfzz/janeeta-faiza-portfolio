import React from 'react';
import { motion } from 'framer-motion';

interface InfiniteScrollProps {
  items: string[];
  direction: 'left' | 'right';
  speed: number;
  className?: string;
  itemClassName?: string;
}

const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  items,
  direction,
  speed,
  className = '',
  itemClassName = ''
}) => {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items];
  
  // Calculate animation duration based on speed
  const duration = duplicatedItems.length * (100 / speed);
  
  // Animation variants
  const scrollVariants = {
    animate: {
      x: direction === 'left' ? '-50%' : '50%',
              transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop" as const,
            duration: duration,
            ease: "linear" as const,
          },
        },
    },
  };

  return (
    <div className={`relative overflow-hidden py-4 ${className}`}>
      <motion.div
        className="flex gap-6 w-fit"
        variants={scrollVariants}
        animate="animate"
        style={{
          x: direction === 'left' ? '0%' : '-50%',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <motion.div
            key={`${item}-${index}`}
            whileHover={{
              scale: 1.1,
              y: -5,
              boxShadow: "0 10px 30px rgba(255, 215, 0, 0.3)",
            }}
            className={`
              flex-shrink-0 px-6 py-3 glass backdrop-blur-sm border border-white/20 
              rounded-full text-white font-inter font-medium text-sm whitespace-nowrap
              cursor-pointer transition-all duration-300 hover:border-space-gold/50
              ${itemClassName}
            `}
          >
            <span className="relative z-10">{item}</span>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-space-blue to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-space-blue to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default InfiniteScroll;
