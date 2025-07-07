import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Palette, 
  Database, 
  Wrench, 
  Shield, 
  Zap,
  Globe,
  GitBranch,
  ChevronDown
} from 'lucide-react';

const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend Arsenal',
      icon: Code,
      color: 'minecraft-gold',
      skills: [
        { name: 'HTML/CSS/JS', level: 95, icon: '🗡️' },
        { name: 'React.js', level: 90, icon: '⚔️' },
        { name: 'Next.js', level: 85, icon: '🛡️' },
        { name: 'TypeScript', level: 80, icon: '🏹' },
      ]
    },
    {
      title: 'Styling Magic',
      icon: Palette,
      color: 'minecraft-emerald',
      skills: [
        { name: 'Tailwind CSS', level: 95, icon: '🧪' },
        { name: 'UI/UX Design', level: 85, icon: '🔍' },
        { name: 'Responsive Design', level: 90, icon: '📱' },
        { name: 'Animation', level: 80, icon: '✨' },
      ]
    },
    {
      title: 'Backend Powers',
      icon: Database,
      color: 'minecraft-redstone',
      skills: [
        { name: 'Python', level: 85, icon: '🐍' },
        { name: 'C++', level: 80, icon: '⚡' },
        { name: 'MySQL', level: 75, icon: '📦' },
        { name: 'MongoDB', level: 70, icon: '🍃' },
      ]
    },
    {
      title: 'Developer Tools',
      icon: Wrench,
      color: 'minecraft-diamond',
      skills: [
        { name: 'Git/GitHub', level: 90, icon: '🔧' },
        { name: 'Webpack', level: 75, icon: '📦' },
        { name: 'Vite', level: 88, icon: '⚡' },
        { name: 'VS Code', level: 95, icon: '💻' },
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6 shadow-lg">
            <Wrench className="w-10 h-10 text-white" />
          </div>
          <h2 className="font-pixel text-3xl md:text-4xl text-primary-dark mb-4">
            Skills & Tools
          </h2>
          <p className="font-sans text-base text-text-secondary">
            My technical abilities and favorite technologies
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 80, rotateY: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-secondary border border-border rounded-lg p-8 shadow-md relative"
              >
                {/* Category Header */}
                <div className="flex items-center mb-8">
                  <div className={`w-12 h-12 bg-accent rounded-full mr-4 flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-sans text-lg text-primary font-semibold">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: categoryIndex * 0.2 + skillIndex * 0.1, 
                        duration: 0.6 
                      }}
                      className="relative"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <span className="text-xl mr-3">{skill.icon}</span>
                          <span className="font-sans text-base text-primary">
                            {skill.name}
                          </span>
                        </div>
                        <span className="font-sans text-sm text-text-secondary">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Progress Bar */}
                      <div className="w-full bg-background-dark border border-border h-4 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                            duration: 1.5,
                            ease: "easeOut"
                          }}
                          className="h-full bg-accent rounded-full relative"
                        >
                          <motion.div
                            animate={{ x: [-20, 100] }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              ease: "linear",
                              delay: categoryIndex * 0.2 + skillIndex * 0.1 + 2
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Projects', value: '15+', icon: Globe, color: 'accent-emerald' },
            { label: 'Languages', value: '8+', icon: Code, color: 'accent' },
            { label: 'Frameworks', value: '12+', icon: Shield, color: 'primary' },
            { label: 'Tools', value: '20+', icon: GitBranch, color: 'accent' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-secondary border border-border rounded-lg p-4 text-center shadow-md"
              >
                <Icon className={`w-6 h-6 text-white mx-auto mb-2 bg-${stat.color} rounded-full p-1`} />
                <div className="font-sans text-xl text-primary font-semibold mb-1">{stat.value}</div>
                <div className="font-sans text-sm text-text-secondary">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Continue Adventure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center"
          >
            <p className="font-pixel text-xs text-minecraft-dirt mb-2">
              Explore My Creations
            </p>
            <ChevronDown className="w-6 h-6 text-minecraft-gold" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SkillsSection;