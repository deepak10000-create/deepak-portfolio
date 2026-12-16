'use client';

import { motion } from 'framer-motion';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const roles = [
  {
    period: '2023 — Present',
    title: 'Senior React Native Developer',
    company: 'Segwitz Sdn. Bhd.',
    points: [
      'Architected React Native apps for Android and iOS: reusable UI, navigation, and state with Redux Toolkit, Zustand, and Context.',
      'Connected REST and GraphQL, Firebase, push notifications, and real-time features, with an offline-first path on SQLite, caching, and queued sync.',
      'Took apps through debugging, Crashlytics, CI/CD, OTA updates, and releases on the App Store and Google Play.',
    ],
  },
  {
    period: '2020 — 2023',
    title: 'React Native Developer',
    company: 'YAASS',
    points: [
      'Shipped React Native apps with reusable UI, responsive layouts, and REST integrations.',
      'Built WebRTC audio and video, Socket.IO messaging, Firebase, and offline sync.',
      'Fixed production defects and worked with QA and backend on fixes that stayed fixed.',
    ],
  },
];

const FinalExperience = () => {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Experience</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Six years, two roles.
          </h2>
          <p className="mt-4 text-muted">
            Senior engineer at Segwitz now. React Native developer at YAASS before that.
            MCA from RGPV University, India.
          </p>
        </Reveal>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14 } },
          }}
          className="mt-12 space-y-4"
        >
          {roles.map((role) => (
            <motion.li
              key={role.company}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easeOut } },
              }}
              className="rounded-3xl border border-white/10 bg-panel p-6 md:p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-cream">{role.title}</h3>
                  <p className="mt-1 text-sm text-mint">{role.company}</p>
                </div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{role.period}</p>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

export default FinalExperience;
