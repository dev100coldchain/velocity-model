/** GA4 via gtag.js — uses `VITE_GA_MEASUREMENT_ID` from `src/config/appsScriptUrl.ts`. */

import { VITE_GA_MEASUREMENT_ID } from "./config/appsScriptUrl";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function initGoogleAnalytics(): void {
  const id = VITE_GA_MEASUREMENT_ID.trim();
  if (!id || typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", id);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Optional: custom events (e.g. form submit). */
export function trackGaEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params ?? {});
}
