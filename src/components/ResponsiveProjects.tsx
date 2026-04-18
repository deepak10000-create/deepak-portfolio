const ResponsiveProjects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with user authentication, payment integration, and admin dashboard.',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A beautiful weather dashboard with location-based forecasts and interactive maps.',
      technologies: ['Vue.js', 'Express', 'OpenWeather API', 'Chart.js'],
      github: 'https://github.com',
      live: 'https://example.com',
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-12 md:py-16 lg:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
            Here are some of my recent projects that showcase my skills and experience in web development.
          </p>
          <div className="w-16 md:w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`bg-gray-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 ${
                project.featured ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="relative">
                <div className="w-full h-32 md:h-48 bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center">
                  <div className="text-gray-400 text-4xl md:text-6xl">📁</div>
                </div>
                {project.featured && (
                  <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-blue-500 text-white px-2 py-1 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-3 md:mb-4 text-sm md:text-base line-clamp-3">{project.description}</p>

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
                      Live
                    </a>
                  </div>
                  <button className="text-blue-400 hover:text-blue-300 text-xs md:text-sm font-medium transition-colors hover:scale-105">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 md:py-3 md:px-8 rounded-full transition-colors duration-200 hover:scale-105 text-sm md:text-base"
          >
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveProjects;
