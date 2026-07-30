"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";

export default function TestimonialsSection() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  // Full-width quote strip — different layout family from bento/grid
  return (
    <section className="section-py relative border-t border-white/[0.04]">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-16 max-w-xl">
          {t.testimonials.title}
        </h2>

        <div className="flex flex-col gap-12 md:gap-16">
          {t.testimonials.items.map((item, i) => (
            <motion.blockquote
              key={i}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`${i % 2 === 1 ? "md:pl-24" : "md:pr-24"} max-w-4xl`}
            >
              <p className="text-xl md:text-2xl font-medium tracking-tight leading-snug text-zinc-200">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="text-sm font-medium text-zinc-300">{item.author}</span>
                <span className="text-xs text-zinc-600">·</span>
                <span className="text-sm text-zinc-500">{item.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}