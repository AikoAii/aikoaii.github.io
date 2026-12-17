import MotionProvider from '@/components/MotionProvider';
import PortfolioExperienceProvider from '@/components/PortfolioExperienceProvider';
import IntroCurtain from '@/components/IntroCurtain';
import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import PortfolioShell from '@/components/PortfolioShell';

export default function HomePage() {
  return (
    <MotionProvider>
      <PortfolioExperienceProvider>
        <div className="min-h-screen w-full overflow-x-clip bg-[#0A0A0B] text-[#F4F1EA]">
          <IntroCurtain />
          <CustomCursor />
          <Header />
          <PortfolioShell />
        </div>
      </PortfolioExperienceProvider>
    </MotionProvider>
  );
}
