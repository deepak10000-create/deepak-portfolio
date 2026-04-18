'use client';

import { Apple, Smartphone } from "lucide-react";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FinalProjects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const projects = [
    {
      id: 1,
      title: 'AFA: Meet People, Play Sports',
      description: 'A sports networking mobile application that enables users to connect with nearby players, join activities, and organize games seamlessly, with 100K+ downloads, actively used across Australia, Malaysia, Singapore, and Indonesia.',
      technologies: ['React Native', 'Shopify UI', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/in/app/afa-meet-people-play-sports/id1526420132',
      featured: true,
      impact: '100K+ downloads across 4 countries',
      android: 'https://play.google.com/store/apps/details?id=com.afausers&hl=en_IN',
      logo: '/afa-logo.png'
    },
    {
      id: 2,
      title: 'AFA Biz: Sports Venue Manager',
      description: 'A mobile application for sports venue owners to efficiently manage bookings, schedules, and player activities. It streamlines operations by providing real-time updates and seamless coordination.',
      technologies: ['React Native', 'Real-time Updates', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/in/app/afa-biz-sports-venue-manager/id1526421908',
      featured: true,
      impact: 'Streamlined venue operations',
      android: 'https://play.google.com/store/apps/details?id=com.afausers',
      logo: '/afa-logo.png'
    },
    {
      id: 3,
      title: '3Efreet - Package Delivery',
      description: 'A mobile application designed to provide fast and reliable package delivery services. It allows users to schedule deliveries, track orders in real-time, and manage shipments seamlessly.',
      technologies: ['React Native', 'Real-time Tracking', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/in/app/3efreet-package-delivery/id1576048312',
      featured: false,
      impact: 'Reliable delivery services',
      android: 'https://play.google.com/store/apps/details?id=com.threeefreet.users',
      logo: '/3efreet-logo.png'
    },
    {
      id: 4,
      title: '3Efreet Partner',
      description: 'A mobile application for delivery partners to manage and track their delivery assignments efficiently. It provides real-time order updates, navigation assistance, and earnings tracking.',
      technologies: ['React Native', 'Real-time Updates', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/in/app/3efreet-partner/id1576048423',
      featured: false,
      impact: 'Empowered delivery partners',
      android: 'https://play.google.com/store/apps/details?id=com.threeefreet.partner',
      logo: '/3efreet-logo.png'
    },
    {
      id: 5,
      title: 'YAASS - Privacy Social Network',
      description: 'A privacy-focused social networking and dating mobile application that enables users to build meaningful connections, find friends, and discover relationships in a secure and controlled environment.',
      technologies: ['React Native', 'Privacy Features', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/in/app/yaass/id1562493671',
      featured: false,
      impact: 'Secure social networking',
      android: 'https://play.google.com/store/apps/details?id=com.yaass.app',
      logo: '/yaass-logo.png'
    },
    {
      id: 6,
      title: 'Tee Letrik',
      description: 'Tee Letrik is a smart platform that connects users with skilled electrical contractors, offering easy service discovery, seamless communication, and reliable solutions for both home owners and professionals.',
      technologies: ['React Native', 'Service Platform', 'iOS', 'Android'],
      github: 'https://github.com',
      live: 'https://apps.apple.com/my/app/tee-letrik/id6444364810',
      featured: false,
      impact: 'Connected contractors with users',
      android: 'https://play.google.com/store/apps/details?id=com.teeletrik.users',
      logo: '/tee-letrik-logo.png'
    }
  ];

  return (
    <section id="projects" className="py-12 md:py-16 lg:py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Professional Portfolio
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-sm md:text-base">
            5+ years of React Native development experience delivering successful mobile applications with 100K+ downloads across multiple countries.
          </p>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4"></div>
        </div>

        <motion.div 
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                project.featured ? 'ring-2 ring-blue-500 shadow-blue-500/20' : ''
              }`}
            >
              <div className="relative">
                <div className="w-full h-32 md:h-48 bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center relative overflow-hidden">
                  {project.logo ? (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm"></div>
                      <img 
                        src={project.logo} 
                        alt={`${project.title} logo`}
                        className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-110 relative z-10"
                      />
                    </>
                  ) : (
                    <div className="text-gray-400 text-4xl md:text-6xl">??</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                {project.featured && (
                  <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-1 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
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


<div className="flex flex-col sm:flex-row gap-2 md:gap-3">
  
  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl text-xs md:text-sm font-medium shadow-lg"
  >
    <Apple className="w-4 h-4 mr-2" />
    Download iOS App
  </a>

  <a
    href={project.android}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl text-xs md:text-sm font-medium shadow-lg"
  >
    <Smartphone className="w-4 h-4 mr-2" />
    Download Android App
  </a>

</div>
                {/* <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl text-xs md:text-sm font-medium shadow-lg"
                  >
                    <span className="mr-2">??</span>
                    Download iOS App
                  </a>
                  <a
                    href={project.android}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl text-xs md:text-sm font-medium shadow-lg"
                  >
                    <span className="mr-2">??</span>
                    Download Android App
                  </a>
                </div> */}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FinalProjects;
