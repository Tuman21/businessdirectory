import {
  ANALYTICS_EVENTS,
  ANALYTICS_PARAMS,
  GA4_MEASUREMENT_ID,
} from "../config/analytics";
import type { Business } from "../types/business";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let initialized = false;

export function initAnalytics(): void {
  if (initialized || !GA4_MEASUREMENT_ID || typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA4_MEASUREMENT_ID, {
    send_page_view: true,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  initialized = true;
}

export function trackBusinessClick(business: Business): void {
  if (!window.gtag) {
    return;
  }

  const baseParams = {
    [ANALYTICS_PARAMS.BUSINESS_ID]: business.id,
    [ANALYTICS_PARAMS.BUSINESS_NAME]: business.name,
    [ANALYTICS_PARAMS.LINK_TYPE]: business.type,
  };

  const params =
    business.type === "website"
      ? { ...baseParams, [ANALYTICS_PARAMS.LINK_URL]: business.link }
      : { ...baseParams, [ANALYTICS_PARAMS.PHONE]: business.phone };

  window.gtag("event", ANALYTICS_EVENTS.BUSINESS_CLICK, params);
}
