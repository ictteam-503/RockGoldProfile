/**
 * Public site URL. Set NEXT_PUBLIC_SITE_URL (e.g. https://rockgoldtrading.com)
 * once the production domain is confirmed — canonical URLs are only emitted
 * when it is set. Falls back to Vercel's production URL, then localhost.
 */
export const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const siteUrl =
  configuredSiteUrl ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
