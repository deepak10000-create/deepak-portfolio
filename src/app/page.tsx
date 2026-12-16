"use client";

import FinalNavbar from '@/components/FinalNavbar';
import FinalHero from '@/components/FinalHero';
import FinalAbout from '@/components/FinalAbout';
import FinalExperience from '@/components/FinalExperience';
import FinalProjects from '@/components/FinalProjects';
import FinalContact from '@/components/FinalContact';

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <FinalNavbar />
      <main>
        <FinalHero />
        <FinalAbout />
        <FinalExperience />
        <FinalProjects />
        <FinalContact />
      </main>
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Deepak Chouhan</p>
          <p>Senior React Native Developer · Indore</p>
        </div>
      </footer>
    </div>
  );
}
