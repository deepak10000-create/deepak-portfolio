"use client";

import FinalNavbar from '@/components/FinalNavbar';
import FinalHero from '@/components/FinalHero';
import FinalAbout from '@/components/FinalAbout';
import FinalProjects from '@/components/FinalProjects';
import FinalContact from '@/components/FinalContact';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 pt-16 md:pt-20">
      <FinalNavbar />
      <FinalHero />
      <FinalAbout />
      <FinalProjects />
      
      <FinalContact />
      
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 Deepak Chouhan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
