const CleanHero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Static Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <div className="mb-6">
            <span className="text-blue-400 text-lg font-medium tracking-wide">
              Hello, I'm
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Your Name
            </span>
          </h1>

          {/* Tagline */}
          <div className="mb-8">
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-medium">
              Full Stack Developer
            </p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="text-gray-400">|</span>
              <span className="text-blue-400">UI/UX Enthusiast</span>
              <span className="text-gray-400">|</span>
              <span className="text-purple-400">Problem Solver</span>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Passionate about creating beautiful, functional web applications that make a difference. 
            Specializing in modern web technologies with a focus on exceptional user experience and clean, maintainable code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <a
              href="#contact"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="relative z-10 flex items-center">
                Get In Touch
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <a
              href="#projects"
              className="group border-2 border-blue-500 text-blue-400 font-bold py-4 px-8 rounded-full transition-all duration-300 text-lg hover:border-purple-500 hover:text-purple-400 hover:scale-105"
            >
              View Projects
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16">
            {[
              { icon: '📧', label: 'Email' },
              { icon: '💼', label: 'LinkedIn' },
              { icon: '🐦', label: 'Twitter' },
              { icon: '📷', label: 'Instagram' }
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                className="group relative transition-transform duration-300 hover:scale-110"
              >
                <div className="text-3xl">{social.icon}</div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {social.label}
                </div>
              </a>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center text-gray-400">
              <span className="text-sm mb-2">Scroll Down</span>
              <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CleanHero;
