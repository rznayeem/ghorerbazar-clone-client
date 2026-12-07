import { apiRequest } from "./api";

export interface EcommerceTrackPayload {
  event: "view_item" | "add_to_cart" | "remove_from_cart" | "view_cart" | "begin_checkout" | "purchase";
  currency?: string;
  value?: number;
  transaction_id?: string;
  coupon?: string;
  shipping?: number;
  discount?: number;
  items?: {
    item_id: string | number;
    item_name: string;
    price: number;
    quantity: number;
    item_category?: string;
  }[];
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    TrackingManager?: {
      processTracking: (data: EcommerceTrackPayload & { event_id?: string }) => void;
    };
  }
}

const FB_STANDARD_MAP: Record<string, string> = {
  view_item: "ViewContent",
  add_to_cart: "AddToCart",
  begin_checkout: "InitiateCheckout",
  purchase: "Purchase",
};

const FB_CUSTOM_MAP: Record<string, string> = {
  remove_from_cart: "RemoveFromCart",
  view_cart: "ViewCart",
};

function generateEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `ev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// Mirrors GhorerBazar's observed window.TrackingManager (GA4 dataLayer + Meta Pixel fbq + Server-Side CAPI deduplication)
export function trackEcommerceEvent(payload: EcommerceTrackPayload, capiEnabled = true): string {
  const eventId = generateEventId();
  if (typeof window === "undefined") return eventId;

  const currency = payload.currency || "BDT";
  const value = Math.round(payload.value || 0);

  // 1. GA4 / GTM dataLayer push
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: payload.event,
      event_id: eventId,
      ecommerce: {
        currency,
        value,
        ...(payload.transaction_id ? { transaction_id: payload.transaction_id } : {}),
        ...(payload.coupon ? { coupon: payload.coupon } : {}),
        ...(payload.shipping !== undefined ? { shipping: payload.shipping } : {}),
        ...(payload.discount !== undefined ? { discount: payload.discount } : {}),
        items: payload.items || [],
      },
    });
  } catch {
    // non-fatal
  }

  // 2. Meta Pixel fbq with eventID deduplication
  try {
    if (typeof window.fbq === "function") {
      const fbData = {
        currency,
        value,
        content_type: "product",
        content_ids: (payload.items || []).map((i) => String(i.item_id)),
        num_items: (payload.items || []).reduce((s, i) => s + (i.quantity || 1), 0),
      };
      if (FB_STANDARD_MAP[payload.event]) {
        window.fbq("track", FB_STANDARD_MAP[payload.event], fbData, { eventID: eventId });
      } else {
        window.fbq("trackCustom", FB_CUSTOM_MAP[payload.event] || payload.event, fbData, { eventID: eventId });
      }
    }
  } catch {
    // non-fatal
  }

  // 3. Server-Side CAPI Relay (POST /api/track/capi)
  if (capiEnabled) {
    apiRequest("/api/track/capi", {
      method: "POST",
      body: JSON.stringify({
        event: FB_STANDARD_MAP[payload.event] || payload.event,
        event_id: eventId,
        currency,
        value,
        items: payload.items || [],
        page_url: window.location.href,
      }),
    }).catch(() => {});
  }

  return eventId;
}

export function attachGlobalTrackingManager(capiEnabled = true) {
  if (typeof window === "undefined") return;
  window.TrackingManager = {
    processTracking: (data) => trackEcommerceEvent(data, capiEnabled),
  };
}
