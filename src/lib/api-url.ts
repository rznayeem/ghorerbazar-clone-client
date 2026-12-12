const DEFAULT_BACKEND_URL = "http://localhost:4000";
const DEFAULT_SITE_URL = "https://adiswad.com";

function normalizeOrigin(raw: string): string {
  return raw.trim().replace(/\/+$/, "").replace(/\/api$/i, "");
}

/**
 * Backend origin used by Next.js Server Components, Server Actions & rewrites.
 * Prefers private `INTERNAL_API_URL` when deployed behind a VPC/internal network.
 */
export function getServerApiBaseUrl(): string {
  const raw =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_BACKEND_URL;
  return normalizeOrigin(raw);
}

/**
 * Backend origin used by browser-side interactive fetches (live search, cart upsell, admin ERP).
 */
export function getClientApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL || DEFAULT_BACKEND_URL;
  return normalizeOrigin(raw);
}

/**
 * Canonical public site URL for metadataBase, OpenGraph, sitemap & robots.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    DEFAULT_SITE_URL;
  return raw.trim().replace(/\/+$/, "");
}
