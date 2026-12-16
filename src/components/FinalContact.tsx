'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Mail, MapPin, Phone } from 'lucide-react';
import { easeOut, viewport } from '@/lib/motion';

const FinalContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("Message sent. I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('Failed to send message. Please try again.');
      }
    } catch {
      setSubmitStatus('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const success = submitStatus.toLowerCase().includes('sent');

  return (
    <section id="contact" className="scroll-mt-16 border-t border-white/10 py-20">
      <motion.div
        className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.85fr_1.15fr]"
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.16 } },
        }}
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
          }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Tell me what you are building.
          </h2>
          <p className="mt-4 max-w-md text-muted">
            New product, a stuck release, or a team that needs a React Native lead — send a note.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li>
              <a href="mailto:deepakchouhan10000@gmail.com" className="flex items-center gap-3 text-muted transition hover:text-cream">
                <Mail size={16} className="text-amber" />
                deepakchouhan10000@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+917869441524" className="flex items-center gap-3 text-muted transition hover:text-cream">
                <Phone size={16} className="text-amber" />
                +91 7869441524
              </a>
            </li>
            <li className="flex items-center gap-3 text-muted">
              <MapPin size={16} className="text-amber" />
              Indore, Madhya Pradesh, India
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/deepak-chouhan-a6965a172/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted transition hover:text-cream"
              >
                <Link size={16} className="text-amber" />
                LinkedIn
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
          }}
          className="rounded-3xl border border-white/10 bg-panel p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-2 block text-muted">Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-2 block text-muted">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-4 block text-sm">
            <span className="mb-2 block text-muted">Message</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              className="w-full resize-none rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
              placeholder="What do you need built?"
            />
          </label>

          {submitStatus && (
            <p className={`mt-4 rounded-xl px-3 py-2 text-sm ${success ? 'bg-mint/10 text-mint' : 'bg-red-500/10 text-red-300'}`}>
              {submitStatus}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 w-full rounded-full bg-amber py-3 text-sm font-semibold text-ink transition duration-500 ease-out hover:-translate-y-0.5 hover:bg-[#f0c57a] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
          >
            {isSubmitting ? 'Sending…' : 'Send message'}
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default FinalContact;
