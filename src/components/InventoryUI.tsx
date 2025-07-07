import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { skills, projects, certifications } from '../data/personalInfo';

interface InventoryUIProps {
  isOpen: boolean;
  onClose: () => void;
}

type InventoryTab = 'skills' | 'projects' | 'certifications';

const InventoryUI: React.FC<InventoryUIProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<InventoryTab>('skills');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  
  // Map skill categories to Minecraft item types
  const skillTypeMap: Record<string, { icon: string; color: string }> = {
    languages: { icon: '🧪', color: 'bg-minecraft-redstone' },
    frameworks: { icon: '⚒️', color: 'bg-minecraft-iron' },
    databases: { icon: '📦', color: 'bg-minecraft-wood' },
    tools: { icon: '🔧', color: 'bg-minecraft-stone' },
    other: { icon: '📜', color: 'bg-minecraft-sand' },
  };
  
  // Map project status to colors
  const projectStatusColor = (status?: string) => {
    if (!status) return 'bg-minecraft-emerald';
    return status === 'Ongoing' ? 'bg-minecraft-gold' : 'bg-minecraft-emerald';
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={onClose}
        >
          {/* Inventory Container */}
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-full max-w-4xl h-[80vh] bg-minecraft-menu border-3 border-minecraft-stone rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Inventory Header */}
            <div className="bg-minecraft-obsidian p-4 flex items-center justify-between border-b-3 border-minecraft-stone">
              <h2 className="font-minecraft text-xl text-minecraft-text-accent">
                {activeTab === 'skills' && 'SKILLS INVENTORY'}
                {activeTab === 'projects' && 'PROJECTS INVENTORY'}
                {activeTab === 'certifications' && 'CERTIFICATIONS INVENTORY'}
              </h2>
              <button 
                className="w-8 h-8 flex items-center justify-center bg-minecraft-redstone hover:bg-red-700 rounded border-2 border-black"
                onClick={onClose}
              >
                <X size={18} className="text-white" />
              </button>
            </div>
            
            {/* Inventory Tabs */}
            <div className="flex border-b-3 border-minecraft-stone">
              <button 
                className={`px-4 py-2 font-minecraft text-sm ${activeTab === 'skills' 
                  ? 'bg-minecraft-gold text-black' 
                  : 'bg-minecraft-button-default text-white hover:bg-minecraft-button-hover'}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button 
                className={`px-4 py-2 font-minecraft text-sm ${activeTab === 'projects' 
                  ? 'bg-minecraft-gold text-black' 
                  : 'bg-minecraft-button-default text-white hover:bg-minecraft-button-hover'}`}
                onClick={() => setActiveTab('projects')}
              >
                Projects
              </button>
              <button 
                className={`px-4 py-2 font-minecraft text-sm ${activeTab === 'certifications' 
                  ? 'bg-minecraft-gold text-black' 
                  : 'bg-minecraft-button-default text-white hover:bg-minecraft-button-hover'}`}
                onClick={() => setActiveTab('certifications')}
              >
                Certifications
              </button>
            </div>
            
            {/* Inventory Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 h-[calc(80vh-116px)]">
              {/* Left Panel - Items Grid */}
              <div className="col-span-2 bg-minecraft-menu p-4 overflow-y-auto border-r-3 border-minecraft-stone">
                {/* Skills Tab Content */}
                {activeTab === 'skills' && (
                  <div className="space-y-6">
                    {Object.entries(skills).map(([category, items]) => (
                      <div key={category} className="space-y-2">
                        <h3 className="font-minecraft text-lg text-minecraft-text-accent border-b border-minecraft-gold pb-1">
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {items.map((skill) => (
                            <motion.button
                              key={skill}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={`flex items-center p-2 border-2 border-black ${
                                selectedItem === skill 
                                  ? 'ring-2 ring-minecraft-gold' 
                                  : ''
                              } ${skillTypeMap[category]?.color || 'bg-minecraft-stone'}`}
                              onClick={() => setSelectedItem(skill)}
                            >
                              <span className="mr-2">{skillTypeMap[category]?.icon || '🔮'}</span>
                              <span className="font-minecraft text-xs text-white truncate">{skill}</span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Projects Tab Content */}
                {activeTab === 'projects' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((project) => (
                      <motion.div
                        key={project.name}
                        whileHover={{ scale: 1.02 }}
                        className={`p-3 border-2 border-black ${
                          selectedItem === project.name 
                            ? 'ring-2 ring-minecraft-gold' 
                            : ''
                        } ${projectStatusColor(project.status)}`}
                        onClick={() => setSelectedItem(project.name)}
                      >
                        <h3 className="font-minecraft text-sm text-white mb-2 border-b border-white/30 pb-1">
                          {project.name}
                        </h3>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span 
                              key={tech} 
                              className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-minecraft text-white"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-minecraft text-white">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                        {project.status && (
                          <span className="inline-block px-2 py-1 bg-black/30 rounded text-xs font-minecraft text-white">
                            {project.status}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
                
                {/* Certifications Tab Content */}
                {activeTab === 'certifications' && (
                  <div className="space-y-2">
                    {certifications.map((cert) => (
                      <motion.div
                        key={cert}
                        whileHover={{ scale: 1.02 }}
                        className={`p-3 border-2 border-black bg-minecraft-gold ${
                          selectedItem === cert 
                            ? 'ring-2 ring-minecraft-diamond' 
                            : ''
                        }`}
                        onClick={() => setSelectedItem(cert)}
                      >
                        <div className="flex items-start">
                          <span className="mr-2 text-xl">🏆</span>
                          <span className="font-minecraft text-sm text-black">{cert}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Right Panel - Item Details */}
              <div className="bg-minecraft-obsidian p-4 overflow-y-auto">
                {selectedItem ? (
                  <div className="animate-fade-in-down">
                    {/* Skills Details */}
                    {activeTab === 'skills' && (
                      <>
                        <h3 className="font-minecraft text-lg text-minecraft-gold mb-4 border-b border-minecraft-gold pb-2">
                          {selectedItem}
                        </h3>
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-minecraft text-sm text-minecraft-text-accent mb-1">Proficiency</h4>
                            <div className="w-full bg-minecraft-stone h-4 border-2 border-black">
                              <div 
                                className="h-full bg-minecraft-emerald" 
                                style={{ width: `${70 + Math.random() * 30}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-minecraft text-sm text-minecraft-text-accent mb-1">Experience</h4>
                            <p className="font-minecraft text-xs text-minecraft-text-primary">
                              {Math.floor(1 + Math.random() * 3)} years
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-minecraft text-sm text-minecraft-text-accent mb-1">Used In</h4>
                            <ul className="list-disc list-inside font-minecraft text-xs text-minecraft-text-primary">
                              {projects
                                .filter(p => p.technologies.includes(selectedItem))
                                .slice(0, 3)
                                .map(p => (
                                  <li key={p.name} className="mb-1">{p.name}</li>
                                ))}
                            </ul>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {/* Project Details */}
                    {activeTab === 'projects' && (
                      <>
                        {projects.filter(p => p.name === selectedItem).map(project => (
                          <div key={project.name}>
                            <h3 className="font-minecraft text-lg text-minecraft-gold mb-4 border-b border-minecraft-gold pb-2">
                              {project.name}
                            </h3>
                            
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-minecraft text-sm text-minecraft-text-accent mb-1">Technologies</h4>
                                <div className="flex flex-wrap gap-1">
                                  {project.technologies.map(tech => (
                                    <span 
                                      key={tech}
                                      className="inline-block px-2 py-1 bg-minecraft-stone rounded text-xs font-minecraft text-white"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-minecraft text-sm text-minecraft-text-accent mb-1">Description</h4>
                                <ul className="list-disc list-inside font-minecraft text-xs text-minecraft-text-primary space-y-2">
                                  {project.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div className="flex flex-wrap gap-2">
                                {project.githubLink && (
                                  <a 
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block px-3 py-2 bg-minecraft-button-default hover:bg-minecraft-button-hover text-white font-minecraft text-xs border-2 border-black"
                                  >
                                    View on GitHub
                                  </a>
                                )}
                                
                                {project.liveLink && (
                                  <a 
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block px-3 py-2 bg-minecraft-emerald hover:bg-minecraft-grass text-white font-minecraft text-xs border-2 border-black"
                                  >
                                    View Live Demo
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                    
                    {/* Certification Details */}
                    {activeTab === 'certifications' && (
                      <>
                        <h3 className="font-minecraft text-lg text-minecraft-gold mb-4 border-b border-minecraft-gold pb-2">
                          {selectedItem}
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="bg-minecraft-stone p-4 border-2 border-black">
                            <div className="flex justify-center mb-4">
                              <span className="text-4xl">🏆</span>
                            </div>
                            
                            <h4 className="font-minecraft text-sm text-center text-minecraft-text-accent mb-1">
                              Certificate of Achievement
                            </h4>
                            
                            <p className="font-minecraft text-xs text-center text-minecraft-text-primary mt-4">
                              This certifies that
                            </p>
                            <p className="font-minecraft text-sm text-center text-minecraft-gold my-2">
                              Abhishek Kumar Singh
                            </p>
                            <p className="font-minecraft text-xs text-center text-minecraft-text-primary mb-4">
                              has successfully completed
                            </p>
                            <p className="font-minecraft text-sm text-center text-minecraft-diamond my-2">
                              {selectedItem}
                            </p>
                          </div>
                          
                          <div className="text-center">
                            <p className="font-minecraft text-xs text-minecraft-text-secondary">
                              {selectedItem.includes('Ongoing') 
                                ? 'Currently in progress' 
                                : 'Completed and verified'}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <p className="font-minecraft text-sm text-minecraft-text-secondary mb-4">
                      Select an item to view details
                    </p>
                    <div className="animate-bounce-slow text-2xl">
                      <ChevronLeft className="inline text-minecraft-gold" />
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Inventory Footer */}
            <div className="bg-minecraft-obsidian p-3 border-t-3 border-minecraft-stone flex justify-between items-center">
              <div className="font-minecraft text-xs text-minecraft-text-secondary">
                {activeTab === 'skills' && `${Object.values(skills).flat().length} skills available`}
                {activeTab === 'projects' && `${projects.length} projects in inventory`}
                {activeTab === 'certifications' && `${certifications.length} certifications earned`}
              </div>
              <div className="font-minecraft text-xs text-minecraft-text-accent">
                Press E to close inventory
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InventoryUI;