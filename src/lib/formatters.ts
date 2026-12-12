/**
 * DRY formatting and URL helpers shared across storefront & admin modules.
 */

export function formatTaka(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `৳${Math.round(safe).toLocaleString("en-US")}`;
}

export function formatDate(input: string | Date, locale = "en-BD"): string {
  const d = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function calculateSavings(price: number, regularPrice?: number | null): number {
  if (!regularPrice || regularPrice <= price) return 0;
  return Math.round(regularPrice - price);
}

export function calculateDiscountPercent(price: number, regularPrice?: number | null): number {
  if (!regularPrice || regularPrice <= price || regularPrice <= 0) return 0;
  return Math.round(((regularPrice - price) / regularPrice) * 100);
}

export function slugToTitle(slug: string): string {
  return decodeURIComponent(slug || "")
    .replace(/-\d+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

export function toEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  if (url.startsWith("https://")) return url;
  return null;
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const clean = (phone || "").replace(/\D/g, "");
  if (!message) return `https://wa.me/${clean}`;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
