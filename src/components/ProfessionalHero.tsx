'use client';

import { useState, useEffect } from 'react';

const ProfessionalHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-5 w-32 h-32 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-10 md:opacity-20"></div>
        <div className="absolute top-20 right-5 w-32 h-32 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-10 md:opacity-20"></div>
        <div className="absolute -bottom-10 left-1/2 w-32 h-32 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-8 md:opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-20 relative z-10">
        <div className="text-center">
          {/* Greeting */}
          <div className={`mb-4 md:mb-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="text-blue-400 text-sm md:text-lg font-medium tracking-wide">
              Hello, I'm
            </span>
          </div>

          {/* Main Title */}
          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-4 md:mb-6 leading-tight transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Your Name
            </span>
          </h1>

          {/* Experience Badge */}
          <div className={`mb-6 md:mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm md:text-base font-medium shadow-lg">
              <span className="mr-2">🚀</span>
              10+ Years of Professional Experience
            </div>
          </div>

          {/* Tagline */}
          <div className={`mb-6 md:mb-8 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 font-medium">
              Senior Full Stack Developer
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-2 text-sm md:text-base">
              <span className="text-gray-400">|</span>
              <span className="text-blue-400">UI/UX Architect</span>
              <span className="text-gray-400">|</span>
              <span className="text-indigo-400">Tech Lead</span>
            </div>
          </div>
          
          {/* Description */}
          <p className={`text-sm md:text-base lg:text-lg xl:text-xl text-gray-400 max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            Seasoned software engineer with a decade of experience in architecting and delivering enterprise-scale web applications. 
            Specialized in building scalable systems, leading development teams, and creating exceptional digital experiences 
            that drive business growth and user engagement.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-12 md:mb-16 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <a
              href="#contact"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 md:py-4 lg:px-8 rounded-full transition-all duration-300 text-sm md:text-base lg:text-lg shadow-lg hover:shadow-xl hover:scale-105 w-full sm:w-auto"
            >
              <span className="relative z-10 flex items-center justify-center">
                Get In Touch
                <svg className="w-4 h-4 md:w-5 md:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <a
              href="#projects"
              className="group border-2 border-blue-500 text-blue-400 font-bold py-3 px-6 md:py-4 lg:px-8 rounded-full transition-all duration-300 text-sm md:text-base lg:text-lg hover:border-indigo-500 hover:text-indigo-400 hover:scale-105 w-full sm:w-auto"
            >
              View Portfolio
            </a>
          </div>

          {/* Social Links */}
          <div className={`flex justify-center space-x-4 md:space-x-6 mb-12 md:mb-16 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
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
                <div className="text-2xl md:text-3xl">{social.icon}</div>
                <div className="absolute -bottom-6 md:-bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {social.label}
                </div>
              </a>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-col items-center text-gray-400">
              <span className="text-xs md:text-sm mb-2">Explore My Work</span>
              <svg className="w-5 h-5 md:w-6 md:h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalHero;
