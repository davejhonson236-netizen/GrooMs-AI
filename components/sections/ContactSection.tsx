"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactSection() {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", messenger: "", projectType: "", budget: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", messenger: "", projectType: "", budget: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputCls =
    "w-full px-4 py-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20 transition-all text-sm";

  const messengerOpts = lang === "ru"
    ? ["Telegram", "WhatsApp", "X (Twitter)", "Facebook", "Instagram"]
    : ["Telegram", "WhatsApp", "X (Twitter)", "Facebook", "Instagram"];

  const projectOpts = lang === "ru"
    ? ["AI-агент", "Автоматизация", "Сайт", "SaaS-платформа", "Другое"]
    : ["AI Agent", "Automation", "Website", "SaaS Platform", "Other"];

  const budgetOpts = lang === "ru"
    ? ["До $1K", "$1K–$5K", "$5K–$15K", "$15K–$50K", "$50K+", "Не определился"]
    : ["Under $1K", "$1K–$5K", "$5K–$15K", "$15K–$50K", "$50K+", "Not sure"];

  // Asymmetric layout — form left, info right (different from standard centered form)
  return (
    <section id="contact" className="section-py relative border-t border-white/[0.04]">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left — heading + info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
              {t.contact.title}
            </h2>
            <p className="text-zinc-400 max-w-md leading-relaxed mb-10">
              {t.contact.subtext}
            </p>

            <div className="flex flex-col gap-3">
              <a href="https://t.me/Grrrrrrmsssssss" target="_blank" rel="noopener noreferrer"
                className="text-sm text-zinc-300 hover:text-accent transition-colors font-mono">
                → @Grrrrrrmsssssss
              </a>
              <p className="text-sm text-zinc-500 font-mono">
                → {lang === "ru" ? "Казахстан · По всему миру" : "Kazakhstan · Worldwide"}
              </p>
            </div>
          </div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            <div>
              <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">
                {t.contact.name} *
              </label>
              <input type="text" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls} placeholder={lang === "ru" ? "Иван" : "John"} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">
                  {t.contact.messenger}
                </label>
                <select value={form.messenger}
                  onChange={(e) => setForm({ ...form, messenger: e.target.value })}
                  className={inputCls}>
                  <option value="" disabled className="bg-zinc-900">—</option>
                  {messengerOpts.map((o) => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">
                  {t.contact.budget}
                </label>
                <select value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className={inputCls}>
                  <option value="" disabled className="bg-zinc-900">—</option>
                  {budgetOpts.map((o) => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">
                {t.contact.projectType}
              </label>
              <select value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className={inputCls}>
                <option value="" disabled className="bg-zinc-900">—</option>
                {projectOpts.map((o) => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-500 mb-2 uppercase tracking-wider">
                {t.contact.message} *
              </label>
              <textarea required rows={4} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputCls} resize-none`}
                placeholder={lang === "ru" ? "Расскажите о проекте..." : "Tell me about your project..."} />
            </div>

            <button type="submit" disabled={status === "loading"}
              className="btn-primary w-full justify-center">
              {status === "loading" ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> {lang === "ru" ? "Отправка..." : "Sending..."}</>
              ) : status === "success" ? (
                <><CheckCircle2 className="w-4 h-4" /> {t.contact.success}</>
              ) : (
                <><Send className="w-4 h-4" /> {t.contact.submit}</>
              )}
            </button>

            {status === "error" && (
              <p className="text-sm text-red-400 text-center">
                {lang === "ru" ? "Ошибка. Попробуйте ещё раз." : "Error. Try again."}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}