import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  Building,
  ChevronRight,
  Code,
  BarChart3,
  Database,
  Lightbulb
} from 'lucide-react';

const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      id: 1,
      company: 'IIT Roorkee',
      position: 'Frontend Development Intern',
      duration: 'June - August 2024',
      location: 'Roorkee, India',
      type: 'Internship',
      description: 'Developed interactive maps and 3D user interfaces for research applications. Worked on cutting-edge visualization technologies.',
      technologies: ['React.js', 'Three.js', 'Maps API', 'TypeScript'],
      achievements: [
        'Built interactive 3D mapping interface',
        'Improved UI performance by 40%',
        'Integrated real-time data visualization',
        'Collaborated with research team'
      ],
      icon: Code,
      color: 'minecraft-emerald'
    },
    {
      id: 2,
      company: 'National Institute of Health',
      position: 'Data Analytics Intern',
      duration: 'March - May 2024',
      location: 'Remote',
      type: 'Internship',
      description: 'Specialized in Python-based data analytics and created comprehensive data visualizations for health research projects.',
      technologies: ['Python', 'Pandas', 'Matplotlib', 'Jupyter', 'SQL'],
      achievements: [
        'Analyzed health datasets (10k+ records)',
        'Created automated reporting system',
        'Developed predictive models',
        'Presented findings to stakeholders'
      ],
      icon: BarChart3,
      color: 'minecraft-diamond'
    },
    {
      id: 3,
      company: 'Central Building Research Institute',
      position: 'Research Assistant',
      duration: 'December 2023 - February 2024',
      location: 'Roorkee, India',
      type: 'Research',
      description: 'Worked on carbon footprint dashboard development and sustainable building research. Contributed to environmental impact studies.',
      technologies: ['React.js', 'Chart.js', 'Node.js', 'MongoDB'],
      achievements: [
        'Developed carbon tracking dashboard',
        'Researched sustainable materials',
        'Published research findings',
        'Received recognition for contributions'
      ],
      icon: Lightbulb,
      color: 'minecraft-grass'
    }
  ];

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
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-primary-dark mb-2">
            Experience
          </h2>
          <p className="font-sans text-base text-text-secondary">
            My professional journey and achievements
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-border" />
          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -100 : 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ delay: index * 0.3, duration: 0.8, type: "spring", stiffness: 100 }}
                  className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center shadow-lg">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  {/* Experience Card */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${isEven ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}> 
                    <motion.div
                      whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                      className="bg-secondary border border-border rounded-lg p-6 shadow-md relative"
                    >
                      {/* Company Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-sans text-lg text-primary font-semibold mb-1">
                            {exp.position}
                          </h3>
                          <div className="flex items-center mb-2">
                            <Building className="w-3 h-3 text-accent mr-2" />
                            <span className="font-sans text-sm text-text-secondary">
                              {exp.company}
                            </span>
                          </div>
                        </div>
                        <div className="font-sans text-xs bg-accent text-white px-2 py-1 rounded-full">
                          {exp.type}
                        </div>
                      </div>
                      {/* Duration & Location */}
                      <div className="flex items-center gap-4 mb-4 text-xs">
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 text-accent mr-1" />
                          <span className="font-sans text-text-secondary">{exp.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-3 h-3 text-accent mr-1" />
                          <span className="font-sans text-text-secondary">{exp.location}</span>
                        </div>
                      </div>
                      {/* Description */}
                      <p className="font-sans text-base text-text-secondary mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      {/* Technologies */}
                      <div className="mb-4">
                        <span className="font-sans text-xs text-primary font-semibold mr-2">Technologies:</span>
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="font-sans text-xs bg-primary-light text-white px-2 py-1 rounded border border-border mr-1 mb-1 inline-block">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {/* Achievements */}
                      <ul className="list-disc pl-5 space-y-1">
                        {exp.achievements.map((ach, i) => (
                          <li key={i} className="font-sans text-sm text-text-secondary">{ach}</li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="parchment p-8 max-w-3xl mx-auto">
            <h3 className="font-pixel text-lg text-minecraft-obsidian mb-6">
              EXPERIENCE GAINED
            </h3>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total Experience', value: '12+ Months' },
                { label: 'Projects Delivered', value: '8+' },
                { label: 'Technologies', value: '15+' },
                { label: 'Collaborations', value: '25+' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.5 + index * 0.1, duration: 0.5 }}
                  className="bg-minecraft-dirt border-2 border-minecraft-obsidian p-3"
                >
                  <div className="font-pixel text-lg text-minecraft-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="font-pixel text-xs text-white">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="font-pixel text-sm text-minecraft-dirt leading-relaxed">
              Through internships and research positions, I've gained hands-on experience 
              in frontend development, data analytics, and research methodologies. 
              Each role has contributed unique skills and perspectives to my professional toolkit.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ExperienceSection;