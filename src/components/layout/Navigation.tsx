import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '@/utils/constants';

interface NavigationProps {
  isMobile?: boolean;
  onItemClick?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ isMobile = false, onItemClick }) => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => item.href.replace('#', ''));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    
    if (onItemClick) {
      onItemClick();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: isMobile ? 20 : -20 },
    visible: {
      opacity: 1,
      y: 0,
              transition: {
          duration: 0.5,
          ease: "easeOut" as const
        }
    }
  };

  return (
    <motion.nav
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={isMobile ? 'flex flex-col space-y-4' : 'flex items-center space-x-8'}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.href.replace('#', '');
        
        return (
          <motion.div
            key={item.href}
            variants={itemVariants}
            className="relative"
          >
            <motion.button
              onClick={() => handleNavClick(item.href)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                relative px-4 py-2 font-inter font-medium text-sm lg:text-base
                transition-all duration-300 rounded-lg
                ${isActive 
                  ? 'text-space-gold' 
                  : 'text-white hover:text-space-gold'
                }
                ${isMobile ? 'w-full text-left' : ''}
              `}
            >
              {/* Active indicator for desktop */}
              {!isMobile && isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-space-gold to-accent-purple rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              {/* Active indicator for mobile */}
              {isMobile && isActive && (
                <motion.div
                  layoutId="mobileActiveIndicator"
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-space-gold to-accent-purple rounded-r-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              {/* Hover background */}
              <motion.div
                className="absolute inset-0 rounded-lg bg-white/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              
              <span className="relative z-10">{item.label}</span>
            </motion.button>
            
            {/* Magnetic hover effect for desktop */}
            {!isMobile && (
              <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                whileHover={{
                  boxShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
                }}
                transition={{ duration: 0.2 }}
              />
            )}
          </motion.div>
        );
      })}
      
      {/* CTA Button */}
      <motion.div
        variants={itemVariants}
        className={isMobile ? 'pt-4 border-t border-white/20' : ''}
      >
        <motion.button
          onClick={() => handleNavClick('#contact')}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 30px rgba(255, 215, 0, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          className={`
            relative px-6 py-2.5 bg-gradient-to-r from-space-gold to-accent-purple
            text-space-blue font-inter font-semibold text-sm lg:text-base
            rounded-full overflow-hidden transition-all duration-300
            hover:from-accent-purple hover:to-space-gold
            ${isMobile ? 'w-full' : ''}
          `}
        >
          <motion.div
            className="absolute inset-0 bg-white opacity-0"
            whileHover={{ opacity: 0.1 }}
            transition={{ duration: 0.2 }}
          />
          <span className="relative z-10">Let's Connect</span>
        </motion.button>
      </motion.div>
    </motion.nav>
  );
};

export default Navigation;
