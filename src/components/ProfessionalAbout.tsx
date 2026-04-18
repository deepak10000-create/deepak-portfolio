'use client';

import { useState, useEffect } from 'react';

const ProfessionalAbout = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className={`bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="flex flex-col sm:flex-row items-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <span className="text-white text-2xl md:text-3xl font-bold">YN</span>
              </div>
              <div className="ml-0 sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white">Your Name</h3>
                <p className="text-blue-400">Senior Full Stack Developer</p>
                <div className="mt-2 inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  10+ Years Experience
                </div>
              </div>
            </div>
            
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📍</span>
                <span className="text-sm md:text-base">San Francisco, CA</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📧</span>
                <span className="text-sm md:text-base">contact@yourname.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📱</span>
                <span className="text-sm md:text-base">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">🌐</span>
                <span className="text-sm md:text-base">www.yourname.com</span>
              </div>
            </div>
          </div>

          <div className={`space-y-6 md:space-y-8 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                Seasoned Technology Leader
              </h3>
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  With over a decade of hands-on experience in software development, I've architected and delivered 
                  enterprise-scale applications that serve millions of users. My expertise spans the full technology stack, 
                  from frontend frameworks to cloud infrastructure.
                </p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  I specialize in leading development teams, establishing best practices, and creating scalable solutions 
                  that drive business growth. My approach combines technical excellence with strategic thinking to deliver 
                  products that exceed user expectations.
                </p>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  Throughout my career, I've successfully mentored junior developers, optimized system performance, 
                  and implemented cutting-edge technologies that have significantly improved development efficiency and 
                  application reliability.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {[
                { number: '100+', label: 'Projects Delivered', color: 'text-blue-400' },
                { number: '50+', label: 'Team Members Led', color: 'text-indigo-400' },
                { number: '10+', label: 'Years Experience', color: 'text-purple-400' },
                { number: '15+', label: 'Tech Stack', color: 'text-green-400' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`bg-gray-700 rounded-lg p-3 md:p-4 text-center hover:bg-gray-600 transition-all duration-300 hover:scale-105 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${100 + index * 100}ms` }}
                >
                  <div className={`text-xl md:text-2xl lg:text-3xl font-bold ${stat.color} mb-1 md:mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-300 text-xs md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalAbout;
