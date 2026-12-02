interface Env {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const MAX_MESSAGE_LENGTH = 2000;

/**
 * Cloudflare Pages Function proxy for Telegram alerts.
 * Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Cloudflare Pages Environment Variables
 * to keep credentials completely off the client bundle.
 */
export async function onRequestPost(context: PagesContext): Promise<Response> {
  const botToken = context.env.TELEGRAM_BOT_TOKEN;
  const chatId = context.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return new Response(JSON.stringify({ ok: false, error: "Telemetry proxy not configured" }), {
      status: 501,
      headers: { "Content-Type": "application/json" },
    });
  }

  let payload: { text?: unknown };
  try {
    payload = (await context.request.json()) as { text?: unknown };
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const text = typeof payload.text === "string" ? payload.text.trim() : "";
  if (!text || text.length > MAX_MESSAGE_LENGTH) {
    return new Response(JSON.stringify({ ok: false, error: "Invalid message length" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const tgResp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!tgResp.ok) {
    return new Response(JSON.stringify({ ok: false, error: "Upstream Telegram error" }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
