"use client";

import { Bot, Workflow, Globe, Layers } from "lucide-react";
import ServiceCard from "@/components/misc/ServiceCard";

const services = [
  {
    icon: <Bot className="w-7 h-7" />,
    title: "AI-агенты и AI-кураторы",
    description:
      "Разрабатываю интеллектуальных AI-агентов, которые работают вместо сотрудников 24/7. Консультация клиентов, обработка заявок, сопровождение и выполнение многоэтапных задач.",
    tags: ["Консультация клиентов", "Обработка заявок", "Ответы на вопросы", "Сопровождение"],
  },
  {
    icon: <Workflow className="w-7 h-7" />,
    title: "Автоматизация бизнес-процессов",
    description:
      "Автоматизирую рутинные задачи, чтобы ваш бизнес работал быстрее и эффективнее. CRM, email, мессенджеры, документооборот, API-интеграции.",
    tags: ["CRM-системы", "Google Sheets", "Электронная почта", "Telegram"],
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: "Разработка сайтов",
    description:
      "Создаю современные сайты с акцентом на дизайн, скорость и конверсию. Лендинги, корпоративные сайты, портфолио, AI-интегрированные веб-приложения.",
    tags: ["Лендинги", "Корпоративные сайты", "Портфолио", "Сайты услуг"],
  },
  {
    icon: <Layers className="w-7 h-7" />,
    title: "Разработка платформ",
    description:
      "Разрабатываю платформы под ваш бизнес: CRM/ERP, клиентские порталы, SaaS, маркетплейсы, панели управления, AI-сервисы. Индивидуально и масштабируемо.",
    tags: ["CRM/ERP-системы", "Клиентские порталы", "SaaS-платформы", "Маркетплейсы"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding relative">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Что я <span className="gradient-text">делаю</span>
          </h2>
          <p className="section-subtitle mt-4">
            Помогаю бизнесу внедрять AI-решения, автоматизировать процессы и
            создавать цифровые продукты, которые экономят время и увеличивают
            продажи.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}