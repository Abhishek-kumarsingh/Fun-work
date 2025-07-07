import React from 'react';
import { motion } from 'framer-motion';
import { Scroll, MapPin, Calendar, GraduationCap, ChevronDown } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto"
      >
        {/* Welcome Message */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6 shadow-lg">
            <Scroll className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-pixel text-3xl md:text-4xl text-primary-dark mb-4">
            WELCOME TO MY WORLD
          </h1>
          <p className="font-sans text-base text-text-secondary">
            The Adventure Begins Here
          </p>
        </motion.div>

        {/* Main Story */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.6, duration: 1.2 }}
          className="bg-white/90 border border-border rounded-xl p-8 md:p-12 mb-12 shadow-xl"
        >
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <h2 className="font-sans text-xl text-primary font-semibold mb-4 text-center">
                The Developer's Tale
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4, duration: 1 }}
              className="font-sans text-base text-text-primary leading-relaxed"
            >
              Greetings! I am <span className="text-accent font-bold">Abhishek Kumar Singh</span>, a frontend-focused developer who creates interactive, scalable, and visually compelling web applications.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.8, duration: 1 }}
              className="font-sans text-base text-text-primary leading-relaxed"
            >
              My expertise includes <span className="text-accent-emerald">React.js</span>, <span className="text-accent">Tailwind CSS</span>, and <span className="text-error">data visualization</span>. I craft digital experiences that blend functionality with visual appeal.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2.2, duration: 1 }}
              className="font-sans text-base text-text-primary leading-relaxed"
            >
              Currently, I'm studying at <span className="text-accent font-semibold">College of Engineering Roorkee</span> (2021–2025), mastering computer science and preparing for greater adventures in the digital realm.
            </motion.p>
          </div>
        </motion.div>

        {/* Character Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: MapPin, label: 'Location', value: 'Roorkee, India', color: 'accent-emerald' },
            { icon: Calendar, label: 'Experience', value: '3+ Years', color: 'accent' },
            { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE', color: 'primary' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 2.6 + index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-secondary border border-border rounded-lg text-center p-6 shadow-md"
              >
                <div className={`w-12 h-12 bg-${stat.color} rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-sans text-sm text-primary font-semibold mb-2">{stat.label}</h3>
                <p className="font-sans text-base text-text-secondary">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll Hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center"
          >
            <p className="font-sans text-sm text-text-secondary mb-2">
              Continue the Adventure
            </p>
            <ChevronDown className="w-6 h-6 text-accent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutSection;