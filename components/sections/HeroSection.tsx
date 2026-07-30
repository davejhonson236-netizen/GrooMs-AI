"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";

export default function HeroSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  // Asymmetric hero — left-aligned content, NOT centered
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Faint grid texture — not gradient blob */}
      <div className="absolute inset-0 bg-grid-faint opacity-40" />

      {/* Single radial accent glow — subtle, not AI-slop */}
      <div
        className="absolute top-1/3 right-[10%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: "#bef264" }}
      />

      <div className="container-x relative z-10 pt-24">
        <div className="max-w-3xl">
          {/* Headline — 2 lines max, left-aligned */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]"
          >
            {t.hero.headline}
          </motion.h1>

          {/* Subtext — max 20 words */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-lg text-zinc-400 max-w-xl leading-relaxed"
          >
            {t.hero.subtext}
          </motion.p>

          {/* Single CTA — no duplicate intent */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <a href="#contact" className="btn-primary">
              {t.hero.cta}
              <span className="text-lg">&rarr;</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip — stats inline, not as separate section */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 border-t border-white/[0.04]"
      >
        <div className="container-x flex items-center justify-between py-6">
          {[
            { num: "50+", label: lang(t, "Проекты", "Projects") },
            { num: "24/7", label: lang(t, "Поддержка", "Support") },
            { num: "<24h", label: lang(t, "Ответ", "Response") },
          ].map((s, i) => (
            <div key={i} className="flex items-baseline gap-2">
              <span className="text-2xl font-mono font-semibold text-accent">{s.num}</span>
              <span className="text-xs text-zinc-500 uppercase tracking-wider">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

type Dict = { nav: { services: string } };

function lang(t: Dict, ru: string, en: string) {
  return t.nav.services === "Услуги" ? ru : en;
}