import type { Business } from "../types/business";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function initAnalytics(): void {
  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID;

  if (!measurementId) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

export function trackBusinessClick(business: Business): void {
  if (!window.gtag) {
    return;
  }

  const params =
    business.type === "website"
      ? {
          business_id: business.id,
          business_name: business.name,
          link_type: business.type,
          link_url: business.link,
        }
      : {
          business_id: business.id,
          business_name: business.name,
          link_type: business.type,
          phone: business.phone,
        };

  window.gtag("event", "business_click", params);
}
