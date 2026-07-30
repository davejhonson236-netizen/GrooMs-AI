import { Send, Brain, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-600/50 to-transparent" />

      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="text-xl font-bold tracking-tight gradient-text">
              GrooMs AI
            </a>
            <p className="mt-4 text-sm text-dark-100 leading-relaxed">
              Разработка AI-агентов, автоматизация бизнес-процессов, создание
              сайтов и цифровых платформ. Интеллектуальные решения, которые
              экономят время и увеличивают продажи.
            </p>
            <p className="mt-4 text-sm text-dark-100">
              Казахстан (работаю по всему миру)
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-dark-100 mb-4">
              Навигация
            </h4>
            <nav className="flex flex-col gap-3">
              {["Обо мне", "Услуги", "Процесс", "Отзывы", "FAQ", "Контакты"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item === "Обо мне" ? "about" : item === "Услуги" ? "services" : item === "Процесс" ? "process" : item === "Отзывы" ? "testimonials" : item === "FAQ" ? "faq" : "contact"}`}
                    className="text-sm text-dark-100 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-dark-100 mb-4">
              Связаться
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://t.me/Grrrrrrmsssssss"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-dark-100 hover:text-brand-400 transition-colors duration-200"
              >
                <Send size={16} />
                Telegram
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 text-sm text-dark-100 hover:text-brand-400 transition-colors duration-200"
              >
                <Globe size={16} />
                Связаться через сайт
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-100">
            &copy; {new Date().getFullYear()} GrooMs AI. Все права защищены.
          </p>
          <p className="text-xs text-dark-100 flex items-center gap-1.5">
            Built with <Brain size={12} /> AI
          </p>
        </div>
      </div>
    </footer>
  );
}