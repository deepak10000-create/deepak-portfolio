'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Download, Link, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const groups = [
  {
    title: 'Mobile',
    items: ['React Native', 'TypeScript', 'React Navigation', 'iOS & Android'],
  },
  {
    title: 'Data & realtime',
    items: ['Redux Toolkit', 'Zustand', 'WebRTC', 'Firebase'],
  },
  {
    title: 'Production',
    items: ['Offline-first', 'SQLite', 'Crashlytics', 'CI/CD & OTA'],
  },
];

const FinalAbout = () => {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-16 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-amber">About</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Apps that stay fast after the first release.
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.16 } },
          }}
          className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr]"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
            }}
            className="space-y-5 text-base leading-relaxed text-muted"
          >
            <p>
              With 6+ years in React Native, I have shipped mobile apps with 100K+ downloads
              across Australia, Malaysia, Singapore, and Indonesia. The work covers iOS and
              Android, real-time features, and architectures that a team can keep extending.
            </p>
            <p>
              I lead implementation, set the patterns other developers follow, and spend time
              on the unglamorous parts: list performance, crash fixes, and production debugging.
            </p>
            <p>
              Mentoring juniors and tightening the release path has been as important as the
              features themselves.
            </p>
          </motion.div>

          <motion.aside
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
            }}
            className="rounded-3xl border border-white/10 bg-panel p-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                <img
                  src="/profile-photo.png"
                  alt=""
                  className="h-full w-full object-cover object-[center_22%]"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-cream">Deepak Chouhan</p>
                <p className="text-sm text-amber">Senior React Native Developer</p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-muted">
                <MapPin size={16} className="text-amber" />
                Indore, Madhya Pradesh, India
              </li>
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

            <a
              href="/Deepak_Chouhan_Resume.pdf"
              download="Deepak_Chouhan_Resume.pdf"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-cream transition hover:border-amber hover:text-amber"
            >
              <Download size={15} />
              Download resume
            </a>
          </motion.aside>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.8, delay: index * 0.1, ease: easeOut }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-500 hover:border-white/20"
            >
              <h3 className="font-display text-lg font-semibold text-cream">{group.title}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalAbout;
