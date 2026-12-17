'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const projects = [
  {
    id: 1,
    title: 'AFA: Meet People, Play Sports',
    description:
      'A sports networking app for finding nearby players, joining activities, and organizing games. Actively used across Australia, Malaysia, Singapore, and Indonesia.',
    technologies: ['React Native', 'iOS', 'Android'],
    live: 'https://apps.apple.com/in/app/afa-meet-people-play-sports/id1526420132',
    featured: true,
    impact: '100K+ downloads across 4 countries',
    android: 'https://play.google.com/store/apps/details?id=com.afausers&hl=en_IN',
    logo: '/afa-logo.png',
  },
  {
    id: 2,
    title: 'AFA Biz: Sports Venue Manager',
    description:
      'For venue owners who need bookings, schedules, and player activity in one place, with real-time updates instead of a pile of messages.',
    technologies: ['React Native', 'Realtime', 'iOS', 'Android'],
    live: 'https://apps.apple.com/in/app/afa-biz-sports-venue-manager/id1526421908',
    featured: true,
    impact: 'Venue operations in one app',
    android: 'https://play.google.com/store/apps/details?id=com.afavendor',
    logo: '/afa-logo.png',
  },
  {
    id: 3,
    title: '3Efreet — Package Delivery',
    description:
      'Schedule a delivery, track it live, and manage shipments without calling the driver for every update.',
    technologies: ['React Native', 'Tracking', 'iOS', 'Android'],
    live: 'https://apps.apple.com/in/app/3efreet-package-delivery/id1576048312',
    featured: false,
    impact: 'Live shipment tracking',
    android: 'https://play.google.com/store/apps/details?id=com.threeefreet.users',
    logo: '/3efreet-logo.png',
  },
  {
    id: 4,
    title: '3Efreet Partner',
    description:
      'The partner side of the same network: assignments, navigation, order updates, and earnings for people making the deliveries.',
    technologies: ['React Native', 'Realtime', 'iOS', 'Android'],
    live: 'https://apps.apple.com/in/app/3efreet-partner/id1576048423',
    featured: false,
    impact: 'Assignments and earnings',
    android: 'https://play.google.com/store/apps/details?id=com.threeefreet.partner',
    logo: '/3efreet-logo.png',
  },
  {
    id: 5,
    title: 'YAASS',
    description:
      'A privacy-focused social and dating app for making connections in a more controlled environment.',
    technologies: ['React Native', 'Privacy', 'iOS', 'Android'],
    live: 'https://apps.apple.com/in/app/yaass/id1562493671',
    featured: false,
    impact: 'Privacy-first social',
    android: 'https://play.google.com/store/apps/details?id=com.yaass.app',
    logo: '/yaass-logo.png',
    logoOnDark: true,
  },
  {
    id: 6,
    title: 'Tee Letrik',
    description:
      'Connects homeowners with electrical contractors — discovery, conversation, and booking in one place.',
    technologies: ['React Native', 'Marketplace', 'iOS', 'Android'],
    live: 'https://apps.apple.com/my/app/tee-letrik/id6444364810',
    featured: false,
    impact: 'Contractors and homeowners',
    android: 'https://play.google.com/store/apps/details?id=com.teeletrik.users',
    logo: '/tee-letrik-logo.png',
  },
];

const FinalProjects = () => {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Selected work</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Shipped on both stores.
          </h2>
          <p className="mt-4 text-muted">
            Six production apps. Each one is live on the App Store and Google Play.
          </p>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easeOut } },
              }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group flex flex-col rounded-3xl border border-white/10 bg-panel p-5 transition-colors duration-500 hover:border-amber/40 md:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl ${
                    'logoOnDark' in project && project.logoOnDark ? 'bg-ink ring-1 ring-white/15' : 'bg-white'
                  }`}
                >
                  <img src={project.logo} alt="" className="h-full w-full object-contain p-1.5" />
                </div>
                {project.featured && (
                  <span className="rounded-full border border-amber/40 px-2.5 py-1 text-[11px] uppercase tracking-wider text-amber">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-cream">{project.title}</h3>
              <p className="mt-1 text-sm text-mint">{project.impact}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-cream/80">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-4 border-t border-white/10 pt-4 text-sm">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cream transition hover:text-amber"
                >
                  App Store
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={project.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cream transition hover:text-amber"
                >
                  Google Play
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FinalProjects;
