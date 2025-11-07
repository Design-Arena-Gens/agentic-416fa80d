import { NextRequest, NextResponse } from "next/server";

import { setTelegramWebhook } from "@/lib/telegram";

type RequestBody = {
  baseUrl?: string;
};

export async function POST(request: NextRequest) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!botToken) {
    return NextResponse.json(
      { ok: false, error: "Missing TELEGRAM_BOT_TOKEN" },
      { status: 500 },
    );
  }

  let payload: RequestBody = {};
  try {
    payload = (await request.json()) as RequestBody;
  } catch {
    // Ignore body parsing errors and treat as empty.
  }

  const configuredBase = process.env.TELEGRAM_WEBHOOK_BASE_URL;
  const baseUrl = payload.baseUrl ?? configuredBase;

  if (!baseUrl) {
    return NextResponse.json(
      { ok: false, error: "Provide baseUrl in JSON or set TELEGRAM_WEBHOOK_BASE_URL" },
      { status: 400 },
    );
  }

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const webhookUrl = `${normalizedBase}/api/telegram/webhook`;

  try {
    const response = await setTelegramWebhook(botToken, {
      url: webhookUrl,
      secretToken: secret,
    });
    return NextResponse.json({ ok: true, result: response });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 },
    );
  }
}
