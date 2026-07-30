"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Brain, Code2, Zap } from "lucide-react";
import GradientText from "@/components/misc/GradientText";
import AuroraBackground from "@/components/misc/AuroraBackground";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-premium opacity-30" />

      {/* Content */}
      <div className="relative z-10 section-container text-center pt-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full liquid-glass text-sm text-brand-400 mb-10 border border-brand-600/20"
        >
          <Sparkles size={15} className="text-brand-500" />
          <span className="font-medium">AI-разработчик & Интегратор</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7rem] font-bold tracking-[-0.03em] leading-[0.95]"
        >
          Создаю{" "}
          <GradientText as="span" className="block sm:inline">
            AI-решения
          </GradientText>{" "}
          <br className="hidden sm:block" />
          <span className="text-dark-200">для бизнеса</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed"
        >
          Разрабатываю AI-агентов, автоматизирую процессы и создаю цифровые
          продукты, которые экономят время и увеличивают продажи.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group px-8 py-4 text-base font-semibold rounded-2xl cta-btn flex items-center gap-2"
          >
            Обсудить проект
            <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
          </a>
          <a
            href="#about"
            className="px-8 py-4 text-base font-medium rounded-2xl liquid-glass text-dark-200 hover:text-white gold-glow-hover transition-all duration-400"
          >
            Подробнее
          </a>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-20 h-20 rounded-2xl liquid-glass hidden xl:flex items-center justify-center text-brand-600/20"
        >
          <Brain className="w-8 h-8" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-1/3 right-[8%] w-16 h-16 rounded-full liquid-glass hidden xl:flex items-center justify-center text-accent-600/20"
        >
          <Code2 className="w-6 h-6" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="absolute bottom-1/3 left-[15%] w-14 h-14 rounded-xl liquid-glass hidden xl:flex items-center justify-center text-brand-500/20"
        >
          <Zap className="w-5 h-5" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-dark-400 hover:text-brand-400 transition-colors duration-300"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-medium">SCROLL DOWN</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}