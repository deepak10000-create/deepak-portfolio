const ResponsiveAbout = () => {
  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 md:w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="bg-gray-700 rounded-lg p-6 md:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row items-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl md:text-3xl font-bold">YN</span>
              </div>
              <div className="ml-0 sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white">Your Name</h3>
                <p className="text-blue-400">Full Stack Developer</p>
              </div>
            </div>
            
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg md:text-base">📍</span>
                <span className="text-sm md:text-base">Your City, Country</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg md:text-base">📧</span>
                <span className="text-sm md:text-base">your.email@example.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg md:text-base">📱</span>
                <span className="text-sm md:text-base">+91 12345 67890</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                Hello! I'm Your Name
              </h3>
              <div className="space-y-3 md:space-y-4">
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  I'm a passionate Full Stack Developer with over X years of experience in building 
                  modern web applications. I specialize in creating responsive, user-friendly interfaces 
                  and robust backend systems.
                </p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  My journey in web development started with a curiosity about how things work on the internet, 
                  and it has evolved into a career where I get to solve complex problems and create meaningful 
                  digital experiences.
                </p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  I believe in writing clean, maintainable code and staying up-to-date with the latest 
                  technologies and best practices. When I'm not coding, you can find me exploring new technologies, 
                  contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="bg-gray-700 rounded-lg p-3 md:p-4 text-center hover:bg-gray-600 transition-colors hover:scale-105 transition-transform">
                <h4 className="text-2xl md:text-3xl font-bold text-blue-400 mb-1 md:mb-2">50+</h4>
                <p className="text-gray-300 text-xs md:text-sm">Projects Completed</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-3 md:p-4 text-center hover:bg-gray-600 transition-colors hover:scale-105 transition-transform">
                <h4 className="text-2xl md:text-3xl font-bold text-blue-400 mb-1 md:mb-2">30+</h4>
                <p className="text-gray-300 text-xs md:text-sm">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveAbout;
