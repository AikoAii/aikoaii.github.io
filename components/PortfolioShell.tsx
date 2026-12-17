'use client';

import { useEffect, useRef } from 'react';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import LatestProjectSection from '@/components/LatestProjectSection';
import MoreProjectsSection from '@/components/MoreProjectsSection';
import VisualJournalSection from '@/components/VisualJournalSection';
import SoundNotesSection from '@/components/SoundNotesSection';
import ContactFooter from '@/components/ContactFooter';
import FocusedWorkPage from '@/components/FocusedWorkPage';

export default function PortfolioShell() {
  const { focusedPage } = usePortfolioExperience();
  const focusedContainerRef = useRef<HTMLElement>(null);

  // Reset inner viewport scroll cleanly whenever switching Focused Pages
  useEffect(() => {
    if (focusedPage && focusedContainerRef.current) {
      focusedContainerRef.current.scrollTop = 0;
    }
  }, [focusedPage]);

  if (focusedPage === null) {
    return (
      <>
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <LatestProjectSection />
          <MoreProjectsSection />
          <VisualJournalSection />
          <SoundNotesSection />
        </main>
        <ContactFooter />
      </>
    );
  }

  return (
    <main
      ref={focusedContainerRef}
      aria-live="polite"
      className="h-[calc(100dvh-4.125rem)] w-full overflow-y-auto overflow-x-hidden overscroll-contain"
    >
      {focusedPage === 'about' && <AboutSection isFocused />}
      {focusedPage === 'explore' && <ServicesSection isFocused />}
      {focusedPage === 'work' && <FocusedWorkPage />}
      {focusedPage === 'photo' && <VisualJournalSection isFocused />}
      {focusedPage === 'sound' && <SoundNotesSection isFocused />}
      {focusedPage === 'contact' && <ContactFooter isFocused />}
    </main>
  );
}
