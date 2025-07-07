import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pickaxe, Sword, Shield, Github, Linkedin, Mail, MapPin, Phone, Award, Briefcase, GraduationCap } from 'lucide-react';
import MinecraftAutoplay from './MinecraftAutoplay';
import { personalInfo } from '../data/personalInfo';

interface StartScreenProps {
  onStartGame: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  const [showInfo, setShowInfo] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center relative bg-gradient-to-b from-background-light to-background-dark overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/10 via-secondary/30 to-background-light opacity-60 pointer-events-none" />
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 flex flex-col items-center">
        {/* Main Title */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center mb-10"
        >
          <h1 className="font-pixel text-4xl md:text-6xl text-primary-dark mb-2 tracking-tight drop-shadow-lg">
            {personalInfo.name}
          </h1>
          <h2 className="font-sans text-xl md:text-2xl text-accent font-semibold mb-4 tracking-wide">
            Portfolio
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="font-sans text-base md:text-lg text-text-secondary mt-4 max-w-xl mx-auto"
          >
            Welcome! Explore my skills, projects, and experience in a modern, interactive portfolio.
          </motion.p>
        </motion.div>
        {/* Buttons Container */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onStartGame}
            className="font-sans text-lg px-8 py-3 rounded-lg bg-primary text-white shadow-lg hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-accent transition"
          >
            Start Adventure
          </motion.button>
          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowInfo(!showInfo)}
            className="font-sans text-lg px-8 py-3 rounded-lg bg-accent text-white shadow-lg hover:bg-accent-emerald focus:outline-none focus:ring-2 focus:ring-primary transition"
          >
            {showInfo ? 'Hide Info' : 'Player Info'}
          </motion.button>
        </div>
        {/* Player Info Card */}
        <AnimatePresence>
          {showInfo && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl bg-white/90 border border-border rounded-xl shadow-xl p-6 mb-8 backdrop-blur-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column - Contact Info */}
                <div className="space-y-4">
                  <h3 className="font-sans text-lg text-primary font-semibold mb-2 border-b border-accent pb-1">
                    Contact
                  </h3>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <MapPin size={20} />
                    <span className="font-sans text-base">{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Phone size={20} />
                    <span className="font-sans text-base">{personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Mail size={20} />
                    <span className="font-sans text-base">{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Linkedin size={20} />
                    <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent font-sans text-base underline">LinkedIn</a>
                  </div>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <Github size={20} />
                    <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent font-sans text-base underline">GitHub</a>
                  </div>
                </div>
                {/* Right Column - Achievements */}
                <div className="space-y-4">
                  <h3 className="font-sans text-lg text-primary font-semibold mb-2 border-b border-accent pb-1">
                    Achievements
                  </h3>
                  <div className="flex items-start gap-3 text-text-secondary">
                    <GraduationCap className="mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-sans text-base text-primary font-semibold">B.Tech in Computer Science</h4>
                      <p className="font-sans text-sm text-text-secondary">College of Engineering Roorkee</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-text-secondary">
                    <Briefcase size={20} />
                    <div>
                      <h4 className="font-sans text-base text-primary font-semibold">Frontend Developer Intern</h4>
                      <p className="font-sans text-sm text-text-secondary">IIT Roorkee</p>
                    </div>
                  </div>
                  {/* Add more achievements as needed */}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StartScreen;