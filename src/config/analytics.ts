/**
 * Google Analytics configuration — change values here or via VITE_GA4_MEASUREMENT_ID.
 *
 * To view per-card clicks in GA4, register these as custom dimensions:
 * - business_id
 * - business_name
 * - link_type
 */
export const GA4_MEASUREMENT_ID =
  import.meta.env.VITE_GA4_MEASUREMENT_ID ?? "G-EJMHXW5GR3";

export const ANALYTICS_EVENTS = {
  BUSINESS_CLICK: "business_click",
} as const;

export const ANALYTICS_PARAMS = {
  BUSINESS_ID: "business_id",
  BUSINESS_NAME: "business_name",
  LINK_TYPE: "link_type",
  LINK_URL: "link_url",
  PHONE: "phone",
} as const;
