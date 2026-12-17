import MotionProvider from '@/components/MotionProvider';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import LatestProjectSection from '@/components/LatestProjectSection';
import MoreProjectsSection from '@/components/MoreProjectsSection';
import VisualJournalSection from '@/components/VisualJournalSection';
import SoundNotesSection from '@/components/SoundNotesSection';
import ContactFooter from '@/components/ContactFooter';

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen w-full bg-[#0A0A0B] text-[#F4F1EA]">
        <Header />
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
      </div>
    </MotionProvider>
  );
}
