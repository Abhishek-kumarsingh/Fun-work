import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderOpen, 
  ExternalLink, 
  Github, 
  MapPin, 
  Shield, 
  BarChart3,
  X,
  Calendar,
  Code,
  Users
} from 'lucide-react';

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Uttarakhand Disaster Management App',
      description: 'A comprehensive disaster management system built with React Native, featuring real-time geolocation alerts and emergency response coordination.',
      icon: MapPin,
      color: 'minecraft-redstone',
      tech: ['React Native', 'Geolocation API', 'Firebase', 'Maps API'],
      features: [
        'Real-time disaster alerts',
        'Emergency contact system',
        'Location-based services',
        'Offline functionality'
      ],
      status: 'Production',
      year: '2024',
      team: '4 members'
    },
    {
      id: 2,
      title: 'Dynamic Admin Dashboard',
      description: 'A feature-rich admin dashboard with JWT authentication, interactive charts, and comprehensive user management system.',
      icon: BarChart3,
      color: 'minecraft-emerald',
      tech: ['React.js', 'Chart.js', 'JWT', 'Node.js', 'Express'],
      features: [
        'JWT Authentication',
        'Interactive data visualization',
        'User role management',
        'Real-time analytics'
      ],
      status: 'Live',
      year: '2024',
      team: '2 members'
    },
    {
      id: 3,
      title: 'Threat Zone Prediction System',
      description: 'An advanced threat detection system using React and D3.js for data visualization and predictive analytics.',
      icon: Shield,
      color: 'minecraft-diamond',
      tech: ['React.js', 'D3.js', 'Python', 'Machine Learning', 'APIs'],
      features: [
        'Predictive analytics',
        'Interactive visualizations',
        'Machine learning integration',
        'Threat mapping'
      ],
      status: 'Development',
      year: '2024',
      team: '3 members'
    }
  ];

  const handleProjectClick = (projectId: number) => {
    setSelectedProject(projectId);
  };

  const closeModal = () => {
    setSelectedProject(null);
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
            <FolderOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-primary-dark mb-2">
            Projects
          </h2>
          <p className="font-sans text-base text-text-secondary">
            Click a project to see more details
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, rotateY: -30 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                className="bg-secondary border border-border rounded-lg p-6 cursor-pointer relative shadow-md"
                onClick={() => handleProjectClick(project.id)}
              >
                {/* Project Icon */}
                <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                {/* Project Info */}
                <div className="text-center">
                  <h3 className="font-sans text-lg text-primary font-semibold mb-3 leading-tight">
                    {project.title}
                  </h3>
                  <p className="font-sans text-base text-text-secondary mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  {/* Tech Stack Preview */}
                  <div className="flex flex-wrap justify-center gap-1 mb-4">
                    {project.tech.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="font-sans text-xs bg-primary-light text-white px-2 py-1 rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="font-sans text-xs text-text-secondary">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                  {/* Status Badge */}
                  <div className={`inline-block font-sans text-xs px-3 py-1 border border-border rounded-full ${
                    project.status === 'Production' ? 'bg-accent-emerald text-white' :
                    project.status === 'Live' ? 'bg-accent text-white' :
                    'bg-error text-white'
                  }`}>
                    {project.status}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white/95 border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject)!;
                  const Icon = project.icon;
                  
                  return (
                    <>
                      {/* Close Button */}
                      <button
                        onClick={closeModal}
                        className="absolute top-4 right-4 w-8 h-8 bg-error border-2 border-border flex items-center justify-center hover:bg-text-secondary transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>

                      {/* Project Header */}
                      <div className="text-center mb-8">
                        <div className={`w-16 h-16 bg-${project.color} border-4 border-border mx-auto mb-4 flex items-center justify-center`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-pixel text-xl text-primary-dark mb-2">
                          {project.title}
                        </h3>
                        <p className="font-sans text-base text-text-secondary leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Project Stats */}
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="text-center">
                          <Calendar className="w-6 h-6 text-accent-gold mx-auto mb-2" />
                          <div className="font-pixel text-xs text-primary-dark">{project.year}</div>
                        </div>
                        <div className="text-center">
                          <Users className="w-6 h-6 text-accent-emerald mx-auto mb-2" />
                          <div className="font-pixel text-xs text-primary-dark">{project.team}</div>
                        </div>
                        <div className="text-center">
                          <Code className="w-6 h-6 text-accent-diamond mx-auto mb-2" />
                          <div className="font-pixel text-xs text-primary-dark">{project.tech.length} Tech</div>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-8">
                        <h4 className="font-pixel text-sm text-primary-dark mb-4">KEY FEATURES</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {project.features.map((feature, index) => (
                            <div key={index} className="flex items-center">
                              <div className="w-2 h-2 bg-accent-emerald border border-border mr-3 flex-shrink-0" />
                              <span className="font-pixel text-xs text-text-secondary">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mb-8">
                        <h4 className="font-pixel text-sm text-primary-dark mb-4">TECH STACK</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech, index) => (
                            <span
                              key={index}
                              className="font-pixel text-xs bg-primary-light text-white px-3 py-2 border-2 border-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex justify-center space-x-4">
                        <button className="bg-accent-emerald hover:bg-accent-grass flex items-center text-white font-sans text-sm px-4 py-2 rounded-lg transition-colors">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          VIEW LIVE
                        </button>
                        <button className="bg-primary-dark hover:bg-primary-light flex items-center text-white font-sans text-sm px-4 py-2 rounded-lg transition-colors">
                          <Github className="w-4 h-4 mr-2" />
                          VIEW CODE
                        </button>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ProjectsSection;