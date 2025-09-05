import AiInvestorSection from '@/components/sections/ai-investor';
import EducationSection from '@/components/sections/education';
import FeaturesSection from '@/components/sections/features';
import HeroSection from '@/components/sections/hero';
import MarketDataSection from '@/components/sections/market-data';
import NewsSection from '@/components/sections/news';
import PortfolioSection from '@/components/sections/portfolio';
import SecuritySection from '@/components/sections/security';

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarketDataSection />
      <FeaturesSection />
      <AiInvestorSection />
      <PortfolioSection />
      <EducationSection />
      <NewsSection />
      <SecuritySection />
    </>
  );
}
