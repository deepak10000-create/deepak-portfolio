'use client';

import { motion } from 'framer-motion';

const SimpleProfile = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ scale: 0.5 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            My Profile
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-blue-500 mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <motion.div 
          className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="md:flex">
            {/* Profile Photo Section */}
            <motion.div 
              className="md:w-1/3 bg-gradient-to-br from-blue-600 to-purple-700 p-8 flex flex-col items-center justify-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-44 h-44 bg-gray-300 rounded-full flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <span className="text-6xl">👤</span>
                </motion.div>
              </motion.div>
              
              <motion.h3 
                className="text-2xl font-bold text-white mb-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Your Name
              </motion.h3>
              
              <motion.p 
                className="text-blue-100 mb-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Full Stack Developer
              </motion.p>
              
              <motion.div 
                className="flex space-x-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                {['📧', '💼', '🐦'].map((icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <span className="text-xl">{icon}</span>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Details Section */}
            <motion.div 
              className="md:w-2/3 p-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Personal Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-2">👤</span>
                    Personal Information
                  </h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Full Name:', value: 'Your Name' },
                      { label: 'Age:', value: '25 Years' },
                      { label: 'Location:', value: 'Your City, Country' },
                      { label: 'Languages:', value: 'English, Hindi' }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        className="flex justify-between"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <span className="text-gray-400">{item.label}</span>
                        <span className="text-white">{item.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Professional Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-2">💼</span>
                    Professional Info
                  </h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Experience:', value: '3+ Years' },
                      { label: 'Status:', value: 'Available for Work', color: 'text-green-400' },
                      { label: 'Remote:', value: 'Available' },
                      { label: 'Freelance:', value: 'Available' }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        className="flex justify-between"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <span className="text-gray-400">{item.label}</span>
                        <span className={item.color || 'text-white'}>{item.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Quick Stats */}
              <motion.div 
                className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {[
                  { number: '50+', label: 'Projects', color: 'text-blue-400' },
                  { number: '30+', label: 'Clients', color: 'text-green-400' },
                  { number: '3+', label: 'Years Exp', color: 'text-purple-400' },
                  { number: '15+', label: 'Technologies', color: 'text-orange-400' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-700 rounded-lg p-4 text-center"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className={`text-2xl font-bold ${stat.color}`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-gray-300 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Download CV Button */}
              <motion.div 
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <motion.button 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-200 inline-flex items-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="mr-2">📄</span>
                  Download CV
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SimpleProfile;
