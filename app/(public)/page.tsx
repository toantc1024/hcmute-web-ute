import UniversityHero from "@/components/sections/university-hero";
import UniversityStats from "@/components/sections/university-stats";
import CoreValues from "@/components/sections/core-values";
import VideoIntroduction from "@/components/sections/video-introduction";
import UniversityLeadership from "@/components/sections/university-leadership";
import PartnerLogos from "@/components/sections/partner-logos";
import NewsSection from "@/components/sections/news-section";
import UnitsSection from "@/components/sections/units-section";
import FeatureShowcase from "@/components/sections/feature-showcase";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <UniversityHero />
      <UniversityStats />
      <CoreValues />
      <VideoIntroduction />
      <UniversityLeadership />
      <FeatureShowcase />
      <UnitsSection />
      <PartnerLogos />
      <NewsSection />
    </div>
  );
}
