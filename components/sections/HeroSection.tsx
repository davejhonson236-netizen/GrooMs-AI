"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Brain, Code2, Zap } from "lucide-react";
import GradientText from "@/components/misc/GradientText";
import AuroraBackground from "@/components/misc/AuroraBackground";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora background */}
      <AuroraBackground />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Content */}
      <div className="relative z-10 section-container text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-brand-300 mb-8"
        >
          <Sparkles size={14} />
          AI-разработчик & Интегратор
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1]"
        >
          Создаю{" "}
          <GradientText as="span" className="block sm:inline">
            AI-решения
          </GradientText>{" "}
          <br className="hidden sm:block" />
          для бизнеса
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-lg md:text-xl text-dark-100 max-w-2xl mx-auto leading-relaxed"
        >
          Разрабатываю AI-агентов, автоматизирую процессы и создаю цифровые
          продукты, которые экономят время и увеличивают продажи.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative px-8 py-4 text-base font-medium rounded-xl bg-cta-gradient text-white hover:shadow-xl hover:shadow-brand-600/30 transition-all duration-300"
          >
            Обсудить проект
          </a>
          <a
            href="#about"
            className="px-8 py-4 text-base font-medium rounded-xl glass text-dark-100 hover:text-white hover:border-brand-600/30 transition-all duration-300"
          >
            Подробнее
          </a>
        </motion.div>

        {/* Floating tech elements */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[15%] w-20 h-20 rounded-2xl glass hidden lg:flex items-center justify-center text-brand-400/30"
        >
          <Brain className="w-8 h-8" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/3 right-[12%] w-16 h-16 rounded-full glass hidden lg:flex items-center justify-center text-accent-400/30"
        >
          <Code2 className="w-6 h-6" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-1/3 left-[20%] w-12 h-12 rounded-lg glass hidden lg:flex items-center justify-center text-brand-300/30"
        >
          <Zap className="w-5 h-5" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-dark-100 hover:text-white transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">SCROLL DOWN</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}