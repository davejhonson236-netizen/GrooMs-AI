import { NextRequest, NextResponse } from "next/server";
import { sendTelegramMessage } from "@/lib/telegram";

interface ContactFormData {
  name: string;
  messenger: string;
  projectType: string;
  budget: string;
  message: string;
}

const BUDGET_LABELS: Record<string, string> = {
  "under-1000": "До $1,000",
  "1000-5000": "$1,000 — $5,000",
  "5000-15000": "$5,000 — $15,000",
  "15000-50000": "$15,000 — $50,000",
  "50000-plus": "$50,000+",
  unspecified: "Пока не определился",
  custom: "Свой бюджет",
};

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    const { name, messenger, projectType, budget, message } = body;

    if (!name || !message) {
      return NextResponse.json(
        { error: "Имя и сообщение обязательны" },
        { status: 400 }
      );
    }

    const budgetLabel = BUDGET_LABELS[budget] || budget;

    const tgMessage = `
<b>📩 Новая заявка с сайта GrooMs AI</b>

<b>👤 Имя:</b> ${name}
<b>💬 Мессенджер:</b> ${messenger || "Не указан"}
<b>📋 Тип проекта:</b> ${projectType || "Не указан"}
<b>💰 Бюджет:</b> ${budgetLabel || "Не указан"}

<b>📝 Сообщение:</b>
${message}
    `.trim();

    await sendTelegramMessage(tgMessage);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}