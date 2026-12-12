import { getClientApiBaseUrl } from "@/lib/api-url";
import { inferTagsFromApiPath } from "@/lib/cache-tags";
import { formatTaka } from "@/lib/formatters";
import { revalidateByApiPathAction } from "@/actions/revalidateActions";

export { formatTaka };

export const API_BASE = getClientApiBaseUrl();

export function resolveImageUrl(url?: string | null): string {
  if (!url) return "/media/products/vkVdH1767248022.jpg";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
  return url;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("adiswad_auth_token") || localStorage.getItem("gb_auth_token");
}

const MUTATION_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null; skipRevalidate?: boolean } = {}
): Promise<T> {
  const { token, headers, skipRevalidate, ...rest } = options;
  const authToken = token !== undefined ? token : getStoredToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    credentials: "include",
    headers: {
      ...(rest.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...(headers || {}),
    },
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }

  // Automatically expire Next.js 16 storefront cache tags after admin/catalog/review mutations
  const method = (rest.method || "GET").toUpperCase();
  if (!skipRevalidate && typeof window !== "undefined" && MUTATION_METHODS.has(method)) {
    const tags = inferTagsFromApiPath(path);
    if (tags.length > 0) {
      void revalidateByApiPathAction(path, tags).catch(() => {});
    }
  }

  return data as T;
}

export async function uploadAdminImage(file: File, folder = "products"): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  const res = await apiRequest<{ success: boolean; url: string }>("/api/upload", {
    method: "POST",
    body: fd,
    skipRevalidate: true,
  });
  return res.url;
}
