"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Что такое AI-агент и зачем он нужен?",
    a: "AI-агент — это виртуальный ассистент, который общается с клиентами, обрабатывает заявки и выполняет задачи без участия человека. Он работает 24/7, не болеет и не уходит в отпуск. Помогает снизить нагрузку на команду и увеличить скорость ответа.",
  },
  {
    q: "Какие задачи можно автоматизировать?",
    a: "Практически любые повторяющиеся процессы: обработка заявок, ответы на типовые вопросы, отправка уведомлений, работа с CRM, генерация документов, сбор аналитики, публикация контента в соцсети и многое другое.",
  },
  {
    q: "Сколько времени занимает разработка?",
    a: "Простой лендинг — 3-5 дней. AI-агент для Telegram — 1-2 недели. SaaS-платформа — 2-4 недели. Точные сроки зависят от объёма и сложности проекта.",
  },
  {
    q: "Как формируется стоимость?",
    a: "Стоимость зависит от сложности проекта, количества интеграций и требуемых функций. После бесплатного анализа я подготовлю детальную смету. Начинается от $500 за простые проекты.",
  },
  {
    q: "Работаете с клиентами из других стран?",
    a: "Да, работаю удалённо с клиентами по всему миру. Основная локация — Казахстан, но проекты реализую для компаний из СНГ, Европы и США. Общение на русском и английском языках.",
  },
  {
    q: "Что происходит после запуска?",
    a: "После запуска я предоставляю поддержку: мониторинг работы, исправление багов, оптимизация производительности, доработки по запросу. Первые 2 недели — бесплатная поддержка.",
  },
  {
    q: "Можно ли интегрировать с текущими системами?",
    a: "Да, интеграция с существующими системами — одна из ключевых компетенций. Работаю с CRM, мессенджерами, платёжными системами, ERP, Google Sheets, email и любыми API.",
  },
  {
    q: "Нужно ли мне техническое знание для работы с AI?",
    a: "Нет, всё будет настроено под вас. Я создаю понятные интерфейсы и обучаю вашу команду. AI-агенты работают в привычных мессенджерах (Telegram, WhatsApp), а не в сложных панелях.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding relative">
      <div className="section-container max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Часто задаваемые <span className="gradient-text">вопросы</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-sm font-medium pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-dark-100 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 text-sm text-dark-100 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}