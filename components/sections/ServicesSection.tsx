"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";

export default function ServicesSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  // 4 services of different weight — asymmetric bento, NOT 4 equal cards
  // AI Agents = hero (large), others = secondary
  const items = [
    { key: "agents", span: "md:col-span-2 md:row-span-2", featured: true },
    { key: "automation", span: "", featured: false },
    { key: "web", span: "", featured: false },
    { key: "platforms", span: "md:col-span-2", featured: false },
  ];

  return (
    <section id="services" className="section-py relative">
      <div className="container-x">
        {/* No eyebrow — headline alone is enough */}
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-12 max-w-xl">
          {t.services.title}
        </h2>

        {/* Asymmetric bento — 3 cols, varied cell sizes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {items.map((item, i) => {
            const data = (t.services.items as Record<string, { name: string; desc: string }>)[item.key];
            return (
              <motion.div
                key={item.key}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`${item.span} card-tinted card-tinted-hover rounded-xl p-6 md:p-8 flex flex-col`}
              >
                {/* Featured cell gets accent treatment */}
                {item.featured && (
                  <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-accent animate-pulse" />
                )}

                <div className={`${item.featured ? "text-5xl" : ""} font-mono text-xs text-zinc-500 mb-4`}>
                  0{i + 1}
                </div>

                <h3 className={`font-semibold tracking-tight mb-2 ${item.featured ? "text-2xl md:text-3xl" : "text-lg"}`}>
                  {data.name}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {data.desc}
                </p>

                {/* Featured cell gets tag chips */}
                {item.featured && (
                  <div className="mt-auto pt-6 flex flex-wrap gap-2">
                    {["Telegram", "WhatsApp", "GPT-4", "Claude"].map((tag) => (
                      <span key={tag} className="px-2.5 py-1 text-xs font-mono text-zinc-400 rounded border border-white/[0.06]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}