'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FinalHero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 left-5 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 right-5 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-10 left-1/2 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10 text-center">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="text-blue-400 text-lg font-medium tracking-wide">
            Hello, I'm
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Deepak Chouhan
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-300 font-medium mb-4"
        >
          React Native Developer
        </motion.p>

        {/* Skills Tags */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10"
        >
          {[
            "React Native",
            "Advanced JavaScript (ES6+)",
            "Redux Toolkit & State Architecture",
            "React Navigation (Deep Linking)",
            "REST API & Async Data Handling",
            "WebSocket & Real-time Systems",
            "Performance Optimization & Memoization",
            "FlatList & Large Data Optimization",
            "Native Modules Integration",
            "Firebase (Auth, FCM, Analytics)",
            "App Architecture & Scalability",
            "Crash Debugging & Production Fixes",
            "Code Optimization & Clean Architecture",
            "Git & CI/CD Basics"
          ].map((skill, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-blue-600/20 text-blue-400 rounded-full text-sm whitespace-nowrap"
            >
              {skill}
            </span>
          ))}
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-10"
        >
          I build high-performance mobile apps using React Native with focus on speed,
          scalability and real-world monetization. Experienced in stock market apps,
          real-time data handling, and building production-ready scalable systems.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="#contact"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:scale-105 transition"
          >
            Hire Me 🚀
          </a>

          <a
            href="#projects"
            className="border-2 border-blue-500 text-blue-400 font-bold py-3 px-8 rounded-full hover:scale-105 transition"
          >
            View Projects
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400"
        >
          ↓
        </motion.div>
      </div>
    </section>
  );
};

export default FinalHero;


// const FinalHero = () => {
//   return (
//     <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
//               { icon: '🐦', label: 'Twitter' },
//               { icon: '📷', label: 'Instagram' }
//             ].map((social, index) => (
//               <a
//                 key={index}
//                 href="#"
//                 className="group relative transition-transform duration-300 hover:scale-110"
