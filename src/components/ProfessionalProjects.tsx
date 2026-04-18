'use client';

import { useState, useEffect } from 'react';

const ProfessionalProjects = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Enterprise E-Commerce Platform',
      description: 'Scalable e-commerce solution serving 1M+ users with advanced AI-powered recommendations, real-time inventory management, and multi-currency payment processing.',
      technologies: ['Next.js', 'TypeScript', 'AWS', 'PostgreSQL', 'Redis'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      impact: 'Increased revenue by 45%'
    },
    {
      id: 2,
      title: 'Real-Time Analytics Dashboard',
      description: 'Enterprise analytics platform processing 10M+ events daily with machine learning insights, customizable dashboards, and automated reporting.',
      technologies: ['React', 'Node.js', 'MongoDB', 'WebSocket', 'Docker'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true,
      impact: 'Reduced analysis time by 70%'
    },
    {
      id: 3,
      title: 'Cloud Infrastructure Automation',
      description: 'DevOps automation platform managing 500+ servers with zero-downtime deployments, auto-scaling, and comprehensive monitoring.',
      technologies: ['Python', 'Kubernetes', 'Terraform', 'Jenkins', 'AWS'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false,
      impact: '99.9% uptime achieved'
    }
  ];

  return (
    <section id="projects" className="py-12 md:py-16 lg:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Professional Portfolio
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-sm md:text-base">
            Enterprise-level projects showcasing technical leadership, scalability expertise, and business impact.
          </p>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                project.featured ? 'ring-2 ring-blue-500' : ''
              } ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <div className="relative">
                <div className="w-full h-32 md:h-48 bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center">
                  <div className="text-gray-400 text-4xl md:text-6xl">🚀</div>
                </div>
                {project.featured && (
                  <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-1 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-3 md:mb-4 text-sm md:text-base line-clamp-3">{project.description}</p>

                {/* Impact Badge */}
                <div className="mb-3 md:mb-4">
                  <div className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded text-xs font-medium">
                    <span className="mr-1">📈</span>
                    {project.impact}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 md:gap-2 mb-3 md:mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-700 text-blue-400 px-2 py-1 rounded text-xs md:text-xs font-medium hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-2 md:space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors hover:scale-110 text-sm md:text-base"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors hover:scale-110 text-sm md:text-base"
                    >
                      Live Demo
                    </a>
                  </div>
                  <button className="text-blue-400 hover:text-blue-300 text-xs md:text-sm font-medium transition-colors hover:scale-105">
                    Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-8 md:mt-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 md:py-3 md:px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm md:text-base"
          >
            <span className="mr-2">🔗</span>
            View Complete Portfolio on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalProjects;
