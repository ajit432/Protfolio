import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Search, TrendingUp, FileText, Palette } from 'lucide-react';

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const projects = [
    {
      id: 1,
      title: 'SEO Website Optimization',
      description: 'Comprehensive SEO optimization for 3 websites including on-page, off-page, technical, semantic, and local SEO strategies with measurable results.',
      technologies: ['SEO', 'Google Analytics', 'Search Console', 'SEMrush', 'Yoast'],
      category: 'SEO Projects',
      icon: Search,
      image: '/api/placeholder/400/250',
      features: [
        'Complete site audits and technical fixes',
        'Keyword research and strategy implementation',
        'On-page optimization and content enhancement',
        'Local SEO for better geographic targeting',
        'Performance tracking and ranking improvements'
      ],
      github: '#',
      demo: '#',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Social Media Marketing Campaigns',
      description: 'Monthly content calendar management, post design, and social media strategy implementation with consistent brand messaging and engagement.',
      technologies: ['Canva', 'Social Media', 'Content Planning', 'Analytics', 'Branding'],
      category: 'Social Media',
      icon: TrendingUp,
      image: '/api/placeholder/400/250',
      features: [
        'Monthly content calendar creation',
        'Custom post designs and templates',
        'Brand consistency across platforms',
        'Performance tracking and reporting',
        'Engagement strategy optimization'
      ],
      github: '#',
      demo: '#',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Content Creation & Optimization',
      description: 'Created and optimized 50+ blogs using AI tools and SEO best practices, focusing on engaging content that drives traffic and conversions.',
      technologies: ['Content Writing', 'AI Tools', 'SEO', 'Keyword Research', 'Analytics'],
      category: 'Content Creation',
      icon: FileText,
      image: '/api/placeholder/400/250',
      features: [
        'SEO-optimized blog content creation',
        'AI-powered content generation and enhancement',
        'Keyword integration and optimization',
        'Content performance tracking',
        'Engaging and conversion-focused writing'
      ],
      github: '#',
      demo: '#',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Canva Design Portfolio',
      description: 'Professional graphic design work including social media posts, branded templates, marketing materials, and visual content for various campaigns.',
      technologies: ['Canva', 'Graphic Design', 'Branding', 'Visual Marketing', 'Templates'],
      category: 'Design Work',
      icon: Palette,
      image: '/api/placeholder/400/250',
      features: [
        'Social media post designs',
        'Branded template creation',
        'Marketing material design',
        'Visual consistency maintenance',
        'Creative campaign assets'
      ],
      github: '#',
      demo: '#',
      status: 'Completed'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'In Development':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-6"
          />
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
          >
A showcase of my digital marketing work including SEO optimization, social media campaigns, 
            content creation, and graphic design. Each project demonstrates real results and 
            practical application of marketing strategies.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Project Image */}
                <div className="relative h-40 sm:h-48 bg-gradient-to-br from-blue-500/20 to-purple-600/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <IconComponent size={40} className="sm:w-12 sm:h-12 text-blue-500 mx-auto mb-2" />
                      <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">{project.category}</p>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 sm:top-4 right-2 sm:right-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex gap-3">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      >
                        <Github size={16} />
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 sm:px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-4 sm:mb-6">
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 sm:gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-center rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium"
                    >
                      <Github size={12} className="sm:w-[14px] sm:h-[14px]" />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium"
                    >
                      <ExternalLink size={12} className="sm:w-[14px] sm:h-[14px]" />
                      Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
Interested in seeing more of my marketing work or discussing your project?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
Let's Grow Your Business
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
