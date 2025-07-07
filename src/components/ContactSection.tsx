import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Mail, 
  Github, 
  Linkedin, 
  Send,
  MessageSquare,
  User,
  FileText,
  MapPin,
  Phone,
  ExternalLink
} from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Message sent! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/abhishekkumarsingh',
      color: 'minecraft-obsidian',
      description: 'View my code repositories'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/abhishekkumarsingh',
      color: 'minecraft-diamond',
      description: 'Connect professionally'
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:abhishek@example.com',
      color: 'minecraft-redstone',
      description: 'Send me an email'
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
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-pixel text-2xl md:text-3xl text-primary-dark mb-2">
            Contact
          </h2>
          <p className="font-sans text-base text-text-secondary">
            Send a message or connect with me
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="bg-white/90 border border-border rounded-xl p-8 shadow-md">
              <h3 className="font-sans text-lg text-primary font-semibold mb-6 flex items-center">
                <MessageSquare className="w-5 h-5 mr-3" />
                Send Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="font-sans text-sm text-text-secondary mb-2 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-border bg-secondary text-primary font-sans text-base rounded focus:outline-none focus:border-accent transition-colors"
                    placeholder="Enter your name..."
                  />
                </div>
                {/* Email Field */}
                <div>
                  <label className="font-sans text-sm text-text-secondary mb-2 flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-border bg-secondary text-primary font-sans text-base rounded focus:outline-none focus:border-accent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                {/* Subject Field */}
                <div>
                  <label className="font-sans text-sm text-text-secondary mb-2 flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-border bg-secondary text-primary font-sans text-base rounded focus:outline-none focus:border-accent transition-colors"
                    placeholder="What's this about?"
                  />
                </div>
                {/* Message Field */}
                <div>
                  <label className="font-sans text-sm text-text-secondary mb-2 flex items-center">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full p-3 border border-border bg-secondary text-primary font-sans text-base rounded focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell me about your project or just say hello..."
                  />
                </div>
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full bg-accent text-white font-sans text-base py-4 rounded-lg shadow-md transition-colors ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <span>Send Message</span>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-secondary border border-border rounded-xl p-8 shadow-md">
              <h3 className="font-sans text-lg text-primary font-semibold mb-6 flex items-center">
                <Send className="w-5 h-5 mr-3" />
                Connect
              </h3>
              <div className="space-y-4">
                {socialLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg bg-white/80 border border-border shadow-sm hover:bg-accent hover:text-white transition-colors"
                    >
                      <Icon className="w-6 h-6" />
                      <div>
                        <div className="font-sans text-base font-semibold">{link.name}</div>
                        <div className="font-sans text-sm text-text-secondary">{link.description}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactSection;