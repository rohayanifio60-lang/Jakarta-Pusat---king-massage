import { useEffect, useState } from 'react';
import { REGIONS, type ServicePackage } from './data/content';
import {
  buildRegionSeoTitle,
  type ArticleItem,
  type RegionInfo,
  type RegionSlug,
  type TherapistItem,
} from './utils/massage';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TherapistsSection } from './components/TherapistsSection';
import { AreasSection } from './components/AreasSection';
import { BlogSection } from './components/BlogSection';
import { ArticleModal } from './components/ArticleModal';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeRegionSlug, setActiveRegionSlug] = useState<RegionSlug>('jakarta-pusat');
  const [selectedServiceName, setSelectedServiceName] = useState<string>(
    'Traditional Full Body Massage (90 Menit)'
  );
  const [selectedTherapistName, setSelectedTherapistName] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const activeRegion: RegionInfo =
    REGIONS.find((r) => r.slug === activeRegionSlug) ?? REGIONS[0];

  // Dynamically update page title and meta description for active Jakarta subdomain/article
  useEffect(() => {
    const title = activeArticle
      ? `${activeArticle.title} | Blog King Massage`
      : buildRegionSeoTitle(activeRegion);
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        activeArticle ? activeArticle.excerpt : activeRegion.seoDescription
      );
    }
  }, [activeRegion, activeArticle]);

  const scrollToBooking = () => {
    const el = document.getElementById('pesan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (pkg: ServicePackage) => {
    setSelectedServiceName(`${pkg.name} (${pkg.duration})`);
    scrollToBooking();
  };

  const handleSelectTherapist = (therapist: TherapistItem) => {
    setSelectedTherapistName(therapist.name);
    scrollToBooking();
  };

  const handleSelectRegion = (region: RegionInfo) => {
    setActiveRegionSlug(region.slug);
  };

  const handleBookForRegion = (region: RegionInfo) => {
    setActiveRegionSlug(region.slug);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171C19]">
      <Header activeRegionName={activeRegion.name} />

      <main className="flex-1">
        <HeroSection activeRegion={activeRegion} />

        <ServicesSection
          selectedServiceName={selectedServiceName}
          onSelectService={handleSelectService}
        />

        <TherapistsSection
          selectedTherapistName={selectedTherapistName}
          onSelectTherapist={handleSelectTherapist}
          activeRegionSlug={activeRegionSlug}
        />

        <AreasSection
          activeRegion={activeRegion}
          onSelectRegion={handleSelectRegion}
          onBookForRegion={handleBookForRegion}
        />

        <BlogSection onOpenArticle={setActiveArticle} />

        <BookingSection
          regionSlug={activeRegionSlug}
          serviceName={selectedServiceName}
          therapistName={selectedTherapistName}
          onRegionChange={setActiveRegionSlug}
          onServiceChange={setSelectedServiceName}
          onTherapistChange={setSelectedTherapistName}
        />

        <FaqSection />
      </main>

      <Footer onSelectRegion={handleSelectRegion} />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenArticle={setActiveArticle}
      />
    </div>
  );
}
