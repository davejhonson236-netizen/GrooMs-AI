import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GrooMs AI | AI-решения для бизнеса",
  description:
    "Разрабатываю AI-агентов, автоматизирую процессы и создаю цифровые продукты, которые экономят время и увеличивают продажи.",
  keywords: [
    "AI",
    "искусственный интеллект",
    "автоматизация",
    "разработка сайтов",
    "AI-агенты",
    "Telegram бот",
    "SaaS",
  ],
  openGraph: {
    title: "GrooMs AI | AI-решения для бизнеса",
    description:
      "Разрабатываю AI-агентов, автоматизирую процессы и создаю цифровые продукты.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}