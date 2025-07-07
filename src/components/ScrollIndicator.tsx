import React from 'react';
import { motion } from 'framer-motion';

interface ScrollIndicatorProps {
  currentSection: number;
  totalSections: number;
}

const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ currentSection, totalSections }) => {
  // Section icons and names
  const sections = [
    { name: 'About', icon: '📖' },
    { name: 'Skills', icon: '⚒️' },
    { name: 'Projects', icon: '🏗️' },
    { name: 'Achievements', icon: '🏆' },
    { name: 'Experience', icon: '⏳' },
    { name: 'Contact', icon: '✉️' }
  ];

  return (
    <motion.div
      className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="bg-minecraft-obsidian border-3 border-minecraft-stone p-3 rounded-lg shadow-minecraft">
        <div className="space-y-3">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ x: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: currentSection === index ? [1, 1.05, 1] : 1,
                transition: {
                  duration: 1.5,
                  repeat: currentSection === index ? Infinity : 0,
                  repeatType: "reverse"
                }
              }}
              onClick={() => {
                window.scrollTo({
                  top: index * window.innerHeight,
                  behavior: 'smooth',
                });
              }}
            >
              <div
                className={`w-8 h-8 border-2 border-black flex items-center justify-center ${
                  currentSection === index 
                    ? 'bg-minecraft-gold animate-pulse-slow' 
                    : currentSection > index 
                      ? 'bg-minecraft-emerald' 
                      : 'bg-minecraft-button-default'
                }`}
              >
                <span className="text-sm">{section.icon}</span>
              </div>
              <span className={`font-minecraft text-xs ${
                currentSection === index 
                  ? 'text-minecraft-gold' 
                  : 'text-minecraft-text-secondary'
              } hidden lg:block`}>
                {section.name}
              </span>
            </motion.div>
          ))}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 w-full bg-minecraft-stone border-2 border-black h-4 relative">
          <motion.div
            className="h-full bg-minecraft-gold"
            animate={{ width: `${((currentSection + 1) / totalSections) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
          
          {/* Progress Indicator */}
          <motion.div
            className="absolute top-0 bottom-0 w-2 bg-minecraft-diamond border-r-2 border-black"
            animate={{ 
              left: `${((currentSection + 1) / totalSections) * 100}%`,
              translateX: "-100%" 
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        
        <div className="mt-2 text-center">
          <span className="font-minecraft text-xs text-minecraft-text-accent">
            LEVEL {currentSection + 1}/{totalSections}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ScrollIndicator;