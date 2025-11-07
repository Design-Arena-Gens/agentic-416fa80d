## Telegram echo bot on Vercel

This project hosts a minimal Telegram bot on Vercel using a Next.js App Router API route. The bot:

- Handles Telegram webhook updates at `/api/telegram/webhook`
- Replies to `/start` with a welcome message and setup reminders
- Echoes any other text back to the sender
- Silently acknowledges non-text updates so Telegram does not retry

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in the values:

```bash
cp .env.local.example .env.local
```

Required:

- `TELEGRAM_BOT_TOKEN` – token obtained from @BotFather

Optional:

- `TELEGRAM_WEBHOOK_SECRET` – secret token to validate incoming webhook requests
- `TELEGRAM_WEBHOOK_BASE_URL` – base URL used by the `/api/telegram/set-webhook` helper endpoint

## Local development

```bash
npm install
npm run dev
```

Expose your local server with a tunnelling tool (ngrok, Cloudflare Tunnel, etc.) and point the Telegram webhook at the public URL:

```bash
curl -X POST "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://<public-tunnel>/api/telegram/webhook","secret_token":"$TELEGRAM_WEBHOOK_SECRET"}'
```

## Webhook registration helper

Once deployed, you can ask the project to register the webhook for you:

```bash
curl -X POST https://<your-domain>/api/telegram/set-webhook \
  -H "Content-Type: application/json" \
  -d '{"baseUrl":"https://<your-domain>"}'
```

If `TELEGRAM_WEBHOOK_BASE_URL` is defined, the `baseUrl` field can be omitted.

## Deployment

The project is optimised for Vercel. Make sure to configure the required environment variables in the Vercel dashboard before deploying. After deployment, invoke `/api/telegram/set-webhook` (or call `setWebhook` manually via the Telegram HTTP API) so the bot starts receiving updates.
