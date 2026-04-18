'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FinalContact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const webhookUrl = 'https://discord.com/api/webhooks/1494956921869041847/UlbC5mXACbCRM93fP49yIAVfi7GH3MMYcxmwQml9W27xBnoZXNeQVMrmVlo7JREfyAql';
      
      const payload = {
        content: `**New Contact Form Submission**\n\n**Name:** ${formData.name}\n**Email:** ${formData.email}\n**Message:** ${formData.message}`,
        username: 'Portfolio Contact Bot',
        avatar_url: 'https://img.icons8.com/color/96/000000/portfolio.png'
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitStatus('Message sent successfully! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.5 }}
      id="contact" 
      className="py-12 md:py-16 lg:py-20 bg-gray-900"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
            Ready to collaborate on your next project? Let's discuss how I can help bring your ideas to life.
          </p>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                Let's Connect
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                I'm always interested in hearing about new projects and opportunities. Whether you have a question 
                or just want to say hi, feel free to reach out!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <span className="mr-4 text-blue-400 text-xl">📧</span>
                <div>
                  <p className="font-medium text-white">Email</p>
                  <a 
                    href="mailto:deepakchouhan10000@gmail.com" 
                    className="text-blue-400 hover:text-blue-300 transition-colors text-sm md:text-base"
                  >
                    deepakchouhan10000@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center text-gray-300">
                <span className="mr-4 text-blue-400 text-xl">📱</span>
                <div>
                  <p className="font-medium text-white">Phone</p>
                  <a 
                    href="tel:+917869441524" 
                    className="text-blue-400 hover:text-blue-300 transition-colors text-sm md:text-base"
                  >
                    +91 7869441524
                  </a>
                </div>
              </div>

              <div className="flex items-center text-gray-300">
                <span className="mr-4 text-blue-400 text-xl">📍</span>
                <div>
                  <p className="font-medium text-white">Location</p>
                  <p className="text-sm md:text-base">Indore, Madhya Pradesh, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Connect on Social</h4>
              <div className="flex space-x-4">
                {[
                  { icon: 'LinkedIn', url: 'https://www.linkedin.com/in/deepak-chouhan-a6965a172/' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 text-sm md:text-base"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="bg-gray-900 rounded-xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => window.location.href = '/Deepak_Chouhan_-_Software_Engineer1.pdf'}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm md:text-base"
                >
                  <span className="mr-2">📄</span>
                  Download Resume
                </button>
                <button
                  type="button"
                  onClick={() => window.location.href = 'mailto:deepakchouhan10000@gmail.com'}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm md:text-base"
                >
                  <span className="mr-2">📧</span>
                  Quick Email
                </button>
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 text-sm md:text-base">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 text-sm md:text-base">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 text-sm md:text-base">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              {submitStatus && (
                <div className={`p-3 rounded-lg text-sm ${submitStatus.includes('successfully') ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                  {submitStatus}
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default FinalContact;
