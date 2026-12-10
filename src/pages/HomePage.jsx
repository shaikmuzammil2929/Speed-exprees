import HeroSection from '../components/HeroSection';
import CountriesBar from '../components/CountriesBar';
import AboutSection from '../components/AboutSection';
import CarrierServicesSection from '../components/CarrierServicesSection';
import CategorySection from '../components/CategorySection';
import GallerySection from '../components/GallerySection';
import HowItWorksSection from '../components/HowItWorksSection';
import BenefitsSection from '../components/BenefitsSection';
import CtaBanner from '../components/CtaBanner';
import { useDocumentTitle } from '../hooks/useScrollReveal';

export default function HomePage() {
  useDocumentTitle(
    'Small Express | International Courier Box & Cargo Service',
    'Lowest cost & fast international courier box and cargo service from Hyderabad to USA, UK, Canada, Germany, New Zealand and Australia.'
  );

  return (
    <main>
      <HeroSection />
      <CountriesBar />
      <AboutSection />
      <CarrierServicesSection />
      <CategorySection />
      <GallerySection />
      <HowItWorksSection />
      <BenefitsSection />
      <CtaBanner />
    </main>
  );
}
