declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    datafast?: (eventName: string, params?: Record<string, string | number | boolean>) => void;
    umami?: {
      track: (eventName: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

const PRODUCTION_HOSTS = new Set(['mercavejo.com.br', 'www.mercavejo.com.br']);

function canTrackUmami(): boolean {
  if (typeof window === 'undefined') return false;
  if (!PRODUCTION_HOSTS.has(window.location.hostname)) return false;

  const dnt =
    navigator.doNotTrack ||
    (window as unknown as { doNotTrack?: string }).doNotTrack;
  if (dnt === '1' || dnt === 'yes') return false;

  return true;
}

export type UmamiEvent = 'whatsapp_click' | 'form_submit_success';

export function trackUmamiEvent(
  eventName: UmamiEvent,
  data?: Record<string, string>
): void {
  if (!canTrackUmami()) return;

  try {
    window.umami?.track(eventName, data);
  } catch {
    // Ignore analytics errors when blocked
  }
}

export function trackFormSubmitSuccess(): void {
  trackUmamiEvent('form_submit_success');
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;

  try {
    window.gtag?.('event', eventName, params);
  } catch {
    // Ignore analytics errors when blocked
  }

  try {
    window.datafast?.(eventName, params);
  } catch {
    // Ignore analytics errors when blocked
  }
}

export function trackLeadIntent(source: string, detail?: string): void {
  trackEvent('generate_lead', {
    event_category: 'lead',
    lead_source: source,
    ...(detail ? { lead_detail: detail } : {}),
  });
}
