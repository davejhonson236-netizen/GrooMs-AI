"use client";

import { motion } from "framer-motion";
import { Bot, Zap, Settings, Shield } from "lucide-react";
import StatsCounter from "@/components/misc/StatsCounter";

const stats = [
  { end: 50, suffix: "+", label: "Проектов" },
  { end: 30, suffix: "+", label: "Клиентов" },
  { end: 100, suffix: "+", label: "Интеграций" },
];

const features = [
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI-агенты",
    text: "Интеллектуальные агенты, которые работают 24/7 вместо сотрудников. Консультация, обработка заявок, сопровождение.",
    tags: ["ChatGPT", "Claude", "Telegram"],
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Автоматизация",
    text: "CRM, email, мессенджеры, документооборот. Ваш бизнес работает быстрее без ручной рутины.",
    tags: ["n8n", "Make", "Zapier"],
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Сайты и SaaS",
    text: "Современные сайты и SaaS-платформы с акцентом на дизайн, скорость и конверсию.",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Надёжность",
    text: "Проверенная архитектура, безопасная разработка, масштабируемость и полная поддержка.",
    tags: ["Масштабируемость", "Безопасность", "Мониторинг"],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <h2 className="section-title">
            AI как инструмент для{" "}
            <span className="gradient-text-gold">роста бизнеса</span>
          </h2>
          <p className="section-subtitle mt-5 mx-auto">
            Помогаю бизнесу внедрять современные AI-решения, автоматизировать
            рутинные процессы и создавать цифровые продукты.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-24">
          {features.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass liquid-glass-hover rounded-3xl p-8 md:p-10 group relative overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-brand-600/10 border border-brand-600/20 flex items-center justify-center text-brand-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed mb-4">{card.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 text-xs rounded-full bg-white/[0.03] text-dark-300 border border-white/[0.06]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {stats.map((s) => (
            <StatsCounter key={s.label} end={s.end} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}