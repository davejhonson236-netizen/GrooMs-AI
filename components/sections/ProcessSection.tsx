"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";

export default function ProcessSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  // Horizontal timeline — different layout family from services bento
  const steps = [1, 2, 3, 4].map((n) => ({
    num: String(n).padStart(2, "0"),
    ...(t.process.steps as Record<number, { name: string; desc: string }>)[n],
  }));

  return (
    <section id="process" className="section-py relative border-t border-white/[0.04]">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-16 max-w-xl">
          {t.process.title}
        </h2>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Connecting line — desktop only */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] right-[-40%] h-px bg-gradient-to-r from-white/10 to-transparent" />
              )}

              <div className="w-12 h-12 rounded-lg border border-white/[0.08] flex items-center justify-center font-mono text-sm text-accent mb-5">
                {step.num}
              </div>

              <h3 className="font-medium text-base mb-2">{step.name}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}