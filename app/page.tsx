import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Anti-slop architecture: 5 sections, 4 different layout families */}
        {/* 1. Hero — asymmetric left-aligned, bottom strip (NOT centered) */}
        <HeroSection />
        {/* 2. Services — asymmetric bento grid (NOT 4 equal cards) */}
        <ServicesSection />
        {/* 3. Process — horizontal 4-col timeline (NOT vertical zigzag) */}
        <ProcessSection />
        {/* 4. Testimonials — alternating full-width quotes (NOT grid) */}
        <TestimonialsSection />
        {/* 5. Contact — split 2-col form+info (NOT centered form) */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}