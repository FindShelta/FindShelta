type MetaPixelFunction = ((...args: unknown[]) => void) & { queue?: unknown[][]; loaded?: boolean; version?: string };

declare global {
  interface Window {
    fbq?: MetaPixelFunction;
    _fbq?: MetaPixelFunction;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export const initializeMetaPixel = () => {
  const pixelId = ((import.meta.env.VITE_META_PIXEL_ID as string | undefined) || '1700173985083744').trim();
  if (!pixelId || window.fbq) return;

  const fbq = ((...args: unknown[]) => {
    fbq.queue = fbq.queue || [];
    fbq.queue.push(args);
  }) as MetaPixelFunction;
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  fbq('init', pixelId);
};

export const trackMetaPageView = () => window.fbq?.('track', 'PageView');
