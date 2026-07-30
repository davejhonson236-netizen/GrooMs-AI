"use client";

import { useI18n } from "@/lib/i18n/context";

export default function Footer() {
  const { t, lang } = useI18n();
  void lang;

  return (
    <footer className="border-t border-white/[0.04] py-12">
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold tracking-tight">
            GrooMs<span className="text-accent">.</span>AI
          </span>
          <span className="text-xs text-zinc-600 font-mono">· {t.footer.tagline}</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-zinc-500 font-mono">
          <a href="https://t.me/Grrrrrrmsssssss" target="_blank" rel="noopener noreferrer"
            className="hover:text-accent transition-colors">Telegram</a>
          <span>{t.footer.location}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}