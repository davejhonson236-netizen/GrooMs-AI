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
        <div className="text-center mb-16">
          <h2 className="section-title">
            Мой <span className="gradient-text">процесс</span>
          </h2>
          <p className="section-subtitle mt-4">
            Проверенный workflow, который гарантирует результат.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600/50 via-brand-600/20 to-transparent" />

          <div className="flex flex-col gap-12 md:gap-16">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-6`}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <span className="text-4xl font-bold text-brand-600/20 font-mono">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{step.title}</h3>
                    <p className="text-dark-100 mt-2">{step.description}</p>
                    <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-accent-600/10 text-accent-400 border border-accent-600/20">
                      {step.duration}
                    </span>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-8 h-8 rounded-full bg-brand-600 border-4 border-dark-800 z-10 flex-shrink-0 mt-1 items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                  </div>

                  {/* Spacer for desktop */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}