import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Backpack, ChevronUp, Menu, X } from 'lucide-react';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import AchievementsSection from './AchievementsSection';
import ExperienceSection from './ExperienceSection';
import ContactSection from './ContactSection';
import ScrollIndicator from './ScrollIndicator';
import InventoryUI from './InventoryUI';
import MinecraftAutoplay from './MinecraftAutoplay';
import { personalInfo } from '../data/personalInfo';

const ScrollingWorld: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [showInventory, setShowInventory] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMinigame, setShowMinigame] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Calculate current section based on scroll position
      const windowHeight = window.innerHeight;
      const sectionIndex = Math.floor(window.scrollY / windowHeight);
      setCurrentSection(Math.min(sectionIndex, 5));
    };

    window.addEventListener('scroll', handleScroll);
    
    // Handle E key to toggle inventory
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'e' || e.key === 'E') {
        setShowInventory(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const sections = [
    { component: AboutSection, bg: 'from-minecraft-sky to-minecraft-grass', title: 'About', icon: '📖' },
    { component: SkillsSection, bg: 'from-minecraft-grass to-minecraft-wood', title: 'Skills', icon: '⚒️' },
    { component: ProjectsSection, bg: 'from-minecraft-wood to-minecraft-stone', title: 'Projects', icon: '🏗️' },
    { component: AchievementsSection, bg: 'from-minecraft-stone to-minecraft-gold', title: 'Achievements', icon: '🏆' },
    { component: ExperienceSection, bg: 'from-minecraft-gold to-minecraft-emerald', title: 'Experience', icon: '⏳' },
    { component: ContactSection, bg: 'from-minecraft-emerald to-minecraft-night', title: 'Contact', icon: '✉️' },
  ];
  
  const scrollToSection = (index: number) => {
    const windowHeight = window.innerHeight;
    window.scrollTo({
      top: index * windowHeight,
      behavior: 'smooth'
    });
    setShowMobileMenu(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative"
    >
      {/* Inventory UI */}
      <InventoryUI isOpen={showInventory} onClose={() => setShowInventory(false)} />
      
      {/* Minigame Modal */}
      {showMinigame && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowMinigame(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="w-full max-w-4xl h-[80vh] bg-minecraft-obsidian border-3 border-minecraft-stone rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b-3 border-minecraft-stone">
              <h2 className="font-minecraft text-xl text-minecraft-gold">MINECRAFT PLAYGROUND</h2>
              <button 
                className="w-8 h-8 flex items-center justify-center bg-minecraft-redstone hover:bg-red-700 rounded border-2 border-black"
                onClick={() => setShowMinigame(false)}
              >
                <X size={18} className="text-white" />
              </button>
            </div>
            <div className="h-[calc(80vh-64px)]">
              <MinecraftAutoplay />
            </div>
          </motion.div>
        </motion.div>
      )}
      
      {/* Top Navigation Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 bg-minecraft-obsidian border-b-3 border-minecraft-stone px-4 py-2 flex justify-between items-center"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, type: 'spring' }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-minecraft-dirt border-3 border-black px-4 py-1"
        >
          <span className="font-minecraft text-minecraft-gold text-sm">
            {personalInfo.name.split(' ')[0]}.DEV
          </span>
        </motion.div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-2">
          {sections.map((section, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1 font-minecraft text-xs border-2 border-black ${
                currentSection === index 
                  ? 'bg-minecraft-gold text-black' 
                  : 'bg-minecraft-button-default text-white hover:bg-minecraft-button-hover'
              }`}
              onClick={() => scrollToSection(index)}
            >
              <span className="mr-1">{section.icon}</span>
              {section.title}
            </motion.button>
          ))}
        </div>
        
        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-minecraft-button-default hover:bg-minecraft-button-hover border-2 border-black flex items-center justify-center"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? (
              <X size={20} className="text-white" />
            ) : (
              <Menu size={20} className="text-white" />
            )}
          </motion.button>
        </div>
      </motion.div>
      
      {/* Mobile Navigation Menu */}
      {showMobileMenu && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-14 left-0 right-0 z-50 bg-minecraft-menu border-b-3 border-minecraft-stone py-2 md:hidden"
        >
          <div className="flex flex-col space-y-2 px-4">
            {sections.map((section, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-3 py-2 font-minecraft text-sm border-2 border-black flex items-center ${
                  currentSection === index 
                    ? 'bg-minecraft-gold text-black' 
                    : 'bg-minecraft-button-default text-white hover:bg-minecraft-button-hover'
                }`}
                onClick={() => scrollToSection(index)}
              >
                <span className="mr-2">{section.icon}</span>
                {section.title}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Scroll Indicator */}
      <ScrollIndicator currentSection={currentSection} totalSections={sections.length} />

      {/* Sections */}
      {sections.map((section, index) => {
        const SectionComponent = section.component;
        const isVisible = Math.abs(currentSection - index) <= 1;
        
        return (
          <motion.section
            key={index}
            className={`min-h-screen relative bg-gradient-to-b ${section.bg} flex items-center justify-center pt-16`}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: isVisible ? 1 : 0.3,
              scale: isVisible ? 1 : 0.95
            }}
            transition={{ duration: 0.6 }}
          >
            {/* Section Background Effects */}
            <div className="absolute inset-0 overflow-hidden">
              {/* Floating particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-${2 + (i % 3)} h-${2 + (i % 3)} ${
                    i % 5 === 0 ? 'bg-minecraft-gold' : 
                    i % 5 === 1 ? 'bg-minecraft-diamond' : 
                    i % 5 === 2 ? 'bg-minecraft-emerald' : 
                    i % 5 === 3 ? 'bg-minecraft-redstone' : 
                    'bg-minecraft-iron'
                  } border border-minecraft-obsidian`}
                  style={{
                    left: `${5 + i * 8}%`,
                    top: `${10 + (i % 6) * 15}%`,
                  }}
                  animate={{
                    y: [-10, 10, -10],
                    x: [i % 2 === 0 ? -5 : 5, i % 2 === 0 ? 5 : -5, i % 2 === 0 ? -5 : 5],
                    opacity: [0.3, 0.8, 0.3],
                    rotate: [0, i % 2 === 0 ? 180 : -180, 0],
                  }}
                  transition={{
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            {/* Section Content */}
            <div className="relative z-10 w-full">
              <SectionComponent />
            </div>

            {/* Section Title Indicator */}
            <motion.div
              className="absolute top-20 right-8 bg-minecraft-obsidian border-3 border-minecraft-gold px-6 py-3 shadow-minecraft"
              initial={{ x: 100, opacity: 0 }}
              animate={{ 
                x: currentSection === index ? 0 : 50, 
                opacity: currentSection === index ? 1 : 0.5 
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center">
                <span className="mr-2 text-xl">{section.icon}</span>
                <span className="font-minecraft text-minecraft-gold text-sm">
                  {section.title.toUpperCase()}
                </span>
              </div>
            </motion.div>
          </motion.section>
        );
      })}

      {/* Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col space-y-3">
        {/* Inventory Button */}
        <motion.button
          className="w-12 h-12 bg-minecraft-wood border-3 border-black flex items-center justify-center shadow-minecraft-button"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowInventory(true)}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
        >
          <Backpack size={20} className="text-white" />
        </motion.button>
        
        {/* Minigame Button */}
        <motion.button
          className="w-12 h-12 bg-minecraft-grass border-3 border-black flex items-center justify-center shadow-minecraft-button"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowMinigame(true)}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.3 }}
        >
          <span className="text-xl">🎮</span>
        </motion.button>
        
        {/* Scroll to Top Button */}
        <motion.button
          className="w-12 h-12 bg-minecraft-gold border-3 border-black flex items-center justify-center shadow-minecraft-button"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          animate={{
            opacity: scrollY > 300 ? 1 : 0,
            scale: scrollY > 300 ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <ChevronUp size={20} className="text-black" />
        </motion.button>
      </div>
      
      {/* Keyboard Shortcuts Help */}
      <motion.div
        className="fixed bottom-8 left-8 z-40 bg-minecraft-menu p-3 border-2 border-minecraft-stone rounded"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <p className="font-minecraft text-xs text-minecraft-text-primary mb-1">Keyboard Shortcuts:</p>
        <p className="font-minecraft text-xs text-minecraft-text-secondary">Press <span className="text-minecraft-gold">E</span> to open inventory</p>
        <p className="font-minecraft text-xs text-minecraft-text-secondary">Press <span className="text-minecraft-gold">ESC</span> to return to start</p>
      </motion.div>
    </motion.div>
  );
};

export default ScrollingWorld;