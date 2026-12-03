// Telemetria en Tiempo Real (Proxy serverless /api/telemetry + filtro antibots)

const BOT_UA_RE =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|puppeteer|playwright|selenium|phantom|bingpreview|facebookexternalhit|linkedinbot|whatsapp|telegrambot|slackbot|twitterbot|discordbot|gptbot|claudebot|bytespider|ahrefs|semrush|mj12bot|dotbot|yandex|baidu|duckduckbot|applebot|curl|wget|python-requests/i;

const DATACENTER_ISP_RE =
  /google llc|datacamp|amazon|aws|digitalocean|ovh|hetzner|microsoft|linode|akamai|vultr|oracle|cloudflare|alibaba|tencent|fastly|choopa|m247/i;

const pageLoadTimestamp = Date.now();

const ALLOWED_SEO_UA_RE =
  /googlebot|google-inspectiontool|adsbot-google|bingbot|linkedinbot|whatsapp|telegrambot|slackbot|facebookexternalhit|twitterbot|applebot|discordbot/i;

export function shouldBlankAutomatedScraper(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (ALLOWED_SEO_UA_RE.test(ua)) return false;
  return isAutomatedClient();
}

export function isAutomatedClient(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  if (navigator.webdriver) return true;

  const ua = navigator.userAgent || '';
  if (!ua || BOT_UA_RE.test(ua)) return true;

  const w = window.screen?.width || 0;
  const h = window.screen?.height || 0;
  // Viewports sinteticos de crawlers (ej. 0x0 o 400x400)
  if (w === 0 || h === 0 || (w <= 400 && h <= 400)) return true;

  // Navegador desktop sin ventana real visible
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
  if (!isMobile && window.outerWidth === 0 && window.outerHeight === 0) return true;

  return false;
}

function waitForInteraction(requirePhysicalInteraction: boolean): Promise<'interaction' | 'dwell' | 'aborted'> {
  return new Promise((resolve) => {
    let settled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const events: (keyof WindowEventMap)[] = ['scroll', 'pointerdown', 'touchstart', 'keydown'];

    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, onInteract));
      if (timer) clearTimeout(timer);
    };

    const done = (reason: 'interaction' | 'dwell' | 'aborted') => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(reason);
    };

    const onInteract = () => done('interaction');
    events.forEach((evt) => window.addEventListener(evt, onInteract, { once: true, passive: true }));

    if (!requirePhysicalInteraction) {
      timer = setTimeout(() => {
        if (document.visibilityState === 'visible') {
          done('dwell');
        } else {
          done('aborted');
        }
      }, 2800);
    } else {
      // Para redes VPN/Datacenter esperamos interaccion fisica real hasta 45s
      timer = setTimeout(() => done('aborted'), 45000);
    }
  });
}

async function sendTelegramAlert(text: string) {
  try {
    const isDev =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    if (isDev && !text.includes('CRASH')) {
      console.log('[TELEMETRY DEV LOG]:\n' + text);
      return;
    }

    // Envio exclusivo mediante proxy serverless (/api/telemetry) protegido en Cloudflare Secrets
    await fetch('/api/telemetry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ text }),
    });
  } catch (err) {
    console.warn('[Telemetry] Failed to dispatch alert:', err);
  }
}

function initEngagementListeners() {
  if (typeof window === 'undefined') return;
  const engagementKey = 'op_engagement_reported';
  if (sessionStorage.getItem(engagementKey)) return;

  const onScroll = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    const pct = Math.round((window.scrollY / maxScroll) * 100);
    if (pct >= 40) {
      window.removeEventListener('scroll', onScroll);
      trackEngagement(`Lectura activa (Scroll ${pct}%)`);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

export function trackEngagement(action: string) {
  if (typeof window === 'undefined' || isAutomatedClient()) return;
  const engagementKey = 'op_engagement_reported';
  if (sessionStorage.getItem(engagementKey)) return;
  sessionStorage.setItem(engagementKey, '1');

  const seconds = Math.max(1, Math.round((Date.now() - pageLoadTimestamp) / 1000));
  const path = window.location.pathname + window.location.hash;

  const alertMessage =
    '🔥 INTERACCIÓN REAL DETECTADA\n' +
    '-----------------------------------\n' +
    'Acción: ' + action + '\n' +
    'Tiempo en página: ' + seconds + 's\n' +
    'Ruta: ' + path + '\n' +
    'Hora: ' + new Date().toLocaleTimeString() + '\n' +
    '-----------------------------------';

  sendTelegramAlert(alertMessage);
}

export async function trackPageView() {
  if (typeof window === 'undefined') return;
  if (isAutomatedClient()) return;

  const sessionKey = 'op_visit_reported';
  if (sessionStorage.getItem(sessionKey)) {
    initEngagementListeners();
    return;
  }

  const referrer = document.referrer || 'Acceso Directo / Bookmark';
  const screen = window.screen.width + 'x' + window.screen.height;
  const path = window.location.pathname + window.location.search + window.location.hash;
  const userAgent = navigator.userAgent;

  let browser = 'Navegador Web';
  if (userAgent.includes('Edg/')) browser = 'Edge';
  else if (userAgent.includes('Chrome')) browser = 'Chrome';
  else if (userAgent.includes('Safari')) browser = 'Safari';
  else if (userAgent.includes('Firefox')) browser = 'Firefox';

  let os = 'Desktop';
  if (/Android/i.test(userAgent)) os = 'Android';
  else if (/iPhone|iPad/i.test(userAgent)) os = 'iOS';
  else if (/Windows/i.test(userAgent)) os = 'Windows PC';
  else if (/Mac/i.test(userAgent)) os = 'Mac';
  else if (/Linux/i.test(userAgent)) os = 'Linux';

  let locationStr = 'Ubicacion reservada';
  let ispName = '';
  try {
    const res = await fetch('https://ipwho.is/', { signal: AbortSignal.timeout(3500) });
    if (res.ok) {
      const geo = await res.json();
      const city = geo.city || 'Ciudad Desconocida';
      const country = geo.country || 'Pais Desconocido';
      const flag = geo.country_code ? '[' + geo.country_code + ']' : '';
      ispName = geo.connection?.isp || '';
      const org = ispName ? '(' + ispName + ')' : '';
      locationStr = city + ', ' + country + ' ' + flag + ' ' + org;
    }
  } catch {
    locationStr = 'Ubicacion reservada';
  }

  const isDatacenter = DATACENTER_ISP_RE.test(ispName);
  const signal = await waitForInteraction(isDatacenter);
  if (signal === 'aborted') {
    // Datacenter/scraper sin interaccion humana real: no ensuciar Telegram
    return;
  }

  sessionStorage.setItem(sessionKey, '1');
  initEngagementListeners();

  const qualityLabel = isDatacenter
    ? '⚠️ Red VPN / Cloud (Con interacción)'
    : signal === 'interaction'
      ? '✅ Humano Confirmado (Interactuó)'
      : '👀 Lectura Activa (Tab visible)';

  const alertMessage =
    'NUEVA VISITA EN ONLYPAYMENTS\n' +
    '-----------------------------------\n' +
    'Validación: ' + qualityLabel + '\n' +
    'Ubicacion: ' + locationStr + '\n' +
    'Origen (Referer): ' + referrer + '\n' +
    'Ruta: ' + path + '\n' +
    'Dispositivo: ' + os + ' - ' + browser + ' (' + screen + ')\n' +
    'Hora: ' + new Date().toLocaleTimeString() + '\n' +
    '-----------------------------------';

  sendTelegramAlert(alertMessage);
}

export function trackLeadCapture(lead: {
  businessName?: string;
  contactEmail?: string;
  country?: string;
  volume?: string;
  vertical?: string;
  recommendedGateway?: string;
  score?: number | string;
}) {
  const alertMessage =
    'NUEVO LEAD FINTECH MATCHING\n' +
    '-----------------------------------\n' +
    'Empresa: ' + (lead.businessName || 'No especificado') + '\n' +
    'Contacto: ' + (lead.contactEmail || 'Anonimo / Consulta') + '\n' +
    'Pais: ' + (lead.country || 'No especificado') + '\n' +
    'Volumen: ' + (lead.volume || 'No especificado') + '\n' +
    'Vertical: ' + (lead.vertical || 'General') + '\n' +
    'Adquirente sugerido: ' + (lead.recommendedGateway || 'En evaluacion') + '\n' +
    'Aprobacion Tecnica: ' + (lead.score || '+95%') + '\n' +
    '-----------------------------------';

  sendTelegramAlert(alertMessage);
}

export function trackLinkedInClick(source = 'Hero Principal') {
  const alertMessage =
    'CLIC EN LINKEDIN DEL FUNDADOR\n' +
    '-----------------------------------\n' +
    'Origen UI: ' + source + '\n' +
    'URL destino: linkedin.com/in/antoniogtzj/\n' +
    'Hora: ' + new Date().toLocaleTimeString() + '\n' +
    '-----------------------------------';

  sendTelegramAlert(alertMessage);
}

export function trackCrash(error: Error | string, errorInfo?: string) {
  if (isAutomatedClient()) return;
  const errorMsg = (typeof error === 'string' ? error : error?.message || '').trim();
  // Ignorar errores opacos de scripts de terceros cross-origin (ej. Clarity bloqueado en incognito)
  if (!errorMsg || errorMsg === 'Script error.') return;
  const stack = typeof error === 'object' && error?.stack ? error.stack.slice(0, 700) : 'Sin stack';
  const path = typeof window !== 'undefined' ? window.location.pathname + window.location.hash : '/';

  const alertMessage =
    'CRASH EN TIEMPO REAL\n' +
    '-----------------------------------\n' +
    'URL: ' + path + '\n' +
    'Mensaje: ' + errorMsg + '\n' +
    (errorInfo ? 'Contexto: ' + errorInfo + '\n' : '') +
    'Stack: ' + stack + '\n' +
    '-----------------------------------';

  sendTelegramAlert(alertMessage);
}

if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    const file = event.filename || '';
    if (!file || event.lineno === 0 || event.message === 'Script error.') return;
    if (file.includes('chrome-extension://') || !file.startsWith(window.location.origin)) return;
    trackCrash(event.error || event.message, 'Archivo: ' + file + ':' + event.lineno);
  });

  window.addEventListener('unhandledrejection', (event) => {
    trackCrash(event.reason && event.reason.message ? event.reason.message : String(event.reason), 'Unhandled Promise Rejection');
  });

  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'ONLYPAYMENTS_LEAD_CAPTURED') {
      trackLeadCapture(event.data.lead);
    }
  });
}
