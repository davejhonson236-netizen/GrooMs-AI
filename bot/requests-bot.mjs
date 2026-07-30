// Telegram бот для приёма заявок с сайта
// Заявки приходят через API route → Telegram Bot API
// Этот скрипт — опциональный polling-бот для ручной проверки
import "dotenv/config";
import { Bot } from "grammy";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";

if (!BOT_TOKEN) {
  console.error("TELEGRAM_BOT_TOKEN не задан в .env.local");
  process.exit(1);
}

const bot = new Bot(BOT_TOKEN);

bot.command("start", (ctx) => {
  ctx.reply(
    "📩 Бот заявок GrooMs AI\n\n" +
    "Этот бот получает заявки с сайта grooms-ai.vercel.app.\n" +
    "Заявки автоматически пересылаются вам при заполнении формы."
  );
});

bot.command("status", (ctx) => {
  ctx.reply("✅ Бот заявок работает. Заявки поступают в этот чат.");
});

bot.start({
  onStart: (botInfo) => {
    console.log(`✅ Бот заявок @${botInfo.username} запущен`);
  },
});