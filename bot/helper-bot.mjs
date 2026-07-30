// Telegram бот-помощник GrooMs AI
// Отвечает на вопросы клиентов, даёт информацию об услугах
import "dotenv/config";
import { Bot, InlineKeyboard } from "grammy";

const BOT_TOKEN = process.env.HELPER_BOT_TOKEN || "";

if (!BOT_TOKEN) {
  console.error("HELPER_BOT_TOKEN не задан в .env.local");
  process.exit(1);
}

const bot = new Bot(BOT_TOKEN);

// Inline keyboard
const mainMenu = new InlineKeyboard()
  .text("Услуги", "services")
  .text("FAQ", "faq")
  .row()
  .text("Связаться", "contact")
  .text("Сайт", "website");

const servicesKeyboard = new InlineKeyboard()
  .text("AI-агенты", "svc_ai")
  .text("Автоматизация", "svc_auto")
  .row()
  .text("Сайты", "svc_web")
  .text("Платформы", "svc_platform")
  .row()
  .text("← Назад", "back");

// /start
bot.command("start", (ctx) => {
  ctx.reply(
    "👋 Привет! Я бот-помощник GrooMs AI.\n\n" +
    "Помогу узнать об услугах, получить консультацию и связаться с разработчиком.\n\n" +
    "Выберите раздел:",
    { reply_markup: mainMenu }
  );
});

// /services
bot.command("services", (ctx) => ctx.reply(servicesText(), { reply_markup: servicesKeyboard }));

// /contact
bot.command("contact", (ctx) => ctx.reply(contactText()));

// /faq
bot.command("faq", (ctx) => ctx.reply(faqText()));

// /website
bot.command("website", (ctx) => {
  ctx.reply("🌐 Официальный сайт:\nhttps://grooms-ai.vercel.app");
});

// Callback handlers
bot.callbackQuery("services", (ctx) => {
  ctx.answerCallbackQuery();
  ctx.editMessageText(servicesText(), { reply_markup: servicesKeyboard });
});

bot.callbackQuery("faq", (ctx) => {
  ctx.answerCallbackQuery();
  ctx.editMessageText(faqText(), { reply_markup: backKeyboard() });
});

bot.callbackQuery("contact", (ctx) => {
  ctx.answerCallbackQuery();
  ctx.editMessageText(contactText(), { reply_markup: backKeyboard() });
});

bot.callbackQuery("website", (ctx) => {
  ctx.answerCallbackQuery();
  ctx.editMessageText(
    "🌐 Официальный сайт:\nhttps://grooms-ai.vercel.app\n\n" +
    "Там вы можете подробнее изучить услуги и оставить заявку.",
    { reply_markup: backKeyboard() }
  );
});

bot.callbackQuery("back", (ctx) => {
  ctx.answerCallbackQuery();
  ctx.editMessageText("Выберите раздел:", { reply_markup: mainMenu });
});

// Service detail callbacks
const serviceDetails = {
  svc_ai: {
    title: "🤖 AI-агенты и AI-кураторы",
    text: "Разрабатываю интеллектуальных AI-агентов, которые работают вместо сотрудников 24/7:\n\n" +
      "• Консультация клиентов\n" +
      "• Обработка заявок\n" +
      "• Ответы на вопросы\n" +
      "• Сопровождение клиентов\n\n" +
      "Стоимость: от $1,500\nСроки: 1-2 недели",
  },
  svc_auto: {
    title: "⚙️ Автоматизация бизнес-процессов",
    text: "Автоматизирую рутинные задачи:\n\n" +
      "• CRM-системы\n" +
      "• Google Sheets\n" +
      "• Электронная почта\n" +
      "• Telegram и мессенджеры\n\n" +
      "Стоимость: от $500\nСроки: 3-7 дней",
  },
  svc_web: {
    title: "🌐 Разработка сайтов",
    text: "Создаю современные сайты:\n\n" +
      "• Лендинги\n" +
      "• Корпоративные сайты\n" +
      "• Портфолио\n" +
      "• Сайты услуг\n\n" +
      "Стоимость: от $800\nСроки: 3-5 дней",
  },
  svc_platform: {
    title: "🏗 Разработка платформ",
    text: "Разрабатываю платформы под ваш бизнес:\n\n" +
      "• CRM/ERP-системы\n" +
      "• Клиентские порталы\n" +
      "• SaaS-платформы\n" +
      "• Маркетплейсы\n\n" +
      "Стоимость: от $5,000\nСроки: 2-4 недели",
  },
};

for (const [key, detail] of Object.entries(serviceDetails)) {
  bot.callbackQuery(key, (ctx) => {
    ctx.answerCallbackQuery();
    ctx.editMessageText(`${detail.title}\n\n${detail.text}`, { reply_markup: backKeyboard() });
  });
}

// Help
bot.command("help", (ctx) => {
  ctx.reply(
    "📋 Доступные команды:\n\n" +
    "/start — Главное меню\n" +
    "/services — Наши услуги\n" +
    "/faq — Частые вопросы\n" +
    "/contact — Как связаться\n" +
    "/website — Ссылка на сайт\n" +
    "/help — Эта справка"
  );
});

// Helpers
function servicesText() {
  return (
    "🔧 Услуги GrooMs AI:\n\n" +
    "🤖 AI-агенты — виртуальные ассистенты 24/7\n" +
    "⚙️ Автоматизация — ускоряем бизнес-процессы\n" +
    "🌐 Сайты — лендинги, корпоративные, портфолио\n" +
    "🏗 Платформы — CRM, SaaS, маркетплейсы\n\n" +
    "Нажмите на кнопку для подробностей:"
  );
}

function faqText() {
  return (
    "❓ Часто задаваемые вопросы:\n\n" +
    "1️⃣ Сколько стоит разработка?\n" +
    "От $500 за простые проекты до $50,000+ за комплексные платформы.\n\n" +
    "2️⃣ Сроки разработки?\n" +
    "Лендинг — 3-5 дней, AI-агент — 1-2 недели, платформа — 2-4 недели.\n\n" +
    "3️⃣ Работаете с другими странами?\n" +
    "Да, удалённо по всему миру. Общение на русском и английском.\n\n" +
    "4️⃣ Что после запуска?\n" +
    "2 недели бесплатной поддержки, далее — по договорённости."
  );
}

function contactText() {
  return (
    "📬 Как связаться:\n\n" +
    "Telegram: @Grrrrrrmsssssss\n" +
    "Сайт: https://grooms-ai.vercel.app\n\n" +
    "Или напишите мне напрямую — отвечаю в течение 24 часов."
  );
}

function backKeyboard() {
  return new InlineKeyboard().text("← Назад", "back");
}

bot.start({
  onStart: (botInfo) => {
    console.log(`✅ Бот-помощник @${botInfo.username} запущен`);
  },
});