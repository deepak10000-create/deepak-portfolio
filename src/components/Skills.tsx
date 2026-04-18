'use client';

import { motion } from 'framer-motion';
import { Code, Database, Palette, Smartphone, Globe, Cpu } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code size={24} />,
      skills: [
        { name: 'React/Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Vue.js', level: 75 }
      ]
    },
    {
      title: 'Backend Development',
      icon: <Database size={24} />,
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'PostgreSQL', level: 82 },
        { name: 'MongoDB', level: 78 },
        { name: 'REST APIs', level: 90 }
      ]
    },
    {
      title: 'UI/UX Design',
      icon: <Palette size={24} />,
      skills: [
        { name: 'Figma', level: 85 },
        { name: 'Adobe XD', level: 75 },
        { name: 'Responsive Design', level: 92 },
        { name: 'Prototyping', level: 80 },
        { name: 'User Research', level: 70 }
      ]
    },
    {
      title: 'Mobile Development',
      icon: <Smartphone size={24} />,
      skills: [
        { name: 'React Native', level: 78 },
        { name: 'Flutter', level: 65 },
        { name: 'iOS Development', level: 60 },
        { name: 'Android Development', level: 65 },
        { name: 'Progressive Web Apps', level: 85 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: <Globe size={24} />,
      skills: [
        { name: 'AWS', level: 75 },
        { name: 'Docker', level: 70 },
        { name: 'CI/CD', level: 80 },
        { name: 'Vercel', level: 88 },
        { name: 'Netlify', level: 85 }
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: <Cpu size={24} />,
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Webpack', level: 75 },
        { name: 'Jest', level: 80 },
        { name: 'Agile/Scrum', level: 85 }
      ]
    }
  ];

  const otherSkills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'React', 'Vue.js', 'Angular',
    'Node.js', 'Express', 'Django', 'Flask', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis',
    'AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'Webpack',
    'Figma', 'Adobe Creative Suite', 'Sketch', 'InVision', 'Agile', 'Scrum', 'TDD', 'CI/CD'
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and areas of expertise in web development and related technologies.
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-700 rounded-lg p-6 shadow-xl"
            >
              <div className="flex items-center mb-6">
                <div className="text-blue-400 mr-3">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                      <span className="text-blue-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + skillIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="bg-blue-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-700 rounded-lg p-8 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Other Technologies & Tools</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {otherSkills.map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
                className="bg-gray-600 text-gray-300 px-4 py-2 rounded-full text-sm hover:bg-blue-600 hover:text-white transition-colors duration-200"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
