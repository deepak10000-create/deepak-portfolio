const SimpleHero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Hi, I'm <span className="text-blue-400">Your Name</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-6">
            Full Stack Developer | UI/UX Enthusiast | Problem Solver
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Passionate about creating beautiful, functional web applications that make a difference. 
            Specializing in modern web technologies with a focus on user experience and clean code.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-200"
            >
              View Projects
            </a>
          </div>

          <div className="text-gray-400">
            <p>Scroll down to see more</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleHero;
