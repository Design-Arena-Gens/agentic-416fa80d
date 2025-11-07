export default function Home() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-20">
        <header className="flex flex-col gap-3">
          <span className="text-sm uppercase tracking-[0.25em] text-slate-400">
            Telegram Bot
          </span>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Deployable echo bot with webhook registration
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            This project exposes a Telegram webhook endpoint hosted on Vercel.
            It responds to <code className="rounded bg-slate-800 px-2 py-1 text-sm">/start</code>{" "}
            with setup instructions and echoes any other text message.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-900/60">
            <h2 className="text-xl font-medium">Environment</h2>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-300">
              <li>
                Add your bot token as <code className="rounded bg-slate-800 px-2 py-1 text-sm">TELEGRAM_BOT_TOKEN</code>{" "}
                in the environment.
              </li>
              <li>
                Optionally set <code className="rounded bg-slate-800 px-2 py-1 text-sm">TELEGRAM_WEBHOOK_SECRET</code>{" "}
                to enable secret token validation.
              </li>
              <li>
                To simplify webhook registration, configure{" "}
                <code className="rounded bg-slate-800 px-2 py-1 text-sm">TELEGRAM_WEBHOOK_BASE_URL</code>{" "}
                (e.g. <code className="rounded bg-slate-800 px-2 py-1 text-sm">https://agentic-416fa80d.vercel.app</code>).
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-900/60">
            <h2 className="text-xl font-medium">Webhook endpoint</h2>
            <p className="mt-4 text-base text-slate-300">
              Point Telegram&apos;s webhook to:
            </p>
            <code className="mt-2 block rounded-xl bg-slate-900 px-4 py-3 text-sm text-slate-100">
              https://agentic-416fa80d.vercel.app/api/telegram/webhook
            </code>
            <p className="mt-4 text-base text-slate-300">
              Every update is processed server-side without cold-start state.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-900/60">
          <h2 className="text-xl font-medium">Register the webhook</h2>
          <ol className="mt-4 space-y-4 text-base leading-relaxed text-slate-300">
            <li>
              Ensure the environment variables are set in Vercel.
            </li>
            <li>
              Send a POST request to{" "}
              <code className="rounded bg-slate-800 px-2 py-1 text-sm">
                /api/telegram/set-webhook
              </code>{" "}
              with optional JSON <code className="rounded bg-slate-800 px-2 py-1 text-sm">{"{ \"baseUrl\": \"https://your-domain\" }"}</code>.
            </li>
            <li>
              Alternatively, use the Telegram HTTP API directly:
              <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-6 text-slate-100">
                {`curl -X POST "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://agentic-416fa80d.vercel.app/api/telegram/webhook","secret_token":"$TELEGRAM_WEBHOOK_SECRET"}'`}
              </pre>
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-900/60">
          <h2 className="text-xl font-medium">Bot behaviour</h2>
          <ul className="mt-4 space-y-3 text-base text-slate-300">
            <li>
              <span className="font-semibold text-slate-100">/start</span> responds with a welcome message and setup reminder.
            </li>
            <li>
              Any other text is echoed back with the prefix{" "}
              <span className="font-semibold text-slate-100">You said:</span>.
            </li>
            <li>
              Non-text updates are acknowledged silently so Telegram knows they were received.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
