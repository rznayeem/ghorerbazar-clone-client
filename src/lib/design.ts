export type DesignElementType = "text" | "rect" | "ellipse" | "image" | "button" | "line" | "product" | "badge";

export interface DesignBox {
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
}

export interface MobileOverride extends Partial<DesignBox> {
  hidden?: boolean;
  fontSize?: number;
}

export interface DesignElement {
  id: string;
  type: DesignElementType;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation?: number;
  opacity?: number;
  visible?: boolean;
  locked?: boolean;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  radius?: number;
  shadow?: "none" | "sm" | "md" | "lg";
  // Typography (text / button / badge)
  text?: string;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
  color?: string;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  letterSpacing?: number;
  italic?: boolean;
  uppercase?: boolean;
  // Media / links / data binding
  src?: string;
  fit?: "cover" | "contain";
  href?: string;
  productId?: number;
  mobile?: MobileOverride;
}

export interface DesignFrame {
  id: number;
  name: string;
  slug: string;
  width: number;
  height: number;
  mobileHeight: number;
  background: string;
  bgImage?: string | null;
  elements: DesignElement[];
  isPublished: boolean;
  updatedBy?: string | null;
  updatedAt?: string;
}

export interface DesignProduct {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice?: number | null;
  thumbnail: string;
  stock?: number;
}

export type DesignMode = "desktop" | "mobile";

export const MOBILE_WIDTH = 390;

export const FONT_STACKS: { label: string; value: string }[] = [
  { label: "Inter / System", value: "Inter, ui-sans-serif, system-ui, sans-serif" },
  { label: "Hind Siliguri (Bangla)", value: "'Hind Siliguri', 'Noto Sans Bengali', ui-sans-serif, sans-serif" },
  { label: "Poppins", value: "Poppins, ui-sans-serif, system-ui, sans-serif" },
  { label: "Serif Editorial", value: "Georgia, 'Times New Roman', serif" },
  { label: "Monospace", value: "ui-monospace, SFMono-Regular, Menlo, monospace" },
];

export function frameSize(frame: Pick<DesignFrame, "width" | "height" | "mobileHeight">, mode: DesignMode) {
  return mode === "mobile" ? { w: MOBILE_WIDTH, h: frame.mobileHeight } : { w: frame.width, h: frame.height };
}

export function hasMobileLayout(frame: DesignFrame): boolean {
  return frame.elements.some((e) => e.mobile && typeof e.mobile.x === "number");
}

/** Resolves the box of an element for the given breakpoint (mobile auto-scales unless overridden). */
export function resolveBox(el: DesignElement, frame: Pick<DesignFrame, "width">, mode: DesignMode): DesignBox {
  if (mode === "desktop") return { x: el.x, y: el.y, w: el.w, h: el.h, rotation: el.rotation || 0 };
  const s = MOBILE_WIDTH / frame.width;
  const m = el.mobile || {};
  return {
    x: m.x ?? el.x * s,
    y: m.y ?? el.y * s,
    w: m.w ?? el.w * s,
    h: m.h ?? el.h * s,
    rotation: m.rotation ?? (el.rotation || 0),
  };
}

export function resolveFontSize(el: DesignElement, frame: Pick<DesignFrame, "width">, mode: DesignMode): number {
  const base = el.fontSize || 16;
  if (mode === "desktop") return base;
  return el.mobile?.fontSize ?? base * (MOBILE_WIDTH / frame.width);
}

export function isHiddenIn(el: DesignElement, mode: DesignMode): boolean {
  if (el.visible === false) return true;
  return mode === "mobile" && Boolean(el.mobile?.hidden);
}

export function newElementId(): string {
  return `el_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export const SHADOWS: Record<NonNullable<DesignElement["shadow"]>, string> = {
  none: "none",
  sm: "0 1px 3px rgba(0,0,0,0.12)",
  md: "0 6px 18px rgba(0,0,0,0.14)",
  lg: "0 18px 45px rgba(0,0,0,0.22)",
};

/** Default properties for each element type when drawn with a tool. */
export function defaultElement(type: DesignElementType, box: { x: number; y: number; w: number; h: number }): DesignElement {
  const base: DesignElement = {
    id: newElementId(),
    type,
    name: type.charAt(0).toUpperCase() + type.slice(1),
    ...box,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    radius: 0,
    strokeWidth: 0,
    stroke: "#041f1e",
    shadow: "none",
  };
  switch (type) {
    case "text":
      return { ...base, name: "Text", text: "Type something", fontSize: 28, fontWeight: 700, color: "#222831", align: "left", lineHeight: 1.2, fill: "transparent", fontFamily: FONT_STACKS[0].value };
    case "button":
      return { ...base, name: "Button", text: "Shop now →", fontSize: 16, fontWeight: 800, color: "#ffffff", align: "center", fill: "#f48721", radius: 10, href: "/shop", fontFamily: FONT_STACKS[0].value };
    case "badge":
      return { ...base, name: "Badge", text: "NEW", fontSize: 12, fontWeight: 800, color: "#ffffff", align: "center", fill: "#041f1e", radius: 999, uppercase: true, letterSpacing: 0.06, fontFamily: FONT_STACKS[0].value };
    case "ellipse":
      return { ...base, name: "Ellipse", fill: "#fde3cc" };
    case "line":
      return { ...base, name: "Line", fill: "#041f1e", h: Math.max(2, Math.min(box.h, 4)) };
    case "image":
      return { ...base, name: "Image", src: "/media/banners/IVSLi1794206372-500x410.jpg", fit: "cover", fill: "#f3f4f6", radius: 12 };
    case "product":
      return { ...base, name: "Product card", fill: "#ffffff", radius: 16, shadow: "md", productId: undefined };
    default:
      return { ...base, name: "Rectangle", fill: "#f48721", radius: 8 };
  }
}
