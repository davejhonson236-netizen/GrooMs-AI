"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

const messengerOptions = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "telegram", label: "Telegram" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
];

const projectTypes = [
  { value: "ai-agent", label: "AI-агент для бизнеса" },
  { value: "automation", label: "Автоматизация процессов" },
  { value: "website", label: "Разработка сайта" },
  { value: "platform", label: "Разработка платформы / SaaS" },
  { value: "other", label: "Другое" },
];

const budgetOptions = [
  { value: "under-1000", label: "До $1,000" },
  { value: "1000-5000", label: "$1,000 — $5,000" },
  { value: "5000-15000", label: "$5,000 — $15,000" },
  { value: "15000-50000", label: "$15,000 — $50,000" },
  { value: "50000-plus", label: "$50,000+" },
  { value: "unspecified", label: "Пока не определился" },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    messenger: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Ошибка отправки");

      setStatus("success");
      setForm({ name: "", messenger: "", projectType: "", budget: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const inputClasses =
    "w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-foreground placeholder:text-dark-400 focus:outline-none focus:border-brand-600/40 focus:ring-1 focus:ring-brand-600/20 transition-all duration-300 text-sm";

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container max-w-2xl">
        <div className="text-center mb-14">
          <h2 className="section-title">
            Начать <span className="gradient-text-gold">проект</span>
          </h2>
          <p className="section-subtitle mt-5 mx-auto">
            Расскажите о вашем проекте. Я отвечу в течение 24 часов.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass rounded-3xl p-8 md:p-10 space-y-6 relative overflow-hidden"
        >
          {/* Top accent */}
          <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-brand-600/20 to-transparent" />

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2.5 text-dark-200">
              Имя <span className="text-brand-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={inputClasses}
              placeholder="Ваше имя"
            />
          </div>

          {/* Two columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2.5 text-dark-200">
                Мессенджер <span className="text-brand-500">*</span>
              </label>
              <select
                required
                value={form.messenger}
                onChange={(e) => updateField("messenger", e.target.value)}
                className={inputClasses}
              >
                <option value="" disabled>Выберите</option>
                {messengerOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-dark-800">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2.5 text-dark-200">
                Бюджет
              </label>
              <select
                value={form.budget}
                onChange={(e) => updateField("budget", e.target.value)}
                className={inputClasses}
              >
                <option value="" disabled>Выберите</option>
                {budgetOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-dark-800">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project type */}
          <div>
            <label className="block text-sm font-medium mb-2.5 text-dark-200">
              Тип проекта <span className="text-brand-500">*</span>
            </label>
            <select
              required
              value={form.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              className={inputClasses}
            >
              <option value="" disabled>Выберите услугу</option>
              {projectTypes.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-dark-800">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-2.5 text-dark-200">
              Сообщение <span className="text-brand-500">*</span>
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className={`${inputClasses} resize-none`}
              placeholder="Расскажите о вашем проекте..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl cta-btn text-base font-semibold disabled:opacity-50"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Отправка...
              </>
            ) : status === "success" ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Отправлено!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Отправить заявку
              </>
            )}
          </button>

          {status === "error" && (
            <p className="text-center text-sm text-red-400">
              Произошла ошибка. Попробуйте ещё раз.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}