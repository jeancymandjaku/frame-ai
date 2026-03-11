import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import LogoCarousel from '@/components/landing/LogoCarousel';
import DemoVideo from '@/components/landing/DemoVideo';
import Features from '@/components/landing/Features';
import Pricing from '@/components/landing/Pricing';
import Testimonials from '@/components/landing/Testimonials';
import FAQ from '@/components/landing/FAQ';
import Download from '@/components/landing/Download';
import Footer from '@/components/landing/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <LogoCarousel />
      <DemoVideo />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Download />
      <Footer />
    </div>
  );
};

export default Index;
