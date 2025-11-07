import { NextRequest, NextResponse } from "next/server";

import { sendTelegramMessage } from "@/lib/telegram";

type TelegramUpdate = {
  message?: {
    message_id: number;
    text?: string;
    chat: {
      id: number;
      type: string;
    };
    from?: {
      first_name?: string;
      username?: string;
    };
  };
};

const START_REPLY =
  [
    "👋 Hi! I'm your Vercel-hosted Telegram bot.",
    "Send any message and I'll echo it back.",
    "",
    "Configure me by setting the webhook to:",
    "https://agentic-416fa80d.vercel.app/api/telegram/webhook",
  ].join("\n");

export async function POST(request: NextRequest) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  if (!botToken) {
    return NextResponse.json(
      { ok: false, error: "Missing TELEGRAM_BOT_TOKEN" },
      { status: 500 },
    );
  }

  const requiredSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const providedSecret = request.headers.get("x-telegram-bot-api-secret-token");
  if (requiredSecret && providedSecret !== requiredSecret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let update: TelegramUpdate;
  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  const message = update.message;
  if (!message?.chat?.id) {
    return NextResponse.json({ ok: true });
  }

  const chatId = message.chat.id;
  const text = (message.text ?? "").trim();

  let reply: string | null = null;

  if (text.startsWith("/start")) {
    const name =
      message.from?.first_name ??
      message.from?.username ??
      "there";
    reply = `Hi ${name}!\n\n${START_REPLY}`;
  } else if (text.length > 0) {
    reply = `You said: ${text}`;
  }

  if (reply) {
    try {
      await sendTelegramMessage(botToken, {
        chat_id: chatId,
        text: reply,
      });
    } catch (error) {
      console.error("Failed to send Telegram message", error);
      return NextResponse.json(
        { ok: false, error: "Failed to send reply" },
        { status: 500 },
      );
    }
  }

  return NextResponse.json({ ok: true });
}
