interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

// Bots legitimos de buscadores y previsualizacion de enlaces (SEO + WhatsApp/LinkedIn)
const ALLOWED_BOTS_RE =
  /googlebot|google-inspectiontool|adsbot-google|bingbot|linkedinbot|whatsapp|telegrambot|slackbot|facebookexternalhit|twitterbot|applebot|discordbot/i;

// Scrapers agresivos, crawlers de IA y herramientas de automatizacion/CLI
const BLOCKED_BOTS_RE =
  /headlesschrome|puppeteer|playwright|selenium|phantomjs|bytespider|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|gptbot|oai-searchbot|claudebot|anthropic-ai|ccbot|amazonbot|scrapy|curl\/|wget\/|python-requests|python-urllib|go-http-client|node-fetch|undici|axios\//i;

/**
 * Cloudflare Pages edge middleware: returns an empty 403 response to known
 * scrapers and headless automation while allowing humans, Google, LinkedIn, and WhatsApp.
 */
export async function onRequest(context: MiddlewareContext): Promise<Response> {
  const ua = (context.request.headers.get("user-agent") || "").trim();

  if (!ua || (BLOCKED_BOTS_RE.test(ua) && !ALLOWED_BOTS_RE.test(ua))) {
    return new Response("", {
      status: 403,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  return context.next();
}
