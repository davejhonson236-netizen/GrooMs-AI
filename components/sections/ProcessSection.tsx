"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Анализ",
    description: "Погружаюсь в ваш бизнес: изучаю процессы, боли, цели.",
    duration: "1-2 дня",
  },
  {
    number: "02",
    title: "Проектирование",
    description: "Разрабатываю архитектуру: схемы интеграций, прототипы, ТЗ.",
    duration: "2-5 дней",
  },
  {
    number: "03",
    title: "Разработка",
    description: "Пишу код, настраиваю AI-агентов, интегрирую системы.",
    duration: "1-4 недели",
  },
  {
    number: "04",
    title: "Запуск",
    description: "Тестирование, деплой, обучение вашей команды.",
    duration: "1-3 дня",
  },
  {
    number: "05",
    title: "Поддержка",
    description: "Мониторинг, доработки, оптимизация.",
    duration: "Постоянно",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="section-padding relative">
      <div className="section-container">
        <div className="text-center mb-20">
          <h2 className="section-title">
            Мой <span className="gradient-text-gold">процесс</span>
          </h2>
          <p className="section-subtitle mt-5 mx-auto">
            Проверенный workflow, который гарантирует результат.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600/40 via-brand-600/15 to-transparent md:-translate-x-px" />

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-start gap-6"
                >
                  {/* Desktop layout */}
                  <div className={`hidden md:block w-1/2 ${isLeft ? "text-right pr-12" : "text-left pl-12 order-2"}`}>
                    <span className="text-5xl font-bold text-brand-600/15 font-mono tracking-tighter">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{step.title}</h3>
                    <p className="text-dark-300 mt-2 text-sm leading-relaxed">{step.description}</p>
                    <span className="inline-block mt-4 px-4 py-1.5 text-xs rounded-full bg-brand-600/10 text-brand-400 border border-brand-600/20 font-medium">
                      {step.duration}
                    </span>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-600 border-2 border-dark-800 z-10 mt-2 shadow-lg shadow-brand-600/30" />

                  {/* Mobile layout */}
                  <div className="md:hidden flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-600/10 border border-brand-600/20 flex items-center justify-center text-brand-400 font-mono text-sm font-bold">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="text-dark-300 mt-1 text-sm">{step.description}</p>
                      <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-brand-600/10 text-brand-400 border border-brand-600/20">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}