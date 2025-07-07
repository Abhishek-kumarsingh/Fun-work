import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Award, 
  Star, 
  Medal, 
  Crown, 
  Zap,
  Target,
  Users,
  BookOpen,
  Briefcase
} from 'lucide-react';

const AchievementsSection: React.FC = () => {
  const achievements = [
    {
      id: 1,
      title: 'Hackathon Champion',
      description: '3rd place in National Hackathon (75+ teams)',
      icon: Trophy,
      color: 'minecraft-gold',
      rarity: 'Legendary',
      date: '2024',
      category: 'Competition'
    },
    {
      id: 2,
      title: 'Government Recognition',
      description: 'Selected for Govt-Sponsored Disaster Project',
      icon: Crown,
      color: 'minecraft-emerald',
      rarity: 'Epic',
      date: '2024',
      category: 'Recognition'
    },
    {
      id: 3,
      title: 'Perfect Scholar',
      description: '10.0 CGPA in High School',
      icon: Star,
      color: 'minecraft-diamond',
      rarity: 'Rare',
      date: '2021',
      category: 'Academic'
    },
    {
      id: 4,
      title: 'Client Satisfaction',
      description: '3 freelance projects with 100% satisfaction',
      icon: Users,
      color: 'minecraft-redstone',
      rarity: 'Epic',
      date: '2023-24',
      category: 'Professional'
    },
    {
      id: 5,
      title: 'Research Excellence',
      description: 'Recognized by CBRI for Research Work',
      icon: BookOpen,
      color: 'minecraft-wood',
      rarity: 'Rare',
      date: '2024',
      category: 'Research'
    },
    {
      id: 6,
      title: 'Internship Success',
      description: 'Multiple prestigious internship selections',
      icon: Briefcase,
      color: 'minecraft-stone',
      rarity: 'Common',
      date: '2023-24',
      category: 'Career'
    }
  ];

  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case 'Legendary':
        return 'border-minecraft-gold bg-gradient-to-br from-minecraft-gold/20 to-minecraft-gold/5 animate-glow';
      case 'Epic':
        return 'border-minecraft-emerald bg-gradient-to-br from-minecraft-emerald/20 to-minecraft-emerald/5';
      case 'Rare':
        return 'border-minecraft-diamond bg-gradient-to-br from-minecraft-diamond/20 to-minecraft-diamond/5';
      default:
        return 'border-minecraft-stone bg-gradient-to-br from-minecraft-stone/20 to-minecraft-stone/5';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4 shadow-lg">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-primary-dark mb-2">
            Achievements
          </h2>
          <p className="font-sans text-base text-text-secondary">
            My proudest milestones and recognitions
          </p>
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Total Achievements', value: achievements.length, icon: Medal },
            { label: 'Competitions Won', value: '3+', icon: Trophy },
            { label: 'Certifications', value: '10+', icon: Award },
            { label: 'Recognition', value: '5+', icon: Star },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-secondary border border-border p-4 text-center rounded-lg shadow-md"
              >
                <Icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <div className="font-sans text-xl text-primary font-semibold mb-1">{stat.value}</div>
                <div className="font-sans text-sm text-text-secondary">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ delay: index * 0.15, duration: 0.8, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
                className="relative p-6 border border-border rounded-xl bg-white/90 shadow-md cursor-pointer overflow-hidden"
              >
                {/* Achievement Icon */}
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-sans text-lg text-primary font-semibold mb-2 text-center">
                    {achievement.title}
                  </h3>
                  <p className="font-sans text-base text-text-secondary mb-2 text-center">
                    {achievement.description}
                  </p>
                  <div className="flex justify-center gap-2 mb-2">
                    <span className="font-sans text-xs bg-accent text-white px-2 py-1 rounded-full">{achievement.rarity}</span>
                    <span className="font-sans text-xs bg-primary-light text-white px-2 py-1 rounded-full">{achievement.date}</span>
                  </div>
                  <div className="font-sans text-xs text-text-secondary text-center">{achievement.category}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="parchment p-6 max-w-2xl mx-auto">
            <h3 className="font-pixel text-lg text-minecraft-obsidian mb-4">
              JOURNEY PROGRESS
            </h3>
            <p className="font-pixel text-sm text-minecraft-dirt leading-relaxed">
              Each achievement represents a milestone in my development journey. 
              From academic excellence to professional recognition, 
              these accomplishments showcase dedication, skill, and continuous growth.
            </p>
            
            {/* Experience Points */}
            <div className="mt-6 flex items-center justify-center">
              <div className="flex items-center bg-minecraft-emerald border-2 border-minecraft-obsidian px-4 py-2">
                <Zap className="w-4 h-4 text-white mr-2" />
                <span className="font-pixel text-sm text-white">
                  EXP: {achievements.length * 150}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AchievementsSection;