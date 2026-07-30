"use client";

import { motion } from "framer-motion";
import { Bot, Zap, Settings } from "lucide-react";
import StatsCounter from "@/components/misc/StatsCounter";

const stats = [
  { end: 50, suffix: "+", label: "Проектов выполнено" },
  { end: 30, suffix: "+", label: "Довольных клиентов" },
  { end: 100, suffix: "+", label: "Интеграций с AI" },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            AI как инструмент для <span className="gradient-text">роста бизнеса</span>
          </h2>
          <p className="section-subtitle mt-4">
            Помогаю бизнесу внедрять современные AI-решения, автоматизировать
            рутинные процессы и создавать цифровые продукты.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {[
            {
              icon: <Bot className="w-6 h-6" />,
              title: "AI-агенты",
              text: "Разрабатываю интеллектуальных агентов, которые работают вместо сотрудников 24/7. Консультация клиентов, обработка заявок, выполнение задач.",
              tags: ["ChatGPT", "Claude", "Telegram боты"],
            },
            {
              icon: <Settings className="w-6 h-6" />,
              title: "Автоматизация",
              text: "Автоматизирую рутинные задачи: CRM, email, мессенджеры, документооборот. Ваш бизнес работает быстрее без ручной рутины.",
              tags: ["n8n", "Make", "Zapier"],
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Сайты и платформы",
              text: "Создаю современные сайты и SaaS-платформы с акцентом на дизайн, скорость и конверсию. От лендинга до полной платформы.",
              tags: ["Next.js", "React", "SaaS"],
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-400 mb-5">
                {card.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-dark-100 text-sm leading-relaxed mb-4">{card.text}</p>
              <div className="flex flex-wrap gap-2">
                {card.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs rounded-full bg-brand-600/10 text-brand-300 border border-brand-600/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {stats.map((s) => (
            <StatsCounter key={s.label} end={s.end} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}