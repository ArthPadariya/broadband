import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustBar } from "./components/TrustBar";
import { ProvidersSection } from "./components/ProvidersSection";
import { PlansSection } from "./components/PlansSection";
import { OTTSection } from "./components/OTTSection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { ServiceAreas } from "./components/ServiceAreas";
import { Testimonials } from "./components/Testimonials";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingCTA } from "./components/FloatingCTA";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#FFFFFF" }}>
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ProvidersSection />
      <PlansSection />
      <OTTSection />
      <WhyChooseUs />
      <ServiceAreas />
      <Testimonials />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </div>
  );
}