module.exports=[(()=>{"use strict";return["[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$8_$40$types$2b$react$40$1_0c40f7f7479503dfe9ca3287703d550b$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/sonner@2.0.8_@types+react@1_0c40f7f7479503dfe9ca3287703d550b/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/brand.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$fallback$2d$storefront$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/fallback-storefront.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/tracking.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function StoreProvider({ children, initialBootstrap = null }) {
    const [bootstrap, setBootstrap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>initialBootstrap ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeBootstrapBrandData"])(initialBootstrap) : null);
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [cartBounce, setCartBounce] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cartOpen, setCartOpenState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileSearchOpen, setMobileSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [payNowOrderNo, setPayNowOrderNo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [wishlistIds, setWishlistIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [hydrated, setHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Sync SSR-refreshed bootstrap when Next.js router refreshes after cache invalidation
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (initialBootstrap) {
            setBootstrap((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeBootstrapBrandData"])(initialBootstrap));
        }
    }, [
        initialBootstrap
    ]);
    const settings = bootstrap?.settings ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$fallback$2d$storefront$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FALLBACK_SETTINGS"];
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((message, type = "success")=>{
        switch(type){
            case "error":
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$8_$40$types$2b$react$40$1_0c40f7f7479503dfe9ca3287703d550b$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error(message);
                break;
            case "warning":
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$8_$40$types$2b$react$40$1_0c40f7f7479503dfe9ca3287703d550b$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].warning(message);
                break;
            case "info":
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$8_$40$types$2b$react$40$1_0c40f7f7479503dfe9ca3287703d550b$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info(message);
                break;
            default:
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$8_$40$types$2b$react$40$1_0c40f7f7479503dfe9ca3287703d550b$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success(message);
        }
    }, []);
    const refreshBootstrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/storefront/bootstrap");
            setBootstrap((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeBootstrapBrandData"])(data));
        } catch  {
        // keep SSR/fallback theme if offline
        }
    }, []);
    // Apply dynamic CSS custom properties & attach window.TrackingManager
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const root = document.documentElement;
        root.style.setProperty("--primary-color", settings.primaryColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.primary);
        root.style.setProperty("--secondary-color", settings.secondaryColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.secondary);
        root.style.setProperty("--canvas-color", settings.canvasColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.canvas);
        root.style.setProperty("--title-color", settings.titleColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.title);
        root.style.setProperty("--success-color", settings.successColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.success);
        root.style.setProperty("--alert-color", settings.alertColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.alert);
        root.style.setProperty("--warning-color", settings.warningColor || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.warning);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["attachGlobalTrackingManager"])(settings.capiEnabled !== false);
        let styleEl = document.getElementById("adiswad-custom-css");
        if (settings.customCss?.trim()) {
            if (!styleEl) {
                styleEl = document.createElement("style");
                styleEl.id = "adiswad-custom-css";
                document.head.appendChild(styleEl);
            }
            styleEl.textContent = settings.customCss;
        } else if (styleEl) {
            styleEl.textContent = "";
        }
    }, [
        settings
    ]);
    // Dynamically mount REVE Chat widget if explicitly enabled in Admin Settings
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!settings.reveChatEnabled || !settings.reveChatAccountId) return;
        if (document.getElementById("adiswad-revechat-script")) return;
        const w = window;
        w.__revechat_account = settings.reveChatAccountId;
        w.__revechat_version = 2;
        const rc = document.createElement("script");
        rc.id = "adiswad-revechat-script";
        rc.type = "text/javascript";
        rc.async = true;
        rc.src = `https://static.revechat.com/widget/scripts/new-livechat.js?${Date.now()}`;
        document.head.appendChild(rc);
    }, [
        settings.reveChatEnabled,
        settings.reveChatAccountId
    ]);
    // Hydrate browser-only cart, wishlist & auth session (no redundant bootstrap fetch when SSR provided it!)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const savedCart = localStorage.getItem("adiswad_cart_v1");
            if (savedCart) setCart(JSON.parse(savedCart));
            const savedWish = localStorage.getItem("adiswad_wishlist_local");
            if (savedWish) setWishlistIds(JSON.parse(savedWish));
            const savedToken = localStorage.getItem("adiswad_auth_token");
            const savedUser = localStorage.getItem("adiswad_auth_user");
            if (savedToken && savedUser) {
                setToken(savedToken);
                setUser(JSON.parse(savedUser));
            }
        } catch  {
        // ignore malformed storage
        }
        setHydrated(true);
        if (!initialBootstrap) {
            void refreshBootstrap();
        }
    }, [
        initialBootstrap,
        refreshBootstrap
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        try {
            localStorage.setItem("adiswad_cart_v1", JSON.stringify(cart));
        } catch  {
        // ignore storage quota errors
        }
    }, [
        cart,
        hydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!token) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/auth/me", {
            token
        }).then((res)=>{
            setUser(res.user);
            localStorage.setItem("adiswad_auth_user", JSON.stringify(res.user));
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/wishlist", {
                token
            });
        }).then((w)=>{
            if (w?.items) setWishlistIds(w.items.map((p)=>p.id));
        }).catch(()=>{});
    }, [
        token
    ]);
    const setCartOpen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((open)=>{
        setCartOpenState(open);
        if (open && cart.length > 0) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackEcommerceEvent"])({
                event: "view_cart",
                value: cart.reduce((s, i)=>s + i.price * i.quantity, 0),
                items: cart.map((i)=>({
                        item_id: i.productId,
                        item_name: i.name,
                        price: i.price,
                        quantity: i.quantity
                    }))
            }, settings.capiEnabled !== false);
        }
    }, [
        cart,
        settings.capiEnabled
    ]);
    const triggerBounce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setCartBounce(true);
        setTimeout(()=>setCartBounce(false), 500);
    }, []);
    const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((product, qty = 1, variantKey = "0-0", variantLabel = null)=>{
        if (product.stock <= 0) {
            showToast("This product is currently out of stock.", "error");
            return false;
        }
        const key = `${product.id}-${variantKey}`;
        let allowed = true;
        setCart((prev)=>{
            const hasExclusive = prev.some((i)=>i.preOrderExclusive);
            const hasNormal = prev.some((i)=>!i.preOrderExclusive);
            if (product.preOrderExclusive && hasNormal || !product.preOrderExclusive && hasExclusive) {
                showToast("Pre-order exclusive items must be ordered separately.", "warning");
                allowed = false;
                return prev;
            }
            const existing = prev.find((i)=>i.key === key);
            const maxQty = Math.min(product.maxOrderQty || 20, product.stock);
            if (existing) {
                if (existing.quantity + qty > maxQty) {
                    showToast(`Maximum ${maxQty} items allowed for this product.`, "warning");
                    allowed = false;
                    return prev;
                }
                return prev.map((i)=>i.key === key ? {
                        ...i,
                        quantity: i.quantity + qty
                    } : i);
            }
            return [
                ...prev,
                {
                    key,
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.thumbnail,
                    price: product.price,
                    regularPrice: product.regularPrice,
                    quantity: Math.min(qty, maxQty),
                    maxOrderQty: product.maxOrderQty || 20,
                    variantKey,
                    variantLabel,
                    preOrderExclusive: product.preOrderExclusive
                }
            ];
        });
        if (allowed) {
            triggerBounce();
            showToast("Added to Cart", "success");
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackEcommerceEvent"])({
                event: "add_to_cart",
                value: product.price * qty,
                items: [
                    {
                        item_id: product.id,
                        item_name: product.name,
                        price: product.price,
                        quantity: qty,
                        item_category: product.category?.name
                    }
                ]
            }, settings.capiEnabled !== false);
            if (settings.sideCartAutoOpen) setCartOpenState(true);
        }
        return allowed;
    }, [
        settings.sideCartAutoOpen,
        settings.capiEnabled,
        showToast,
        triggerBounce
    ]);
    const updateCartQty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key, qty)=>{
        if (qty <= 0) {
            const removed = cart.find((i)=>i.key === key);
            setCart((prev)=>prev.filter((i)=>i.key !== key));
            showToast("Removed from cart", "info");
            if (removed) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackEcommerceEvent"])({
                    event: "remove_from_cart",
                    value: removed.price * removed.quantity,
                    items: [
                        {
                            item_id: removed.productId,
                            item_name: removed.name,
                            price: removed.price,
                            quantity: removed.quantity
                        }
                    ]
                }, settings.capiEnabled !== false);
            }
            return;
        }
        setCart((prev)=>prev.map((i)=>{
                if (i.key !== key) return i;
                if (qty > i.maxOrderQty) {
                    showToast(`Maximum ${i.maxOrderQty} items allowed per product.`, "warning");
                    return i;
                }
                return {
                    ...i,
                    quantity: qty
                };
            }));
        triggerBounce();
    }, [
        cart,
        settings.capiEnabled,
        showToast,
        triggerBounce
    ]);
    const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key)=>{
        const removed = cart.find((i)=>i.key === key);
        setCart((prev)=>prev.filter((i)=>i.key !== key));
        showToast("Removed from cart", "info");
        if (removed) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tracking$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackEcommerceEvent"])({
                event: "remove_from_cart",
                value: removed.price * removed.quantity,
                items: [
                    {
                        item_id: removed.productId,
                        item_name: removed.name,
                        price: removed.price,
                        quantity: removed.quantity
                    }
                ]
            }, settings.capiEnabled !== false);
        }
    }, [
        cart,
        settings.capiEnabled,
        showToast
    ]);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>setCart([]), []);
    const getCartQtyForProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((productId, variantKey = "0-0")=>{
        const key = `${productId}-${variantKey}`;
        return cart.find((i)=>i.key === key)?.quantity ?? 0;
    }, [
        cart
    ]);
    const setAuthSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((newToken, newUser)=>{
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem("adiswad_auth_token", newToken);
        localStorage.setItem("adiswad_auth_user", JSON.stringify(newUser));
    }, []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/auth/logout", {
            method: "POST",
            skipRevalidate: true
        }).catch(()=>{});
        setToken(null);
        setUser(null);
        localStorage.removeItem("adiswad_auth_token");
        localStorage.removeItem("adiswad_auth_user");
        showToast("Signed out", "info");
    }, [
        showToast
    ]);
    const hasPermission = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((perm)=>{
        if (!user) return false;
        if (user.role === "ADMIN") return true;
        return Boolean(user.permissions?.includes("*") || user.permissions?.includes(perm));
    }, [
        user
    ]);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (productId)=>{
        if (token) {
            try {
                const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/wishlist/toggle", {
                    method: "POST",
                    body: JSON.stringify({
                        productId
                    }),
                    skipRevalidate: true
                });
                setWishlistIds((prev)=>res.saved ? [
                        ...new Set([
                            ...prev,
                            productId
                        ])
                    ] : prev.filter((id)=>id !== productId));
                showToast(res.saved ? "Saved to Wishlist" : "Removed from Wishlist", "info");
                return;
            } catch  {
            // fall back to local wishlist
            }
        }
        setWishlistIds((prev)=>{
            const exists = prev.includes(productId);
            const next = exists ? prev.filter((id)=>id !== productId) : [
                ...prev,
                productId
            ];
            localStorage.setItem("adiswad_wishlist_local", JSON.stringify(next));
            showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist", "info");
            return next;
        });
    }, [
        token,
        showToast
    ]);
    const cartCount = cart.reduce((s, i)=>s + i.quantity, 0);
    const cartSubtotal = cart.reduce((s, i)=>s + i.price * i.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: {
            bootstrap,
            settings,
            refreshBootstrap,
            cart,
            cartCount,
            cartSubtotal,
            cartBounce,
            addToCart,
            updateCartQty,
            removeFromCart,
            clearCart,
            getCartQtyForProduct,
            cartOpen,
            setCartOpen,
            mobileMenuOpen,
            setMobileMenuOpen,
            mobileSearchOpen,
            setMobileSearchOpen,
            payNowOrderNo,
            openPayNowModal: (orderNo)=>setPayNowOrderNo(orderNo),
            closePayNowModal: ()=>setPayNowOrderNo(null),
            user,
            token,
            hasPermission,
            setAuthSession,
            logout,
            wishlistIds,
            toggleWishlist,
            toasts: [],
            showToast
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/StoreContext.tsx",
        lineNumber: 423,
        columnNumber: 5
    }, this);
}
function useStore() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!ctx) throw new Error("useStore must be used inside StoreProvider");
    return ctx;
}
}),"[project]/src/data/fallback-storefront.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FALLBACK_BOOTSTRAP",
    ()=>FALLBACK_BOOTSTRAP,
    "FALLBACK_CATEGORIES",
    ()=>FALLBACK_CATEGORIES,
    "FALLBACK_FAQS",
    ()=>FALLBACK_FAQS,
    "FALLBACK_HERO_BANNERS",
    ()=>FALLBACK_HERO_BANNERS,
    "FALLBACK_MID_FULL_BANNER",
    ()=>FALLBACK_MID_FULL_BANNER,
    "FALLBACK_SETTINGS",
    ()=>FALLBACK_SETTINGS,
    "FALLBACK_SIDE_BANNER",
    ()=>FALLBACK_SIDE_BANNER
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/brand.ts [app-ssr] (ecmascript)");
;
const FALLBACK_SETTINGS = {
    storeName: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].name,
    tagline: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].tagline,
    aboutText: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].aboutText,
    address: "Rampura, Dhaka, Bangladesh",
    hotline: "+8809642922922",
    whatsapp: "8801321208940",
    email: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].email,
    copyright: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].copyright,
    logoUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].logos.enLight,
    faviconUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].logos.favicon,
    paymentBannerUrl: "/media/logos/faysy1756641916.png",
    facebookUrl: "https://www.facebook.com/adiswadbd",
    instagramUrl: "https://www.instagram.com/adiswad.bd",
    twitterUrl: "https://x.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.adiswad.official",
    appStoreUrl: "https://apps.apple.com/app/adi-swad",
    primaryColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.primary,
    secondaryColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.secondary,
    canvasColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.canvas,
    titleColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.title,
    successColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.success,
    alertColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.alert,
    warningColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BRAND"].colors.warning,
    headerStyle: "style-7",
    cardStyle: "style-6",
    footerStyle: "style-1",
    homepageSections: [
        {
            id: "hero",
            type: "HERO",
            title: "Hero Banner Slider",
            enabled: true
        },
        {
            id: "categories",
            type: "CATEGORIES",
            title: "Shop by Category",
            enabled: true
        },
        {
            id: "top-selling",
            type: "TOP_SELLING",
            title: "Signature Bestsellers",
            enabled: true,
            viewAllHref: "/shop?flag=best-selling",
            limit: 4
        },
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ADI_SWAD_PURITY_SECTION"],
        {
            id: "all-natural-honey",
            type: "PRODUCT_SLIDER",
            title: "Pure Natural Honey",
            enabled: true,
            sectionKey: "all-natural-honey",
            viewAllHref: "/collections/honey-2",
            limit: 10
        },
        {
            id: "premium-dates",
            type: "PRODUCT_SLIDER",
            title: "Premium Dates",
            enabled: true,
            sectionKey: "premium-dates",
            viewAllHref: "/collections/dates",
            limit: 10
        },
        {
            id: "mid-banner",
            type: "MID_BANNER",
            title: "Adi Swad Heritage Manifesto",
            enabled: true
        },
        {
            id: "cooking-essentials",
            type: "PRODUCT_SLIDER",
            title: "Pure Oils, Ghee & Spices",
            enabled: true,
            sectionKey: "cooking-essentials",
            viewAllHref: "/collections/cooking-essentials",
            limit: 10
        },
        {
            id: "organic-certified",
            type: "PRODUCT_SLIDER",
            title: "Organic Pantry",
            enabled: true,
            sectionKey: "organic-certified",
            viewAllHref: "/collections/organic-certified",
            limit: 10
        },
        {
            id: "combo-deals",
            type: "COMBO_DEALS",
            title: "Family Kitchen Bundles",
            enabled: true,
            viewAllHref: "/shop?flag=combo",
            limit: 6
        },
        {
            id: "just-for-you",
            type: "JUST_FOR_YOU",
            title: "Handpicked For Your Kitchen",
            enabled: true,
            viewAllHref: "/shop",
            limit: 10
        },
        {
            id: "testimonials",
            type: "TESTIMONIALS",
            title: "Loved by Bangladeshi Families",
            enabled: true
        }
    ],
    insideDhakaShipping: 60,
    outsideDhakaShipping: 120,
    freeDeliveryThreshold: 2000,
    promoAlertEnabled: true,
    promoAlertTitle: "Free Delivery Offer!",
    promoAlertText: "Order ৳2,000 or more to unlock FREE delivery nationwide.",
    sideCartAutoOpen: true,
    showFlashSaleBtn: true,
    showRecentPurchaseToast: true,
    ageVerificationEnabled: false,
    ageVerificationTitle: "Age Confirmation Required",
    ageVerificationText: "Please confirm you are 18 years or older to continue browsing this storefront.",
    signupPopupEnabled: false,
    signupPopupTitle: "Welcome Gift: 10% OFF!",
    signupPopupText: "Enjoy 10% off your first order at Adi Swad.",
    signupCouponCode: "WELCOME10",
    codEnabled: true,
    bkashEnabled: true,
    nagadEnabled: true,
    sslcommerzEnabled: true,
    gtmId: "GTM-MZ35XKQV",
    ga4Id: "G-G0RFFMB1LS",
    metaPixelId: "2813877952276876",
    capiEnabled: true,
    reveChatAccountId: "10157502",
    reveChatEnabled: false,
    customCss: ""
};
const FALLBACK_HERO_BANNERS = [
    {
        id: 1,
        slot: "HERO_MAIN",
        title: "Adi Swad — Pure Traditional Organic Food",
        desktopImage: "/media/banners/adi-swad-hero-main-1000x400.jpg",
        mobileImage: "/media/banners/adi-swad-hero-main-500x279.jpg",
        linkUrl: "/shop",
        altText: "Adi Swad Pure Organic Pantry Collection",
        sortOrder: 1,
        isActive: true
    },
    {
        id: 2,
        slot: "HERO_MAIN",
        title: "Adi Swad — Raw Natural Sundarban & Kalojira Honey",
        desktopImage: "/media/banners/adi-swad-hero-honey-1000x400.png",
        mobileImage: "/media/banners/adi-swad-hero-honey-500x280.png",
        linkUrl: "/collections/honey-2",
        altText: "Adi Swad Raw Botanical Honey",
        sortOrder: 2,
        isActive: true
    },
    {
        id: 3,
        slot: "HERO_MAIN",
        title: "Adi Swad — Wood-Pressed Mustard Oil & Hand-Churned Desi Ghee",
        desktopImage: "/media/banners/adi-swad-hero-organic-1000x400.png",
        mobileImage: "/media/banners/adi-swad-hero-organic-500x280.png",
        linkUrl: "/collections/cooking-essentials",
        altText: "Adi Swad Ghani Mustard Oil & Desi Cow Ghee",
        sortOrder: 3,
        isActive: true
    }
];
const FALLBACK_SIDE_BANNER = {
    id: 10,
    slot: "HERO_SIDE",
    title: "Adi Swad Family Kitchen Hamper",
    desktopImage: "/media/banners/adi-swad-side-promo-500x410.jpg",
    linkUrl: "/shop?flag=combo",
    altText: "Adi Swad Family Organic Kitchen Bundle",
    sortOrder: 1,
    isActive: true
};
const FALLBACK_MID_FULL_BANNER = {
    id: 20,
    slot: "MID_FULL",
    title: "Adi Swad — Pure Heritage Food, Direct from Our Villages",
    desktopImage: "/media/banners/adi-swad-mid-showcase.jpg",
    linkUrl: "/all-brands",
    altText: "Adi Swad Heritage Kitchen Manifesto",
    sortOrder: 1,
    isActive: true
};
const FALLBACK_CATEGORIES = [
    {
        id: 1,
        name: "Offer Zone",
        slug: "offer-zone",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 1,
        isActive: true
    },
    {
        id: 2,
        name: "Pure Honey",
        slug: "honey-2",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 2,
        isActive: true
    },
    {
        id: 3,
        name: "Mustard Oil & Ghee",
        slug: "cooking-essentials",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 3,
        isActive: true
    },
    {
        id: 4,
        name: "Premium Dates",
        slug: "dates",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 4,
        isActive: true
    },
    {
        id: 5,
        name: "Organic Pantry",
        slug: "organic-certified",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 5,
        isActive: true
    },
    {
        id: 6,
        name: "Nuts & Seeds",
        slug: "nuts-2",
        isFeatured: true,
        showInNav: true,
        showInFooter: true,
        sortOrder: 6,
        isActive: true
    }
];
const FALLBACK_BOOTSTRAP = {
    settings: FALLBACK_SETTINGS,
    navCategories: FALLBACK_CATEGORIES,
    featuredCategories: FALLBACK_CATEGORIES,
    footerCategories: FALLBACK_CATEGORIES,
    brands: [],
    banners: {
        heroMain: FALLBACK_HERO_BANNERS,
        heroSide: [
            FALLBACK_SIDE_BANNER
        ],
        midFull: [
            FALLBACK_MID_FULL_BANNER
        ]
    },
    popups: [],
    cmsPages: [
        {
            title: "About Adi Swad",
            slug: "about-us",
            groupName: "Company"
        },
        {
            title: "Privacy Policy",
            slug: "privacy-policy",
            groupName: "Policies"
        },
        {
            title: "Terms & Conditions",
            slug: "terms-conditions-2",
            groupName: "Policies"
        },
        {
            title: "7-Day Happy Return",
            slug: "happy-return",
            groupName: "Policies"
        }
    ]
};
const FALLBACK_FAQS = [
    {
        id: 1,
        category: "Purity & Quality",
        question: "Are Adi Swad honey, mustard oil, and cow ghee 100% pure and lab-tested?",
        answer: "Yes. Every batch at Adi Swad is sourced directly from verified village producers — Sundarban honey collectors, Sirajganj dairy farmers, and traditional wooden ghani mills — and lab-tested for zero added sugar, zero preservatives, and authentic nutritional integrity."
    },
    {
        id: 2,
        category: "Delivery",
        question: "How fast do you deliver inside and outside Dhaka?",
        answer: "Orders inside Dhaka are delivered within 24–48 hours (৳60). Nationwide Cash on Delivery across all 64 districts takes 2–4 working days (৳120). Orders of ৳2,000 or more qualify for FREE delivery nationwide."
    },
    {
        id: 3,
        category: "Returns",
        question: "What is Adi Swad's 7-Day Happy Return policy?",
        answer: "If any product arrives damaged, leaked, or does not meet our purity promise, contact our hotline or WhatsApp within 7 days of delivery for an immediate replacement or full refund."
    },
    {
        id: 4,
        category: "Payment",
        question: "What payment methods do you accept?",
        answer: "We accept Cash on Delivery (COD) nationwide as well as instant digital payments via bKash, Nagad, and SSLCommerz."
    }
];
}),"[project]/src/lib/api-url.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getClientApiBaseUrl",
    ()=>getClientApiBaseUrl,
    "getServerApiBaseUrl",
    ()=>getServerApiBaseUrl,
    "getSiteUrl",
    ()=>getSiteUrl
]);
const DEFAULT_BACKEND_URL = "http://localhost:4000";
const DEFAULT_SITE_URL = "https://adiswad.com";
function normalizeOrigin(raw) {
    return raw.trim().replace(/\/+$/, "").replace(/\/api$/i, "");
}
function getServerApiBaseUrl() {
    const raw = process.env.INTERNAL_API_URL || ("TURBOPACK compile-time value", "http://localhost:4000") || DEFAULT_BACKEND_URL;
    return normalizeOrigin(raw);
}
function getClientApiBaseUrl() {
    const raw = ("TURBOPACK compile-time value", "http://localhost:4000") || DEFAULT_BACKEND_URL;
    return normalizeOrigin(raw);
}
function getSiteUrl() {
    const raw = ("TURBOPACK compile-time value", "http://localhost:3000") || process.env.NEXT_PUBLIC_APP_URL || DEFAULT_SITE_URL;
    return raw.trim().replace(/\/+$/, "");
}
}),"[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "API_BASE",
    ()=>API_BASE,
    "apiRequest",
    ()=>apiRequest,
    "getStoredToken",
    ()=>getStoredToken,
    "resolveImageUrl",
    ()=>resolveImageUrl,
    "uploadAdminImage",
    ()=>uploadAdminImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-url.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const API_BASE = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$url$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getClientApiBaseUrl"])();
function resolveImageUrl(url) {
    if (!url) return "/media/products/vkVdH1767248022.jpg";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
    return url;
}
function getStoredToken() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
const MUTATION_METHODS = new Set([
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
]);
async function apiRequest(path, options = {}) {
    const { token, headers, skipRevalidate, ...rest } = options;
    const authToken = token !== undefined ? token : getStoredToken();
    const res = await fetch(`${API_BASE}${path}`, {
        ...rest,
        credentials: "include",
        headers: {
            ...rest.body instanceof FormData ? {} : {
                "Content-Type": "application/json"
            },
            ...authToken ? {
                Authorization: `Bearer ${authToken}`
            } : {},
            ...headers || {}
        },
        cache: "no-store"
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(data?.message || `Request failed (${res.status})`);
    }
    // Automatically expire Next.js 16 storefront cache tags after admin/catalog/review mutations
    const method = (rest.method || "GET").toUpperCase();
    if (!skipRevalidate && ("TURBOPACK compile-time value", "undefined") !== "undefined" && MUTATION_METHODS.has(method)) //TURBOPACK unreachable
    ;
    return data;
}
async function uploadAdminImage(file, folder = "products") {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await apiRequest("/api/upload", {
        method: "POST",
        body: fd,
        skipRevalidate: true
    });
    return res.url;
}
}),"[project]/src/lib/brand.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ADI_SWAD_PURITY_SECTION",
    ()=>ADI_SWAD_PURITY_SECTION,
    "BRAND",
    ()=>BRAND,
    "getFooterLogoUrl",
    ()=>getFooterLogoUrl,
    "isDefaultBrandLogo",
    ()=>isDefaultBrandLogo,
    "isLegacySubBrand",
    ()=>isLegacySubBrand,
    "normalizeBootstrapBrandData",
    ()=>normalizeBootstrapBrandData,
    "normalizeBrandRecord",
    ()=>normalizeBrandRecord,
    "normalizeBrandSettings",
    ()=>normalizeBrandSettings,
    "replaceLegacyBrandText",
    ()=>replaceLegacyBrandText,
    "sanitizeLegacyUrl",
    ()=>sanitizeLegacyUrl,
    "sanitizeProduct",
    ()=>sanitizeProduct,
    "sanitizeTestimonial",
    ()=>sanitizeTestimonial
]);
const BRAND = {
    name: "Adi Swad",
    bengaliName: "আদি স্বাদ",
    shortCode: "AS",
    domain: "adiswad.com",
    email: "contact@adiswad.com",
    tagline: "Pure Traditional Taste & Organic Food Across Bangladesh",
    bengaliTagline: "খাঁটি ঐতিহ্যের স্বাদ, নিরাপদ খাবার",
    aboutText: "Adi Swad (আদি স্বাদ) brings pure, village-sourced, lab-tested traditional food — raw honey, wood-pressed mustard oil, hand-churned ghee, dates, and authentic spices — directly from rural Bangladesh to your home kitchen.",
    copyright: "Copyright © 2026 Adi Swad (আদি স্বাদ). All rights reserved.",
    logos: {
        main: "/media/logos/adi-swad-logo.png",
        dark: "/media/logos/adi-swad-logo-dark.png",
        enLight: "/media/logos/adi-swad-logo.png",
        enDark: "/media/logos/adi-swad-logo-dark.png",
        bnLight: "/media/logos/adi-swad-logo.png",
        bnDark: "/media/logos/adi-swad-logo-dark.png",
        favicon: "/media/logos/adi-swad-favicon.png"
    },
    colors: {
        primary: "#ff9149",
        primaryHover: "#e6762e",
        primaryDeep: "#b84e0a",
        primaryTint: "#fff4eb",
        primaryBorder: "#ffd9bd",
        secondary: "#1e1e1e",
        secondaryHover: "#2d2b29",
        canvas: "#fdf6ee",
        title: "#1e1e1e",
        paragraph: "#2a2725",
        body: "#5a5550",
        border: "#e8ddd2",
        offWhite: "#f7efe6",
        success: "#34be82",
        alert: "#ff1818",
        warning: "#f8b400"
    }
};
const ADI_SWAD_PURITY_SECTION = {
    id: "purity-promise",
    type: "TRUST_BAR",
    title: "Why Families Choose Adi Swad",
    subtitle: "One proud heritage brand — zero middlemen, zero preservatives, zero compromises.",
    bgColor: "#ffffff",
    borderRadius: 24,
    enabled: true,
    items: [
        {
            id: "as-p1",
            title: "100% Lab-Tested Purity",
            subtitle: "Every batch verified for zero added sugar, zero chemicals, and authentic nutrition.",
            icon: "shield"
        },
        {
            id: "as-p2",
            title: "Direct Village Harvest",
            subtitle: "Sourced directly from Sundarban honey collectors, Sirajganj dairy farmers & local growers.",
            icon: "leaf"
        },
        {
            id: "as-p3",
            title: "Traditional Craft Methods",
            subtitle: "Cold-pressed wooden ghani mustard oil and slow hand-churned pure desi cow ghee.",
            icon: "award"
        },
        {
            id: "as-p4",
            title: "Nationwide Fast Delivery",
            subtitle: "Doorstep Cash on Delivery across 64 districts backed by our 7-Day Happy Return.",
            icon: "truck"
        }
    ]
};
// Runtime safeguard regexes (scrubs any un-migrated third-party/legacy DB rows before rendering)
const LEGACY_BRAND_RE = /ghorer\s*bazar/gi;
const LEGACY_BENGALI_POSSESSIVE_RE = /ঘরের\s*বাজারের/g;
const LEGACY_BENGALI_RE = /ঘরের\s*বাজার/g;
const LEGACY_SUBBRAND_SLUG_RE = /honey\s*raj|shosti|sosti|khejuri|glarvest/i;
function replaceLegacyBrandText(text) {
    if (!text) return "";
    return text.replace(/contact@ghorerbazar\.com/gi, BRAND.email).replace(LEGACY_BRAND_RE, BRAND.name).replace(LEGACY_BENGALI_POSSESSIVE_RE, `${BRAND.bengaliName}ের`).replace(LEGACY_BENGALI_RE, BRAND.bengaliName).replace(/shosti\s*food/gi, BRAND.name).replace(/\bshosti\b|\bsosti\b/gi, BRAND.name).replace(/স্বস্তি\s*ফুড|স্বস্তি/g, BRAND.bengaliName).replace(/honey\s*raj/gi, BRAND.name).replace(/হানিরাজ/g, BRAND.bengaliName).replace(/\bkhejuri\b/gi, BRAND.name).replace(/\bglarvest\b/gi, BRAND.name).replace(/\bGB-(\d{4}-\d+)/g, "AS-$1");
}
function sanitizeLegacyUrl(url) {
    if (!url) return "/collections/all";
    const lower = url.trim().toLowerCase();
    if (lower.includes("/brand/honeyraj")) return "/collections/honey-2";
    if (lower.includes("/brand/shosti")) return "/collections/cooking-essentials";
    if (lower.includes("/brand/khejuri")) return "/collections/dates";
    if (lower.includes("/brand/glarvest")) return "/collections/organic-certified";
    if (lower.includes("/brand/ghorer")) return "/collections/all";
    return url;
}
function isLegacySubBrand(b) {
    const s = (b.slug || "").toLowerCase();
    const n = (b.name || "").toLowerCase();
    return LEGACY_SUBBRAND_SLUG_RE.test(s) || LEGACY_SUBBRAND_SLUG_RE.test(n);
}
function normalizeBrandRecord(b) {
    const s = (b.slug || "").toLowerCase();
    if (LEGACY_BRAND_RE.test(b.name) || s === "ghorerbazar" || s === "ghorer-bazar" || isLegacySubBrand(b)) {
        return {
            ...b,
            name: BRAND.name,
            slug: "adi-swad",
            logo: BRAND.logos.main,
            description: replaceLegacyBrandText(b.description) || "Pure, authentic traditional food crafted directly under the Adi Swad (আদি স্বাদ) brand."
        };
    }
    return b;
}
function sanitizeProduct(product) {
    return {
        ...product,
        name: replaceLegacyBrandText(product.name),
        shortDesc: product.shortDesc ? replaceLegacyBrandText(product.shortDesc) : product.shortDesc,
        description: product.description ? replaceLegacyBrandText(product.description) : product.description,
        brand: product.brand ? normalizeBrandRecord(product.brand) : product.brand,
        specs: Array.isArray(product.specs) ? product.specs.map((row)=>({
                label: replaceLegacyBrandText(row.label),
                value: row.label.toLowerCase() === "brand" ? BRAND.name : replaceLegacyBrandText(row.value)
            })) : product.specs,
        reviews: Array.isArray(product.reviews) ? product.reviews.map((rev)=>({
                ...rev,
                comment: replaceLegacyBrandText(rev.comment)
            })) : product.reviews,
        comboComponents: Array.isArray(product.comboComponents) ? product.comboComponents.map((cc)=>({
                ...cc,
                componentProduct: {
                    ...cc.componentProduct,
                    name: replaceLegacyBrandText(cc.componentProduct.name)
                }
            })) : product.comboComponents
    };
}
function sanitizeTestimonial(t) {
    return {
        ...t,
        quote: replaceLegacyBrandText(t.quote),
        authorName: replaceLegacyBrandText(t.authorName),
        designation: replaceLegacyBrandText(t.designation)
    };
}
function isDefaultBrandLogo(logoUrl) {
    if (!logoUrl) return true;
    const normalized = logoUrl.trim().toLowerCase();
    return normalized === "/media/logos/qjakf1768887846.png" || normalized === "/media/logos/adi-swad-logo.png" || normalized === "/media/logos/adi-swad-logo-dark.png" || normalized === "/media/logos/adi-swad-logo-en.png" || normalized === "/media/logos/adi-swad-logo-en-dark.png" || normalized === "/media/logos/adi-swad-logo-bn.png" || normalized === "/media/logos/adi-swad-logo-bn-dark.png";
}
function getFooterLogoUrl(logoUrl, isDarkFooter = false) {
    if (isDefaultBrandLogo(logoUrl)) {
        return isDarkFooter ? BRAND.logos.dark : BRAND.logos.main;
    }
    return logoUrl || (isDarkFooter ? BRAND.logos.dark : BRAND.logos.main);
}
function normalizeBrandSettings(incoming) {
    const eqAny = (a, candidates = [])=>{
        const val = (a || "").trim().toLowerCase();
        return candidates.some((c)=>c.toLowerCase() === val);
    };
    // Replace any legacy multi-sub-brand BRANDS strip with Adi Swad's Purity Promise
    const normalizedSections = Array.isArray(incoming.homepageSections) ? incoming.homepageSections.map((sec)=>{
        if (sec.type === "BRANDS") {
            return ADI_SWAD_PURITY_SECTION;
        }
        return {
            ...sec,
            title: replaceLegacyBrandText(sec.title),
            subtitle: sec.subtitle ? replaceLegacyBrandText(sec.subtitle) : sec.subtitle,
            viewAllHref: sec.viewAllHref ? sanitizeLegacyUrl(sec.viewAllHref) : sec.viewAllHref
        };
    }) : incoming.homepageSections;
    return {
        ...incoming,
        storeName: LEGACY_BRAND_RE.test(incoming.storeName || "") ? BRAND.name : incoming.storeName || BRAND.name,
        tagline: incoming.tagline ? replaceLegacyBrandText(incoming.tagline) : BRAND.tagline,
        aboutText: incoming.aboutText ? replaceLegacyBrandText(incoming.aboutText) : BRAND.aboutText,
        email: /ghorerbazar\.com/i.test(incoming.email || "") ? BRAND.email : incoming.email || BRAND.email,
        copyright: LEGACY_BRAND_RE.test(incoming.copyright || "") ? BRAND.copyright : incoming.copyright || BRAND.copyright,
        signupPopupText: incoming.signupPopupText ? replaceLegacyBrandText(incoming.signupPopupText) : `Enjoy 10% off your first order at ${BRAND.name}.`,
        facebookUrl: /ghorerbazar/i.test(incoming.facebookUrl || "") ? "https://www.facebook.com/adiswadbd" : incoming.facebookUrl,
        instagramUrl: /ghorerbazar/i.test(incoming.instagramUrl || "") ? "https://www.instagram.com/adiswad.bd" : incoming.instagramUrl,
        playStoreUrl: /ghorerbazar/i.test(incoming.playStoreUrl || "") ? "https://play.google.com/store/apps/details?id=com.adiswad.official" : incoming.playStoreUrl,
        appStoreUrl: /ghorer-bazar/i.test(incoming.appStoreUrl || "") ? "https://apps.apple.com/app/adi-swad" : incoming.appStoreUrl,
        logoUrl: isDefaultBrandLogo(incoming.logoUrl) ? BRAND.logos.main : incoming.logoUrl || BRAND.logos.main,
        faviconUrl: eqAny(incoming.faviconUrl, [
            "/media/logos/MjzG16661781331601.png",
            "/media/logos/adi-swad-favicon.png"
        ]) ? BRAND.logos.favicon : incoming.faviconUrl || BRAND.logos.favicon,
        primaryColor: eqAny(incoming.primaryColor, [
            "#f48721",
            "#fc7108"
        ]) ? BRAND.colors.primary : incoming.primaryColor || BRAND.colors.primary,
        secondaryColor: eqAny(incoming.secondaryColor, [
            "#041f1e",
            "#141210"
        ]) ? BRAND.colors.secondary : incoming.secondaryColor || BRAND.colors.secondary,
        canvasColor: eqAny(incoming.canvasColor, [
            "#fbf9f5",
            "#fffcf9"
        ]) ? BRAND.colors.canvas : incoming.canvasColor || BRAND.colors.canvas,
        titleColor: eqAny(incoming.titleColor, [
            "#222831",
            "#141210"
        ]) ? BRAND.colors.title : incoming.titleColor || BRAND.colors.title,
        footerStyle: !incoming.footerStyle || incoming.footerStyle === "style-3" ? "style-1" : incoming.footerStyle,
        homepageSections: normalizedSections
    };
}
function normalizeBootstrapBrandData(data) {
    // Adi Swad is a single heritage brand — filter out any legacy sub-brands completely
    const cleanedBrands = (data.brands || []).filter((b)=>!isLegacySubBrand(b)).map((b)=>normalizeBrandRecord(b));
    const scrubBanner = (bn)=>({
            ...bn,
            title: replaceLegacyBrandText(bn.title),
            altText: bn.altText ? replaceLegacyBrandText(bn.altText) : bn.altText,
            linkUrl: bn.linkUrl ? sanitizeLegacyUrl(bn.linkUrl) : bn.linkUrl
        });
    return {
        ...data,
        settings: normalizeBrandSettings(data.settings),
        brands: cleanedBrands,
        cmsPages: (data.cmsPages || []).map((p)=>({
                ...p,
                title: replaceLegacyBrandText(p.title)
            })),
        popups: (data.popups || []).map((p)=>({
                ...p,
                name: replaceLegacyBrandText(p.name),
                link: p.link ? sanitizeLegacyUrl(p.link) : p.link
            })),
        banners: data.banners ? {
            heroMain: (data.banners.heroMain || []).map(scrubBanner),
            heroSide: (data.banners.heroSide || []).map(scrubBanner),
            midFull: (data.banners.midFull || []).map(scrubBanner)
        } : data.banners
    };
}
}),"[project]/src/lib/formatters.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


/**
 * DRY formatting and URL helpers shared across storefront & admin modules.
 */ __turbopack_context__.s([
    "buildWhatsAppUrl",
    ()=>buildWhatsAppUrl,
    "calculateDiscountPercent",
    ()=>calculateDiscountPercent,
    "calculateSavings",
    ()=>calculateSavings,
    "formatDate",
    ()=>formatDate,
    "formatTaka",
    ()=>formatTaka,
    "slugToTitle",
    ()=>slugToTitle,
    "toEmbedUrl",
    ()=>toEmbedUrl
]);
function formatTaka(amount) {
    const safe = Number.isFinite(amount) ? amount : 0;
    return `৳${Math.round(safe).toLocaleString("en-US")}`;
}
function formatDate(input, locale = "en-BD") {
    const d = typeof input === "string" ? new Date(input) : input;
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}
function calculateSavings(price, regularPrice) {
    if (!regularPrice || regularPrice <= price) return 0;
    return Math.round(regularPrice - price);
}
function calculateDiscountPercent(price, regularPrice) {
    if (!regularPrice || regularPrice <= price || regularPrice <= 0) return 0;
    return Math.round((regularPrice - price) / regularPrice * 100);
}
function slugToTitle(slug) {
    return decodeURIComponent(slug || "").replace(/-\d+$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (ch)=>ch.toUpperCase()).trim();
}
function toEmbedUrl(url) {
    if (!url) return null;
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
    if (url.startsWith("https://")) return url;
    return null;
}
function buildWhatsAppUrl(phone, message) {
    const clean = (phone || "").replace(/\D/g, "");
    if (!message) return `https://wa.me/${clean}`;
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
}),"[project]/src/lib/tracking.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "attachGlobalTrackingManager",
    ()=>attachGlobalTrackingManager,
    "trackEcommerceEvent",
    ()=>trackEcommerceEvent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
;
const FB_STANDARD_MAP = {
    view_item: "ViewContent",
    add_to_cart: "AddToCart",
    begin_checkout: "InitiateCheckout",
    purchase: "Purchase"
};
const FB_CUSTOM_MAP = {
    remove_from_cart: "RemoveFromCart",
    view_cart: "ViewCart"
};
function generateEventId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    return `ev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function trackEcommerceEvent(payload, capiEnabled = true) {
    const eventId = generateEventId();
    if ("TURBOPACK compile-time truthy", 1) return eventId;
    //TURBOPACK unreachable
    ;
    const currency = undefined;
    const value = undefined;
}
function attachGlobalTrackingManager(capiEnabled = true) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0bo71x4r_v6v3._.js.map