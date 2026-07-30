"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "AI-агент, который разработал GrooMs AI, обрабатывает 80% обращений наших клиентов. Экономия на отделе поддержки — колоссальная.",
    name: "Алексей Петров",
    initial: "А",
  },
  {
    text: "Автоматизация воронки продаж увеличила конверсию на 45%. Мы перестали терять заявки.",
    name: "Мария Козлова",
    initial: "М",
  },
  {
    text: "GrooMs AI создал наш SaaS-продукт с нуля. От идеи до работающей платформы за 3 недели. Качество на уровне.",
    name: "Дмитрий Волков",
    initial: "Д",
  },
  {
    text: "Сайт с AI-консультантом полностью изменил нашу воронку. Заявок стало в 3 раза больше.",
    name: "Елена Смирнова",
    initial: "Е",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Что говорят <span className="gradient-text">клиенты</span>
          </h2>
          <p className="section-subtitle mt-4">
            Результаты, которые говорят сами за себя.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-8"
            >
              <Quote className="w-8 h-8 text-brand-600/30 mb-4" />
              <p className="text-foreground/90 leading-relaxed italic mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-600/20 flex items-center justify-center text-brand-400 font-semibold text-sm">
                  {t.initial}
                </div>
                <span className="text-sm font-medium">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}