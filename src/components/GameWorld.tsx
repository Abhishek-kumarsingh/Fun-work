import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import AchievementsSection from './AchievementsSection';
import ExperienceSection from './ExperienceSection';
import ContactSection from './ContactSection';

const GameWorld: React.FC = () => {
  const [activeSection, setActiveSection] = useState('about');

  const sections = {
    about: AboutSection,
    skills: SkillsSection,
    projects: ProjectsSection,
    achievements: AchievementsSection,
    experience: ExperienceSection,
    contact: ContactSection,
  };

  const ActiveComponent = sections[activeSection as keyof typeof sections];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-b from-minecraft-sky to-minecraft-grass relative"
    >
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <motion.main
        key={activeSection}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
        className="pt-20 pb-8"
      >
        <ActiveComponent />
      </motion.main>
    </motion.div>
  );
};

export default GameWorld;