import { Send, Brain, Globe } from "lucide-react";

const navLinks = [
  { label: "Обо мне", href: "#about" },
  { label: "Услуги", href: "#services" },
  { label: "Процесс", href: "#process" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/30 to-transparent" />

      <div className="section-container py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Brand */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-tight gradient-text-gold">
              GrooMs AI
            </a>
            <p className="mt-5 text-sm text-dark-300 leading-relaxed max-w-xs">
              Разработка AI-агентов, автоматизация бизнес-процессов, создание
              сайтов и цифровых платформ.
            </p>
            <p className="mt-4 text-xs text-dark-400 uppercase tracking-widest">
              Казахстан · Работаю по всему миру
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-dark-400 mb-6">
              Навигация
            </h4>
            <nav className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-dark-300 hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-dark-400 mb-6">
              Связаться
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="https://t.me/Grrrrrrmsssssss"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-dark-300 hover:text-brand-400 transition-colors duration-300"
              >
                <Send size={14} />
                Telegram
              </a>
              <a
                href="#contact"
                className="flex items-center gap-3 text-sm text-dark-300 hover:text-brand-400 transition-colors duration-300"
              >
                <Globe size={14} />
                Связаться через сайт
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-400">
            &copy; {new Date().getFullYear()} GrooMs AI. Все права защищены.
          </p>
          <p className="text-xs text-dark-400 flex items-center gap-2">
            Built with <Brain size={12} className="text-brand-600" /> AI
          </p>
        </div>
      </div>
    </footer>
  );
}