import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandCarousel from './components/BrandCarousel';
import ProblemSolution from './components/ProblemSolution';
import FeaturesSection from './components/FeaturesSection';
import StatsFAQSection from './components/StatsFAQSection';
import Services from './components/Services';
import WhatsAppButton from './components/WhatsAppButton';
import LeadPopup from './components/LeadPopup';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import ServiceCategories from './components/ServiceCategories';
import TopBanner from './components/TopBanner';
import CustomCursor from './components/CustomCursor';
import Portfolio from './components/Portfolio';
import Founder from './components/Founder';
import Testimonials from './components/Testimonials';
import { LanguageProvider } from './context/LanguageContext';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';

function App() {
  return (
    <LanguageProvider>
      <HelmetProvider>
        <SEO />
        <div className="bg-brand-black min-h-screen text-white selection:bg-brand-orange selection:text-white cursor-none"> {/* Disable default cursor here too for safety */}
          <CustomCursor />
          <TopBanner />
          <div className="relative">
            <Navbar />
            <WhatsAppButton />
            <LeadPopup />
            <main>
              <section id="hero">
                <Hero />
              </section>

              <section id="logos">
                <BrandCarousel />
              </section>

              <section id="problems">
                <ProblemSolution />
              </section>

              <section id="portfolio">
                <Portfolio />
              </section>

              <Services />

              <ServiceCategories />

              <section id="plans">
                <FeaturesSection />
              </section>

              <section id="faq">
                <StatsFAQSection />
              </section>

              <Founder />

              <Testimonials />

              <section id="contact">
                <CTASection />
              </section>
            </main>
            <Footer />
          </div>
        </div>
      </HelmetProvider>
    </LanguageProvider>
  );
}

export default App;
