'use client';

import { motion } from 'framer-motion';

const AnimatedAbout = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-700 rounded-lg p-8 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-3xl font-bold">YN</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-2xl font-bold text-white">Your Name</h3>
                  <p className="text-blue-400">Full Stack Developer</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <span className="mr-3 text-blue-400">📍</span>
                  <span>Your City, Country</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="mr-3 text-blue-400">📧</span>
                  <span>your.email@example.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="mr-3 text-blue-400">📱</span>
                  <span>+91 12345 67890</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Hello! I'm Your Name
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  I'm a passionate Full Stack Developer with over X years of experience in building 
                  modern web applications. I specialize in creating responsive, user-friendly interfaces 
                  and robust backend systems.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  My journey in web development started with a curiosity about how things work on the internet, 
                  and it has evolved into a career where I get to solve complex problems and create meaningful 
                  digital experiences.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I believe in writing clean, maintainable code and staying up-to-date with the latest 
                  technologies and best practices. When I'm not coding, you can find me exploring new technologies, 
                  contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  className="bg-gray-700 rounded-lg p-4 text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4 className="text-3xl font-bold text-blue-400 mb-2">50+</h4>
                  <p className="text-gray-300">Projects Completed</p>
                </motion.div>
                <motion.div 
                  className="bg-gray-700 rounded-lg p-4 text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <h4 className="text-3xl font-bold text-blue-400 mb-2">30+</h4>
                  <p className="text-gray-300">Happy Clients</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedAbout;
