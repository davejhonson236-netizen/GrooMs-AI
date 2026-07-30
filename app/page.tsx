import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HeroSection } from "@/components/ui/hero-section-2";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection
          logo={{
            url: "https://vucvdpamtrjkzmubwlts.supabase.co/storage/v1/object/public/users/user_2zMtrqo9RMaaIn4f8F2z3oeY497/avatar.png",
            alt: "GrooMs AI Logo",
            text: "GrooMs AI",
          }}
          slogan="AI-РАЗРАБОТЧИК & ИНТЕГРАТОР"
          title={
            <>
              Создаю{" "}
              <span className="gradient-text-gold">AI-решения</span>
              <br />
              для бизнеса
            </>
          }
          subtitle="Разрабатываю AI-агентов, автоматизирую процессы и создаю цифровые продукты, которые экономят время и увеличивают продажи. Интеллектуальные решения, которые работают 24/7."
          callToAction={{
            text: "Обсудить проект",
            href: "#contact",
          }}
          backgroundImage="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0"
          contactInfo={{
            website: "grooms-ai.vercel.app",
            phone: "Telegram: @Grrrrrrmsssssss",
            address: "Казахстан · Работаю по всему миру",
          }}
        />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}