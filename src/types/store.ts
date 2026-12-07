export type PageSectionType =
  | "ANNOUNCEMENT_BAR"
  | "HERO"
  | "HERO_BANNER"
  | "TRUST_BAR"
  | "CATEGORIES"
  | "TOP_SELLING"
  | "BRANDS"
  | "PRODUCT_SLIDER"
  | "PRODUCT_GRID"
  | "MID_BANNER"
  | "IMAGE_GALLERY"
  | "PROMO_BANNER"
  | "SPLIT_STORY"
  | "MULTI_COLUMN"
  | "CUSTOM_COLUMNS"
  | "RICH_TEXT"
  | "FAQ_ACCORDION"
  | "VIDEO_SPOTLIGHT"
  | "COMBO_DEALS"
  | "JUST_FOR_YOU"
  | "TESTIMONIALS"
  | "CONTACT_CTA"
  | "NEWSLETTER_BANNER"
  | "SPACER_DIVIDER"
  | "FREEFORM_CANVAS"
  | "DESIGN_FRAME";

export type ColumnWidgetType =
  | "heading"
  | "text"
  | "image"
  | "button"
  | "product"
  | "icon_box"
  | "video"
  | "countdown"
  | "divider"
  | "html";

export interface ColumnWidgetItem {
  id: string;
  type: ColumnWidgetType;
  title?: string;
  content?: string;
  imageUrl?: string;
  href?: string;
  buttonVariant?: "primary" | "dark" | "outline";
  fullWidth?: boolean;
  productId?: number;
  icon?: string;
  countdownEndsAt?: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  bgColor?: string;
  align?: "left" | "center" | "right";
  height?: number;
  borderRadius?: number;
}

export interface PageColumnSlot {
  id: string;
  widthPct?: number;
  bgColor?: string;
  padding?: number;
  borderRadius?: number;
  borderColor?: string;
  verticalAlign?: "top" | "center" | "bottom";
  widgets: ColumnWidgetItem[];
}

export interface PageBlockCardItem {
  id?: string;
  title: string;
  subtitle?: string;
  authorRole?: string;
  rating?: number;
  icon?: string;
  imageUrl?: string;
  ctaText?: string;
  ctaHref?: string;
  badge?: string;
}

export interface HeroSlideConfig {
  id: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  ctaText?: string;
  desktopImage: string;
  mobileImage?: string;
  linkUrl?: string;
  overlayOpacity?: number;
  textColor?: string;
  textAlign?: "left" | "center" | "right";
}

export interface HomepageSectionConfig {
  id: string;
  type: PageSectionType;
  title: string;
  enabled: boolean;
  frameSlug?: string;
  subtitle?: string;
  htmlContent?: string;
  badgeText?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
  imagePosition?: "left" | "right";
  videoUrl?: string;
  bgColor?: string;
  bgGradient?: string;
  textColor?: string;
  accentColor?: string;
  bgImage?: string;
  overlayOpacity?: number;
  minHeight?: number;
  containerWidth?: "contained" | "full" | "narrow";
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  sectionKey?: string;
  categorySlug?: string;
  brandSlug?: string;
  flag?: string;
  productIds?: number[];
  categoryIds?: number[];
  brandIds?: number[];
  categoryShape?: "rounded" | "circle" | "pill" | "card";
  categoryLayout?: "carousel" | "grid";
  viewAllText?: string;
  viewAllHref?: string;
  cardButtonText?: string;
  limit?: number;
  countdownEndsAt?: string;
  fontFamily?: string;
  headingSize?: number;
  subtitleSize?: number;
  paddingY?: number;
  paddingTop?: number;
  paddingBottom?: number;
  marginTop?: number;
  marginBottom?: number;
  innerPadding?: number;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  anchorId?: string;
  customClass?: string;
  alignment?: "left" | "center" | "right";
  shadow?: "none" | "sm" | "md" | "lg";
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  hideOnDesktop?: boolean;
  items?: PageBlockCardItem[];
  heroLayout?: "split" | "full";
  heroHeight?: number;
  heroSlides?: HeroSlideConfig[];
  sideBanner?: {
    title: string;
    subtitle?: string;
    badgeText?: string;
    ctaText?: string;
    imageUrl: string;
    linkUrl?: string;
  };
  columnLayout?: "100" | "50-50" | "66-33" | "33-66" | "33-33-33" | "25-50-25" | "25-25-25-25";
  columnGap?: number;
  columnSlots?: PageColumnSlot[];
  freeformElements?: Record<string, unknown>[];
  canvasHeight?: number;
  mobileCanvasHeight?: number;
}

export interface CustomNavLinkItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  aboutText: string;
  address: string;
  hotline: string;
  whatsapp: string;
  email: string;
  copyright: string;
  logoUrl: string;
  faviconUrl: string;
  paymentBannerUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  youtubeUrl?: string;
  playStoreUrl: string;
  appStoreUrl: string;
  primaryColor: string;
  secondaryColor: string;
  canvasColor: string;
  titleColor: string;
  successColor: string;
  alertColor: string;
  warningColor: string;
  headerStyle?: string;
  cardStyle?: string;
  footerStyle?: string;
  stickyHeader?: boolean;
  topHeaderAnnouncement?: string;
  searchPlaceholder?: string;
  flashSaleText?: string;
  flashSaleHref?: string;
  customNavLinks?: CustomNavLinkItem[];
  addToCartText?: string;
  buyNowText?: string;
  footerCol1Title?: string;
  footerCol2Title?: string;
  footerCol3Title?: string;
  footerCol4Title?: string;
  homepageSections?: HomepageSectionConfig[];
  insideDhakaShipping: number;
  outsideDhakaShipping: number;
  freeDeliveryThreshold: number;
  promoAlertEnabled: boolean;
  promoAlertTitle: string;
  promoAlertText: string;
  sideCartAutoOpen: boolean;
  showFlashSaleBtn: boolean;
  showRecentPurchaseToast: boolean;
  ageVerificationEnabled: boolean;
  ageVerificationTitle?: string;
  ageVerificationText?: string;
  signupPopupEnabled: boolean;
  signupPopupTitle: string;
  signupPopupText: string;
  signupCouponCode: string;
  codEnabled: boolean;
  bkashEnabled: boolean;
  nagadEnabled: boolean;
  sslcommerzEnabled: boolean;
  sslcommerzStoreId?: string;
  sslcommerzSandbox?: boolean;
  bkashSandbox?: boolean;
  defaultCourier?: "STEADFAST" | "PATHAO" | "REDX" | "OWN_RIDER";
  steadfastEnabled?: boolean;
  pathaoEnabled?: boolean;
  redxEnabled?: boolean;
  gtmId: string;
  ga4Id: string;
  metaPixelId: string;
  capiEnabled?: boolean;
  capiEndpointUrl?: string;
  reveChatAccountId: string;
  reveChatEnabled?: boolean;
  googleOAuthClientId?: string;
  recaptchaSiteKey?: string;
  smsProvider?: "DEV" | "BULKSMSBD" | "SSLWIRELESS" | "GREENWEB";
  customCss: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  parentId?: number | null;
  image?: string | null;
  icon?: string | null;
  externalUrl?: string | null;
  isFeatured: boolean;
  showInNav: boolean;
  showInFooter: boolean;
  sortOrder: number;
  isActive: boolean;
  children?: Category[];
  parent?: { id: number; name: string; slug?: string } | null;
  _count?: { products: number; children?: number };
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logo?: string | null;
  description?: string | null;
  isFeatured: boolean;
  sortOrder: number;
  isActive: boolean;
  _count?: { products: number };
}

export interface ProductVariant {
  id: number;
  productId: number;
  colorId: number;
  colorName?: string | null;
  colorHex?: string | null;
  sizeId: number;
  sizeName?: string | null;
  price: number;
  regularPrice?: number | null;
  costPrice?: number | null;
  stock: number;
  sku?: string | null;
  barcode?: string | null;
  image?: string | null;
}

export interface ComboComponentRecord {
  id: number;
  comboProductId: number;
  componentProductId: number;
  quantity: number;
  componentProduct: {
    id: number;
    name: string;
    slug: string;
    price: number;
    thumbnail: string;
  };
}

export interface ProductReview {
  id: number;
  productId: number;
  authorName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
  product?: { name: string; slug: string };
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  sku?: string | null;
  barcode?: string | null;
  batchNo?: string | null;
  expiryDate?: string | null;
  reorderLevel?: number;
  categoryId: number;
  subcategoryId?: number | null;
  brandId?: number | null;
  category?: { id: number; name: string; slug: string };
  subcategory?: { id: number; name: string; slug: string } | null;
  brand?: { id: number; name: string; slug: string } | null;
  price: number;
  regularPrice?: number | null;
  costPrice?: number | null;
  stock: number;
  maxOrderQty: number;
  thumbnail: string;
  gallery?: string[];
  shortDesc?: string | null;
  description?: string | null;
  specs?: { label: string; value: string }[];
  videoUrl?: string | null;
  unitLabel?: string | null;
  homeSections?: string[];
  isTopSelling: boolean;
  isBestSelling: boolean;
  isNewArrival: boolean;
  isOffered: boolean;
  isOrganicCertified: boolean;
  isFlashSale: boolean;
  flashSaleEndsAt?: string | null;
  isPreOrder: boolean;
  preOrderExclusive: boolean;
  isRecommended: boolean;
  isCombo: boolean;
  isActive: boolean;
  sortOrder: number;
  variants?: ProductVariant[];
  comboComponents?: ComboComponentRecord[];
  reviews?: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  regularPrice?: number | null;
  quantity: number;
  maxOrderQty: number;
  variantKey: string;
  variantLabel?: string | null;
  preOrderExclusive?: boolean;
}

export interface Banner {
  id: number;
  slot: "HERO_MAIN" | "HERO_SIDE" | "MID_FULL";
  title: string;
  desktopImage: string;
  mobileImage?: string | null;
  linkUrl?: string | null;
  altText?: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface WebPopup {
  id: number;
  name: string;
  image: string;
  link?: string | null;
  popup_style?: number;
  popupStyle?: number;
  first_time_only?: boolean;
  firstTimeOnly?: boolean;
  session_time?: number;
  sessionTime?: number;
  isActive?: boolean;
}

export interface Testimonial {
  id: number;
  authorName: string;
  designation: string;
  quote: string;
  rating: number;
  avatar?: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface OrderItemRecord {
  id: number;
  productId?: number | null;
  variantKey: string;
  variantLabel?: string | null;
  productName: string;
  productImage?: string | null;
  unitPrice: number;
  unitCost?: number;
  regularPrice?: number | null;
  quantity: number;
  lineTotal: number;
}

export interface OrderRecord {
  id: number;
  orderNo: string;
  channel?: "WEB" | "POS" | "PHONE" | "CAMPAIGN";
  cashierName?: string | null;
  paidAmount?: number;
  changeAmount?: number;
  paymentSplit?: Record<string, number> | null;
  loyaltyPointsEarned?: number;
  loyaltyPointsRedeemed?: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string | null;
  shippingAddress: string;
  deliveryZone: string;
  shippingFee: number;
  subtotal: number;
  discountAmount: number;
  couponCode?: string | null;
  totalAmount: number;
  costTotal?: number;
  paymentMethod: "COD" | "BKASH" | "NAGAD" | "SSLCOMMERZ" | "CASH" | "CARD" | "MIXED";
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  paymentRef?: string | null;
  status: "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURNED";
  isPreOrder: boolean;
  notes?: string | null;
  adminNotes?: string | null;
  courierProvider?: string | null;
  courierConsignmentId?: string | null;
  courierTrackingCode?: string | null;
  courierStatus?: string | null;
  courierBookedAt?: string | null;
  courierCodFee?: number;
  fraudScore?: number;
  fraudRisk?: string;
  packedVerified?: boolean;
  packedAt?: string | null;
  packedBy?: string | null;
  trackingHistory: { status: string; note: string; timestamp: string }[];
  createdAt: string;
  items: OrderItemRecord[];
}

export interface UserProfile {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  role: "CUSTOMER" | "STAFF" | "ADMIN";
  staffTitle?: string | null;
  permissions?: string[];
  loyaltyPoints?: number;
  loyaltyTier?: string;
  address?: string | null;
  city?: string | null;
  avatar?: string | null;
}

export interface BootstrapData {
  settings: StoreSettings;
  navCategories: Category[];
  featuredCategories: Category[];
  footerCategories: Category[];
  brands: Brand[];
  banners: {
    heroMain: Banner[];
    heroSide: Banner[];
    midFull: Banner[];
  };
  popups: WebPopup[];
  cmsPages: { title: string; slug: string; groupName: string }[];
}
