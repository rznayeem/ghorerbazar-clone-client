(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/(storefront)/my/wishlists/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>WishlistPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/ProductCard.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function WishlistPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "da7a4a18815e490ff356404838f7fb4a69da34e6aaf1d9e54f7314147719e6d0") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "da7a4a18815e490ff356404838f7fb4a69da34e6aaf1d9e54f7314147719e6d0";
    }
    const { wishlistIds, token } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = [];
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    let t1;
    let t2;
    if ($[2] !== token || $[3] !== wishlistIds) {
        t1 = ({
            "WishlistPage[useEffect()]": ()=>{
                setLoading(true);
                if (token) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/wishlist", {
                        token
                    }).then({
                        "WishlistPage[useEffect() > (anonymous)()]": (res)=>setProducts(res.items || [])
                    }["WishlistPage[useEffect() > (anonymous)()]"]).catch({
                        "WishlistPage[useEffect() > (anonymous)()]": ()=>setProducts([])
                    }["WishlistPage[useEffect() > (anonymous)()]"]).finally({
                        "WishlistPage[useEffect() > (anonymous)()]": ()=>setLoading(false)
                    }["WishlistPage[useEffect() > (anonymous)()]"]);
                } else {
                    if (wishlistIds.length > 0) {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/products?take=60").then({
                            "WishlistPage[useEffect() > (anonymous)()]": (res_0)=>setProducts((res_0.products || []).filter({
                                    "WishlistPage[useEffect() > (anonymous)() > (anonymous)()]": (p)=>wishlistIds.includes(p.id)
                                }["WishlistPage[useEffect() > (anonymous)() > (anonymous)()]"]))
                        }["WishlistPage[useEffect() > (anonymous)()]"]).catch({
                            "WishlistPage[useEffect() > (anonymous)()]": ()=>setProducts([])
                        }["WishlistPage[useEffect() > (anonymous)()]"]).finally({
                            "WishlistPage[useEffect() > (anonymous)()]": ()=>setLoading(false)
                        }["WishlistPage[useEffect() > (anonymous)()]"]);
                    } else {
                        setProducts([]);
                        setLoading(false);
                    }
                }
            }
        })["WishlistPage[useEffect()]"];
        t2 = [
            token,
            wishlistIds
        ];
        $[2] = token;
        $[3] = wishlistIds;
        $[4] = t1;
        $[5] = t2;
    } else {
        t1 = $[4];
        t2 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "gb-section-head text-2xl font-extrabold text-[#1e1e1e] mb-8",
            children: "My Wishlist"
        }, void 0, false, {
            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== loading || $[8] !== products) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-container py-8",
            children: [
                t3,
                loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-sm text-gray-500",
                    children: "Loading saved products..."
                }, void 0, false, {
                    fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                    lineNumber: 85,
                    columnNumber: 60
                }, this) : products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white border border-gray-200 rounded-2xl p-12 text-center space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                            className: "w-12 h-12 text-gray-300 mx-auto"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                            lineNumber: 85,
                            columnNumber: 245
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-bold text-lg text-[#1e1e1e]",
                            children: "Your wishlist is empty"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                            lineNumber: 85,
                            columnNumber: 298
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-500",
                            children: "Tap the heart icon on any product to save it here."
                        }, void 0, false, {
                            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                            lineNumber: 85,
                            columnNumber: 374
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/shop",
                            className: "inline-block mt-2 px-6 py-2.5 rounded-lg text-white text-sm font-bold",
                            style: {
                                backgroundColor: "var(--primary-color)"
                            },
                            children: "Explore Products"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                            lineNumber: 85,
                            columnNumber: 465
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                    lineNumber: 85,
                    columnNumber: 157
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
                    children: products.map(_WishlistPageProductsMap)
                }, void 0, false, {
                    fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
                    lineNumber: 87,
                    columnNumber: 44
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[7] = loading;
        $[8] = products;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    return t4;
}
_s(WishlistPage, "N8O0Qg/wBc8LIL9XxQyukx77V/k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = WishlistPage;
function _WishlistPageProductsMap(p_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        product: p_0
    }, p_0.id, false, {
        fileName: "[project]/src/app/(storefront)/my/wishlists/page.tsx",
        lineNumber: 97,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "WishlistPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/storefront/CountdownTimer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CountdownTimer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CountdownTimer(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(47);
    if ($[0] !== "8a01e213481a3247a867c8a2ce9fefcf34a2418e657e9ee0188602b26101b9f1") {
        for(let $i = 0; $i < 47; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8a01e213481a3247a867c8a2ce9fefcf34a2418e657e9ee0188602b26101b9f1";
    }
    const { endsAt, compact: t1 } = t0;
    const compact = t1 === undefined ? false : t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            d: 0,
            h: 0,
            m: 0,
            s: 0,
            expired: false
        };
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const [left, setLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    let t3;
    let t4;
    if ($[2] !== endsAt) {
        t3 = ({
            "CountdownTimer[useEffect()]": ()=>{
                const target = endsAt ? new Date(endsAt).getTime() : Date.now() + 259200000;
                const tick = {
                    "CountdownTimer[useEffect() > tick]": ()=>{
                        const diff = Math.max(0, target - Date.now());
                        if (diff === 0) {
                            setLeft({
                                d: 0,
                                h: 0,
                                m: 0,
                                s: 0,
                                expired: true
                            });
                            return;
                        }
                        const d = Math.floor(diff / 86400000);
                        const h = Math.floor(diff % 86400000 / 3600000);
                        const m = Math.floor(diff % 3600000 / 60000);
                        const s = Math.floor(diff % 60000 / 1000);
                        setLeft({
                            d,
                            h,
                            m,
                            s,
                            expired: false
                        });
                    }
                }["CountdownTimer[useEffect() > tick]"];
                tick();
                const id = setInterval(tick, 1000);
                return ()=>clearInterval(id);
            }
        })["CountdownTimer[useEffect()]"];
        t4 = [
            endsAt
        ];
        $[2] = endsAt;
        $[3] = t3;
        $[4] = t4;
    } else {
        t3 = $[3];
        t4 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    if (left.expired) {
        return null;
    }
    const pad = _CountdownTimerPad;
    if (compact) {
        let t5;
        if ($[5] !== left.d) {
            t5 = pad(left.d);
            $[5] = left.d;
            $[6] = t5;
        } else {
            t5 = $[6];
        }
        let t6;
        if ($[7] !== t5) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    t5,
                    "d"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 97,
                columnNumber: 12
            }, this);
            $[7] = t5;
            $[8] = t6;
        } else {
            t6 = $[8];
        }
        let t7;
        if ($[9] !== left.h) {
            t7 = pad(left.h);
            $[9] = left.h;
            $[10] = t7;
        } else {
            t7 = $[10];
        }
        let t8;
        if ($[11] !== t7) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    t7,
                    "h"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 113,
                columnNumber: 12
            }, this);
            $[11] = t7;
            $[12] = t8;
        } else {
            t8 = $[12];
        }
        let t9;
        if ($[13] !== left.m) {
            t9 = pad(left.m);
            $[13] = left.m;
            $[14] = t9;
        } else {
            t9 = $[14];
        }
        let t10;
        if ($[15] !== t9) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    t9,
                    "m"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 129,
                columnNumber: 13
            }, this);
            $[15] = t9;
            $[16] = t10;
        } else {
            t10 = $[16];
        }
        let t11;
        if ($[17] !== left.s) {
            t11 = pad(left.s);
            $[17] = left.s;
            $[18] = t11;
        } else {
            t11 = $[18];
        }
        let t12;
        if ($[19] !== t11) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    t11,
                    "s"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 145,
                columnNumber: 13
            }, this);
            $[19] = t11;
            $[20] = t12;
        } else {
            t12 = $[20];
        }
        let t13;
        if ($[21] !== t10 || $[22] !== t12 || $[23] !== t6 || $[24] !== t8) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "inline-flex items-center gap-1 text-xs font-bold text-[#ff1818] bg-[#fff0f0] px-2 py-1 rounded",
                children: [
                    t6,
                    ":",
                    t8,
                    ":",
                    t10,
                    ":",
                    t12
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 153,
                columnNumber: 13
            }, this);
            $[21] = t10;
            $[22] = t12;
            $[23] = t6;
            $[24] = t8;
            $[25] = t13;
        } else {
            t13 = $[25];
        }
        return t13;
    }
    let t5;
    if ($[26] !== left.d) {
        t5 = pad(left.d);
        $[26] = left.d;
        $[27] = t5;
    } else {
        t5 = $[27];
    }
    let t6;
    if ($[28] !== t5) {
        t6 = {
            label: "Days",
            val: t5
        };
        $[28] = t5;
        $[29] = t6;
    } else {
        t6 = $[29];
    }
    let t7;
    if ($[30] !== left.h) {
        t7 = pad(left.h);
        $[30] = left.h;
        $[31] = t7;
    } else {
        t7 = $[31];
    }
    let t8;
    if ($[32] !== t7) {
        t8 = {
            label: "Hrs",
            val: t7
        };
        $[32] = t7;
        $[33] = t8;
    } else {
        t8 = $[33];
    }
    let t9;
    if ($[34] !== left.m) {
        t9 = pad(left.m);
        $[34] = left.m;
        $[35] = t9;
    } else {
        t9 = $[35];
    }
    let t10;
    if ($[36] !== t9) {
        t10 = {
            label: "Min",
            val: t9
        };
        $[36] = t9;
        $[37] = t10;
    } else {
        t10 = $[37];
    }
    let t11;
    if ($[38] !== left.s) {
        t11 = pad(left.s);
        $[38] = left.s;
        $[39] = t11;
    } else {
        t11 = $[39];
    }
    let t12;
    if ($[40] !== t11) {
        t12 = {
            label: "Sec",
            val: t11
        };
        $[40] = t11;
        $[41] = t12;
    } else {
        t12 = $[41];
    }
    let t13;
    if ($[42] !== t10 || $[43] !== t12 || $[44] !== t6 || $[45] !== t8) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-flex items-center gap-2",
            children: [
                t6,
                t8,
                t10,
                t12
            ].map(_CountdownTimerAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
            lineNumber: 242,
            columnNumber: 11
        }, this);
        $[42] = t10;
        $[43] = t12;
        $[44] = t6;
        $[45] = t8;
        $[46] = t13;
    } else {
        t13 = $[46];
    }
    return t13;
}
_s(CountdownTimer, "s+Tqtk7MslvTclTbcva4yNcSaRQ=");
_c = CountdownTimer;
function _CountdownTimerAnonymous(b) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#1e1e1e] text-white rounded-md px-2.5 py-1.5 min-w-[48px] text-center shadow-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-base font-extrabold leading-none text-[#ff9149]",
                children: b.val
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 254,
                columnNumber: 125
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[10px] uppercase tracking-wider text-gray-300 mt-0.5",
                children: b.label
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 254,
                columnNumber: 208
            }, this)
        ]
    }, b.label, true, {
        fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
        lineNumber: 254,
        columnNumber: 10
    }, this);
}
function _CountdownTimerPad(n) {
    return String(n).padStart(2, "0");
}
var _c;
__turbopack_context__.k.register(_c, "CountdownTimer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/storefront/ProductCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/CountdownTimer.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function ProductCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(59);
    if ($[0] !== "1c8f9de911bfcf3509e1c67cc140b1cde310ce6b335f441cb1e3cba8bfb3f880") {
        for(let $i = 0; $i < 59; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1c8f9de911bfcf3509e1c67cc140b1cde310ce6b335f441cb1e3cba8bfb3f880";
    }
    const { product, buttonTextOverride, cardStyleOverride, editorInteractive: t1, isEditorSelected: t2, onEditorSelect } = t0;
    const editorInteractive = t1 === undefined ? false : t1;
    const isEditorSelected = t2 === undefined ? false : t2;
    const { settings, addToCart, updateCartQty, getCartQtyForProduct, wishlistIds, toggleWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [selectedColorIdx, setSelectedColorIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showDiscountBadge, setShowDiscountBadge] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const variants = product.variants || [];
    const activeVariant = variants[selectedColorIdx] || null;
    const variantKey = activeVariant ? `${activeVariant.colorId}-${activeVariant.sizeId}` : "0-0";
    const variantLabel = activeVariant ? [
        activeVariant.colorName,
        activeVariant.sizeName
    ].filter(Boolean).join(" / ") || null : null;
    const displayPrice = activeVariant ? activeVariant.price : product.price;
    const displayRegular = activeVariant ? activeVariant.regularPrice : product.regularPrice;
    const displayStock = activeVariant ? activeVariant.stock : product.stock;
    const displayImage = activeVariant?.image || product.thumbnail;
    const qtyInCart = getCartQtyForProduct(product.id, variantKey);
    const isWishlisted = wishlistIds.includes(product.id);
    const hasDiscount = Boolean(displayRegular && displayRegular > displayPrice);
    const discountPct = hasDiscount ? Math.round((displayRegular - displayPrice) / displayRegular * 100) : 0;
    let flagLabel;
    if ($[1] !== product.isBestSelling || $[2] !== product.isCombo || $[3] !== product.isFlashSale || $[4] !== product.isNewArrival || $[5] !== product.isOffered || $[6] !== product.isPreOrder) {
        flagLabel = "";
        if (product.isPreOrder) {
            flagLabel = "Pre-Order";
        } else {
            if (product.isCombo) {
                flagLabel = "Combo Deal";
            } else {
                if (product.isFlashSale) {
                    flagLabel = "Flash Sale";
                } else {
                    if (product.isBestSelling) {
                        flagLabel = "Best Selling";
                    } else {
                        if (product.isNewArrival) {
                            flagLabel = "New Arrival";
                        } else {
                            if (product.isOffered) {
                                flagLabel = "Offered Items";
                            }
                        }
                    }
                }
            }
        }
        $[1] = product.isBestSelling;
        $[2] = product.isCombo;
        $[3] = product.isFlashSale;
        $[4] = product.isNewArrival;
        $[5] = product.isOffered;
        $[6] = product.isPreOrder;
        $[7] = flagLabel;
    } else {
        flagLabel = $[7];
    }
    let t3;
    if ($[8] !== discountPct || $[9] !== flagLabel) {
        t3 = ({
            "ProductCard[useEffect()]": ()=>{
                if (!flagLabel || discountPct <= 0) {
                    return;
                }
                const t = setInterval({
                    "ProductCard[useEffect() > setInterval()]": ()=>setShowDiscountBadge(_ProductCardUseEffectSetIntervalSetShowDiscountBadge)
                }["ProductCard[useEffect() > setInterval()]"], 2500);
                return ()=>clearInterval(t);
            }
        })["ProductCard[useEffect()]"];
        $[8] = discountPct;
        $[9] = flagLabel;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    let t4;
    if ($[11] !== discountPct || $[12] !== flagLabel) {
        t4 = [
            flagLabel,
            discountPct
        ];
        $[11] = discountPct;
        $[12] = flagLabel;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t3, t4);
    const cartKey = `${product.id}-${variantKey}`;
    const productToCart = {
        ...product,
        price: displayPrice,
        regularPrice: displayRegular,
        stock: displayStock,
        thumbnail: displayImage
    };
    const activeCardStyle = cardStyleOverride || settings.cardStyle;
    const cardVariantClass = activeCardStyle === "style-4" ? "bg-white rounded-2xl p-3 shadow-md hover:shadow-xl border border-gray-100 transition-shadow" : activeCardStyle === "style-2" ? "bg-white rounded-xl p-2 border border-gray-200 hover:border-[var(--primary-color)] transition-colors" : "gb-card-6";
    const ctaLabel = buttonTextOverride || settings.addToCartText || "Add To Cart";
    let t5;
    if ($[14] !== editorInteractive || $[15] !== onEditorSelect || $[16] !== product) {
        t5 = ({
            "ProductCard[<div>.onClickCapture]": (e)=>{
                if (!editorInteractive) {
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                onEditorSelect?.(product);
            }
        })["ProductCard[<div>.onClickCapture]"];
        $[14] = editorInteractive;
        $[15] = onEditorSelect;
        $[16] = product;
        $[17] = t5;
    } else {
        t5 = $[17];
    }
    let t6;
    if ($[18] !== editorInteractive || $[19] !== isEditorSelected) {
        t6 = editorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isEditorSelected ? "bg-[#0d99ff] text-white opacity-100" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                    className: "w-2.5 h-2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                    lineNumber: 149,
                    columnNumber: 325
                }, this),
                " ",
                isEditorSelected ? "Editing Product" : "Edit Product"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 149,
            columnNumber: 31
        }, this);
        $[18] = editorInteractive;
        $[19] = isEditorSelected;
        $[20] = t6;
    } else {
        t6 = $[20];
    }
    let t7;
    if ($[21] !== discountPct || $[22] !== flagLabel || $[23] !== showDiscountBadge) {
        t7 = flagLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: `absolute top-2 left-2 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full transition-colors shadow-xs tracking-wide ${discountPct > 0 && showDiscountBadge ? "gb-flag-discount" : "gb-flag-label"}`,
            children: discountPct > 0 && showDiscountBadge ? `${discountPct}% OFF` : flagLabel
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 158,
            columnNumber: 22
        }, this) : null;
        $[21] = discountPct;
        $[22] = flagLabel;
        $[23] = showDiscountBadge;
        $[24] = t7;
    } else {
        t7 = $[24];
    }
    let t8;
    if ($[25] !== discountPct) {
        t8 = discountPct > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute top-2 right-2 text-[10px] font-extrabold bg-white/95 text-[#b84e0a] border border-[#FFD9BD] px-2 py-0.5 rounded-full shadow-xs",
            children: [
                "-",
                discountPct,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 168,
            columnNumber: 28
        }, this) : null;
        $[25] = discountPct;
        $[26] = t8;
    } else {
        t8 = $[26];
    }
    let t9;
    if ($[27] !== product.id || $[28] !== toggleWishlist) {
        t9 = ({
            "ProductCard[<button>.onClick]": ()=>toggleWishlist(product.id)
        })["ProductCard[<button>.onClick]"];
        $[27] = product.id;
        $[28] = toggleWishlist;
        $[29] = t9;
    } else {
        t9 = $[29];
    }
    const t10 = `absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${isWishlisted ? "bg-[#ff3f33] text-white scale-105" : "bg-white/95 text-[#5a5550] hover:bg-[#1e1e1e] hover:text-[#ff9149]"}`;
    const t11 = isWishlisted ? "currentColor" : "none";
    let t12;
    if ($[30] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: "w-3.5 h-3.5",
            fill: t11
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 189,
            columnNumber: 11
        }, this);
        $[30] = t11;
        $[31] = t12;
    } else {
        t12 = $[31];
    }
    let t13;
    if ($[32] !== t10 || $[33] !== t12 || $[34] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t9,
            "aria-label": "Toggle wishlist",
            className: t10,
            children: t12
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[32] = t10;
        $[33] = t12;
        $[34] = t9;
        $[35] = t13;
    } else {
        t13 = $[35];
    }
    let t14;
    if ($[36] !== product.flashSaleEndsAt || $[37] !== product.isFlashSale) {
        t14 = product.isFlashSale && product.flashSaleEndsAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-card-countdown absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full shadow-xs",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                endsAt: product.flashSaleEndsAt,
                compact: true
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 207,
                columnNumber: 174
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 207,
            columnNumber: 60
        }, this) : null;
        $[36] = product.flashSaleEndsAt;
        $[37] = product.isFlashSale;
        $[38] = t14;
    } else {
        t14 = $[38];
    }
    const t15 = "pt-3.5 flex flex-col flex-1 justify-between gap-2.5";
    const t16 = `/products/${product.slug}`;
    let t17;
    if ($[39] !== product.name || $[40] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t16,
            className: "block text-[14px] sm:text-[15px] font-bold text-[#1e1e1e] leading-[1.35] line-clamp-2 min-h-[40px] hover:text-[#b84e0a] transition-colors",
            children: product.name
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 218,
            columnNumber: 11
        }, this);
        $[39] = product.name;
        $[40] = t16;
        $[41] = t17;
    } else {
        t17 = $[41];
    }
    const t18 = variants.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-2 flex items-center gap-1.5 flex-wrap",
        children: variants.slice(0, 4).map({
            "ProductCard[(anonymous)()]": (v_0, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    title: [
                        v_0.colorName,
                        v_0.sizeName
                    ].filter(Boolean).join(" - "),
                    onClick: {
                        "ProductCard[(anonymous)() > <button>.onClick]": ()=>setSelectedColorIdx(idx)
                    }["ProductCard[(anonymous)() > <button>.onClick]"],
                    className: `text-[10.5px] px-2 py-0.5 rounded-full border font-bold transition-all inline-flex items-center gap-1 ${idx === selectedColorIdx ? "border-[#ff9149] bg-[#FFF4EB] text-[#b84e0a]" : "border-[#e8ddd2] text-[#5a5550] hover:border-[#ff9149]"}`,
                    children: [
                        v_0.colorHex ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "w-2.5 h-2.5 rounded-full border border-black/15 inline-block shrink-0",
                            style: {
                                backgroundColor: v_0.colorHex
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 228,
                            columnNumber: 327
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: v_0.sizeName || v_0.colorName || `#${idx + 1}`
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 230,
                            columnNumber: 22
                        }, this)
                    ]
                }, v_0.id, true, {
                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                    lineNumber: 226,
                    columnNumber: 51
                }, this)
        }["ProductCard[(anonymous)()]"])
    }, void 0, false, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 225,
        columnNumber: 37
    }, this) : null;
    let t19;
    if ($[42] !== displayPrice) {
        t19 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(displayPrice);
        $[42] = displayPrice;
        $[43] = t19;
    } else {
        t19 = $[43];
    }
    let t20;
    if ($[44] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[17px] font-extrabold text-[#1e1e1e]",
            children: t19
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 242,
            columnNumber: 11
        }, this);
        $[44] = t19;
        $[45] = t20;
    } else {
        t20 = $[45];
    }
    let t21;
    if ($[46] !== displayRegular || $[47] !== hasDiscount) {
        t21 = hasDiscount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-[12.5px] text-[#8c8279] line-through",
            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(displayRegular)
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 250,
            columnNumber: 25
        }, this) : null;
        $[46] = displayRegular;
        $[47] = hasDiscount;
        $[48] = t21;
    } else {
        t21 = $[48];
    }
    let t22;
    if ($[49] !== t20 || $[50] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 flex items-baseline gap-2 flex-wrap",
            children: [
                t20,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 259,
            columnNumber: 11
        }, this);
        $[49] = t20;
        $[50] = t21;
        $[51] = t22;
    } else {
        t22 = $[51];
    }
    let t23;
    if ($[52] !== t17 || $[53] !== t18 || $[54] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t17,
                t18,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 268,
            columnNumber: 11
        }, this);
        $[52] = t17;
        $[53] = t18;
        $[54] = t22;
        $[55] = t23;
    } else {
        t23 = $[55];
    }
    const t24 = displayStock <= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: true,
        className: "w-full h-[38px] sm:h-[42px] text-xs font-bold rounded-xl border border-[#e8ddd2] bg-[#f7efe6] text-[#8c8279] cursor-not-allowed",
        children: "Currently Sold Out"
    }, void 0, false, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 276,
        columnNumber: 35
    }, this) : qtyInCart > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: {
                    "ProductCard[<button>.onClick]": ()=>updateCartQty(cartKey, qtyInCart - 1)
                }["ProductCard[<button>.onClick]"],
                className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                "aria-label": "Decrease quantity",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                    lineNumber: 278,
                    columnNumber: 227
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 276,
                columnNumber: 404
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[14px] font-extrabold text-[#1e1e1e] select-none",
                children: qtyInCart
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 278,
                columnNumber: 265
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: {
                    "ProductCard[<button>.onClick]": ()=>updateCartQty(cartKey, qtyInCart + 1)
                }["ProductCard[<button>.onClick]"],
                className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                "aria-label": "Increase quantity",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                    className: "w-4 h-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                    lineNumber: 280,
                    columnNumber: 227
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 278,
                columnNumber: 355
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 276,
        columnNumber: 259
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: {
            "ProductCard[<button>.onClick]": ()=>addToCart(productToCart, 1, variantKey, variantLabel)
        }["ProductCard[<button>.onClick]"],
        className: "w-full h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] text-white hover:bg-[var(--primary-color)] hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                className: "w-3.5 h-3.5 hidden sm:inline"
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 282,
                columnNumber: 279
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: ctaLabel
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 282,
                columnNumber: 336
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 280,
        columnNumber: 273
    }, this);
    let t25;
    if ($[56] !== t23 || $[57] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t15,
            children: [
                t23,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/ProductCard.tsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[56] = t23;
        $[57] = t24;
        $[58] = t25;
    } else {
        t25 = $[58];
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClickCapture: t5,
        className: `${cardVariantClass} flex flex-col justify-between h-full group relative ${editorInteractive ? `cursor-pointer ${isEditorSelected ? "ring-2 ring-[#0d99ff] border-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80"}` : ""}`,
        children: [
            t6,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-square bg-[#FDF6EE] overflow-hidden rounded-xl border border-[#f2e8dc]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: `/products/${product.slug}`,
                        className: "block w-full h-full",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: displayImage,
                            alt: product.name,
                            loading: "lazy",
                            className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 292,
                            columnNumber: 451
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 292,
                        columnNumber: 378
                    }, this),
                    t7,
                    t8,
                    t13,
                    t14,
                    displayStock <= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-[#1e1e1e]/55 backdrop-blur-[1px] flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "bg-white text-[#1e1e1e] font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wide shadow",
                            children: "Out of Stock"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 292,
                            columnNumber: 764
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 292,
                        columnNumber: 661
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 292,
                columnNumber: 274
            }, this),
            t25
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 292,
        columnNumber: 10
    }, this);
}
_s(ProductCard, "U5LHSFtN/QiJsN980jGPCezXIF0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = ProductCard;
function _ProductCardUseEffectSetIntervalSetShowDiscountBadge(v) {
    return !v;
}
var _c;
__turbopack_context__.k.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_0f3u0ju-z_bwl._.js.map