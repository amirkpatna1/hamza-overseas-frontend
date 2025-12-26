import { Header, Footer } from '@/components/layout';
import {
  Hero,
  CountriesTicker,
  Countries,
  Services,
  JobCategories,
  WhyChooseUs,
  Testimonials,
  Process,
  Assessment,
  Resources,
  TrustBuilders,
  FAQ,
  Contact,
} from '@/components/sections';
import {
  WhatsAppWidget,
  SocialProofCounter,
  JobsTicker,
  StickyConsultationButton,
  ExitIntentPopup,
  LimitedSlotsBar,
} from '@/components/features';

export default function Home() {
  return (
    <>
      {/* Urgency Bar */}
      <LimitedSlotsBar />
      
      {/* Navigation */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Countries Ticker - Scrolling flags */}
        <CountriesTicker />

        {/* Jobs Ticker */}
        <JobsTicker />

        {/* Countries We Serve */}
        <Countries />

        {/* Our Services */}
        <Services />

        {/* Job Categories */}
        <JobCategories />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Success Stories / Testimonials */}
        <Testimonials />

        {/* How It Works / Process */}
        <Process />

        {/* Free Assessment Tool */}
        <Assessment />

        {/* Resources Section */}
        <Resources />

        {/* Trust Builders */}
        <TrustBuilders />

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Live Features / Widgets */}
      <WhatsAppWidget />
      <SocialProofCounter />
      <StickyConsultationButton />
      <ExitIntentPopup />
    </>
  );
}
