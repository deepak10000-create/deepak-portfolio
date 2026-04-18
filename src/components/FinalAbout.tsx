'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FinalAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto"></div>
        </div>

        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex flex-col sm:flex-row items-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center flex-shrink-0 shadow-xl overflow-hidden border-4 border-blue-500 bg-gradient-to-br from-blue-500 to-indigo-600">


                <img
                  src="/profile-photo.png"
                  alt="profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';

                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.fallback')) {
                      const fallback = document.createElement('span');
                      fallback.className = 'fallback text-white text-2xl md:text-3xl font-bold';
                      fallback.innerText = 'DC';
                      parent.appendChild(fallback);
                    }
                  }}
                />


              </div>
              <div className="ml-0 sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white">Deepak Chouhan</h3>
                <p className="text-blue-400">Senior React Native Developer</p>
                <div className="mt-2 inline-flex items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  5+ Years React Native Experience
                </div>
                <div className="mt-4">
                  <a
                    href="/Deepak_Chouhan_-_Software_Engineer1.pdf"
                    download="Deepak_Chouhan_-_Software_Engineer1.pdf"
                    className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm"
                  >
                    <span className="mr-2">📄</span>
                    Download Resume
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📍</span>
                <span className="text-sm md:text-base">Indore, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📧</span>
                <a 
                  href="mailto:deepakchouhan10000@gmail.com"
                  className="text-sm md:text-base hover:text-blue-400 transition-colors duration-300 hover:underline"
                >
                  deepakchouhan10000@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">📱</span>
                <a 
                  href="tel:+917869441524"
                  className="text-sm md:text-base hover:text-blue-400 transition-colors duration-300 hover:underline"
                >
                  +91 7869441524
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-3 text-blue-400 text-lg">💼</span>
                <a href="https://www.linkedin.com/in/deepak-chouhan-a6965a172/" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-blue-400 hover:text-blue-600 transition-all duration-300">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                Seasoned Technology Leader
              </h3>
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  With 5+ years of specialized React Native development experience, I've successfully delivered
                  mobile applications with 100K+ downloads across multiple countries. My expertise spans iOS and Android
                  development, real-time features, and scalable mobile architectures.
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
                { number: '6+', label: 'Mobile Apps', color: 'text-blue-400' },
                { number: '100K+', label: 'Downloads', color: 'text-indigo-400' },
                { number: '5+', label: 'Years Experience', color: 'text-purple-400' },
                { number: '4+', label: 'Countries', color: 'text-green-400' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-700 rounded-lg p-3 md:p-4 text-center hover:bg-gray-600 transition-all duration-300 hover:scale-105"
                >
                  <div className={`text-xl md:text-2xl lg:text-3xl font-bold ${stat.color} mb-1 md:mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-gray-300 text-xs md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalAbout;
