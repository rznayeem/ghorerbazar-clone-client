(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/collections/CollectionFilterContext.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CollectionFilterProvider",
    ()=>CollectionFilterProvider,
    "DEFAULT_MAX_PRICE",
    ()=>DEFAULT_MAX_PRICE,
    "QUICK_FLAG_OPTIONS",
    ()=>QUICK_FLAG_OPTIONS,
    "useCollectionFilters",
    ()=>useCollectionFilters
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const DEFAULT_MAX_PRICE = 5000;
const QUICK_FLAG_OPTIONS = [
    {
        key: "",
        label: "All"
    },
    {
        key: "best-selling",
        label: "Best Selling"
    },
    {
        key: "offered",
        label: "Offers"
    },
    {
        key: "flash-sale",
        label: "Flash Sale"
    },
    {
        key: "organic",
        label: "Organic"
    },
    {
        key: "new-arrival",
        label: "New Arrivals"
    },
    {
        key: "combo",
        label: "Combo Packs"
    }
];
const CollectionFilterContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function parseNumberParam(raw, fallback, min, max) {
    if (!raw) return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
}
function CollectionFilterProvider(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(85);
    if ($[0] !== "bfd2f5ad597128c051e1471df94b67b19bbbc4adda645f1dd1dd1bc1b5cb5b66") {
        for(let $i = 0; $i < 85; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bfd2f5ad597128c051e1471df94b67b19bbbc4adda645f1dd1dd1bc1b5cb5b66";
    }
    const { children } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const prevPathRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(pathname);
    let t1;
    if ($[1] !== searchParams) {
        t1 = ({
            "CollectionFilterProvider[useState()]": ()=>searchParams.get("flag") || ""
        })["CollectionFilterProvider[useState()]"];
        $[1] = searchParams;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [flag, setFlagState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    if ($[3] !== searchParams) {
        t2 = ({
            "CollectionFilterProvider[useState()]": ()=>searchParams.get("sort") || "featured"
        })["CollectionFilterProvider[useState()]"];
        $[3] = searchParams;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const [sort, setSortState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    let t3;
    if ($[5] !== searchParams) {
        t3 = ({
            "CollectionFilterProvider[useState()]": ()=>parseNumberParam(searchParams.get("min"), 0, 0, DEFAULT_MAX_PRICE - 100)
        })["CollectionFilterProvider[useState()]"];
        $[5] = searchParams;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const [minPrice, setMinPriceState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t3);
    let t4;
    if ($[7] !== searchParams) {
        t4 = ({
            "CollectionFilterProvider[useState()]": ()=>parseNumberParam(searchParams.get("max"), DEFAULT_MAX_PRICE, 100, DEFAULT_MAX_PRICE)
        })["CollectionFilterProvider[useState()]"];
        $[7] = searchParams;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const [maxPrice, setMaxPriceState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t4);
    let t5;
    if ($[9] !== searchParams) {
        t5 = ({
            "CollectionFilterProvider[useState()]": ()=>searchParams.get("inStock") === "1"
        })["CollectionFilterProvider[useState()]"];
        $[9] = searchParams;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const [inStockOnly, setInStockOnlyState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t5);
    let t6;
    if ($[11] !== searchParams) {
        t6 = ({
            "CollectionFilterProvider[useState()]": ()=>searchParams.get("sale") === "1"
        })["CollectionFilterProvider[useState()]"];
        $[11] = searchParams;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    const [onSaleOnly, setOnSaleOnlyState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t6);
    let t7;
    if ($[13] !== searchParams) {
        t7 = ({
            "CollectionFilterProvider[useState()]": ()=>searchParams.get("q") || ""
        })["CollectionFilterProvider[useState()]"];
        $[13] = searchParams;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    const [searchQuery, setSearchQueryState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t7);
    let t8;
    if ($[15] !== searchParams) {
        t8 = ({
            "CollectionFilterProvider[useState()]": ()=>parseNumberParam(searchParams.get("page"), 1, 1, 999)
        })["CollectionFilterProvider[useState()]"];
        $[15] = searchParams;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    const [page, setPageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t8);
    const [pageSize, setPageSizeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(16);
    const [gridCols, setGridCols] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(4);
    const [mobileFilterOpen, setMobileFilterOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t9;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = {
            shown: 0,
            total: 0,
            collectionTitle: "Collections",
            slug: "all"
        };
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    const [resultMeta, setResultMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t9);
    let t10;
    let t11;
    if ($[18] !== pathname || $[19] !== searchParams) {
        t10 = ({
            "CollectionFilterProvider[useEffect()]": ()=>{
                if (prevPathRef.current !== pathname) {
                    prevPathRef.current = pathname;
                    setPageState(1);
                    setSearchQueryState("");
                    const nextFlag = searchParams.get("flag") || "";
                    setFlagState(nextFlag);
                }
            }
        })["CollectionFilterProvider[useEffect()]"];
        t11 = [
            pathname,
            searchParams
        ];
        $[18] = pathname;
        $[19] = searchParams;
        $[20] = t10;
        $[21] = t11;
    } else {
        t10 = $[20];
        t11 = $[21];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t10, t11);
    let t12;
    let t13;
    if ($[22] !== flag || $[23] !== inStockOnly || $[24] !== maxPrice || $[25] !== minPrice || $[26] !== onSaleOnly || $[27] !== page || $[28] !== pathname || $[29] !== searchQuery || $[30] !== sort) {
        t12 = ({
            "CollectionFilterProvider[useEffect()]": ()=>{
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                const params = new URLSearchParams();
                if (flag) {
                    params.set("flag", flag);
                }
                if (sort !== "featured") {
                    params.set("sort", sort);
                }
                if (minPrice > 0) {
                    params.set("min", String(minPrice));
                }
                if (maxPrice < DEFAULT_MAX_PRICE) {
                    params.set("max", String(maxPrice));
                }
                if (inStockOnly) {
                    params.set("inStock", "1");
                }
                if (onSaleOnly) {
                    params.set("sale", "1");
                }
                if (searchQuery.trim()) {
                    params.set("q", searchQuery.trim());
                }
                if (page > 1) {
                    params.set("page", String(page));
                }
                const qs = params.toString();
                const nextUrl = qs ? `${pathname}?${qs}` : pathname;
                const currentUrl = `${window.location.pathname}${window.location.search}`;
                if (nextUrl !== currentUrl) {
                    window.history.replaceState(window.history.state, "", nextUrl);
                }
            }
        })["CollectionFilterProvider[useEffect()]"];
        t13 = [
            pathname,
            flag,
            sort,
            minPrice,
            maxPrice,
            inStockOnly,
            onSaleOnly,
            searchQuery,
            page
        ];
        $[22] = flag;
        $[23] = inStockOnly;
        $[24] = maxPrice;
        $[25] = minPrice;
        $[26] = onSaleOnly;
        $[27] = page;
        $[28] = pathname;
        $[29] = searchQuery;
        $[30] = sort;
        $[31] = t12;
        $[32] = t13;
    } else {
        t12 = $[31];
        t13 = $[32];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t12, t13);
    let t14;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = ({
            "CollectionFilterProvider[setFlag]": (v)=>{
                setFlagState(v);
                setPageState(1);
            }
        })["CollectionFilterProvider[setFlag]"];
        $[33] = t14;
    } else {
        t14 = $[33];
    }
    const setFlag = t14;
    let t15;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = ({
            "CollectionFilterProvider[setSort]": (v_0)=>{
                setSortState(v_0);
                setPageState(1);
            }
        })["CollectionFilterProvider[setSort]"];
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    const setSort = t15;
    let t16;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = ({
            "CollectionFilterProvider[setPriceRange]": (min, max)=>{
                setMinPriceState(min);
                setMaxPriceState(max);
                setPageState(1);
            }
        })["CollectionFilterProvider[setPriceRange]"];
        $[35] = t16;
    } else {
        t16 = $[35];
    }
    const setPriceRange = t16;
    let t17;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "CollectionFilterProvider[setInStockOnly]": (v_1)=>{
                setInStockOnlyState(v_1);
                setPageState(1);
            }
        })["CollectionFilterProvider[setInStockOnly]"];
        $[36] = t17;
    } else {
        t17 = $[36];
    }
    const setInStockOnly = t17;
    let t18;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = ({
            "CollectionFilterProvider[setOnSaleOnly]": (v_2)=>{
                setOnSaleOnlyState(v_2);
                setPageState(1);
            }
        })["CollectionFilterProvider[setOnSaleOnly]"];
        $[37] = t18;
    } else {
        t18 = $[37];
    }
    const setOnSaleOnly = t18;
    let t19;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = ({
            "CollectionFilterProvider[setSearchQuery]": (v_3)=>{
                setSearchQueryState(v_3);
                setPageState(1);
            }
        })["CollectionFilterProvider[setSearchQuery]"];
        $[38] = t19;
    } else {
        t19 = $[38];
    }
    const setSearchQuery = t19;
    let t20;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = ({
            "CollectionFilterProvider[setPage]": (p)=>{
                setPageState(Math.max(1, p));
            }
        })["CollectionFilterProvider[setPage]"];
        $[39] = t20;
    } else {
        t20 = $[39];
    }
    const setPage = t20;
    let t21;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = ({
            "CollectionFilterProvider[setPageSize]": (size)=>{
                setPageSizeState(size);
                setPageState(1);
            }
        })["CollectionFilterProvider[setPageSize]"];
        $[40] = t21;
    } else {
        t21 = $[40];
    }
    const setPageSize = t21;
    let t22;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = ({
            "CollectionFilterProvider[resetFilters]": ()=>{
                setFlagState("");
                setSortState("featured");
                setMinPriceState(0);
                setMaxPriceState(DEFAULT_MAX_PRICE);
                setInStockOnlyState(false);
                setOnSaleOnlyState(false);
                setSearchQueryState("");
                setPageState(1);
            }
        })["CollectionFilterProvider[resetFilters]"];
        $[41] = t22;
    } else {
        t22 = $[41];
    }
    const resetFilters = t22;
    let chips;
    if ($[42] !== flag || $[43] !== inStockOnly || $[44] !== maxPrice || $[45] !== minPrice || $[46] !== onSaleOnly || $[47] !== searchQuery) {
        chips = [];
        if (flag) {
            let t23;
            if ($[49] !== flag) {
                t23 = QUICK_FLAG_OPTIONS.find({
                    "CollectionFilterProvider[QUICK_FLAG_OPTIONS.find()]": (f)=>f.key === flag
                }["CollectionFilterProvider[QUICK_FLAG_OPTIONS.find()]"])?.label || flag;
                $[49] = flag;
                $[50] = t23;
            } else {
                t23 = $[50];
            }
            const label = t23;
            let t24;
            if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
                t24 = ()=>setFlag("");
                $[51] = t24;
            } else {
                t24 = $[51];
            }
            let t25;
            if ($[52] !== label) {
                t25 = {
                    key: "flag",
                    label,
                    onRemove: t24
                };
                $[52] = label;
                $[53] = t25;
            } else {
                t25 = $[53];
            }
            chips.push(t25);
        }
        if (minPrice > 0 || maxPrice < DEFAULT_MAX_PRICE) {
            let t23;
            if ($[54] !== maxPrice) {
                t23 = maxPrice >= DEFAULT_MAX_PRICE ? "\u09F35,000+" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(maxPrice);
                $[54] = maxPrice;
                $[55] = t23;
            } else {
                t23 = $[55];
            }
            const maxText = t23;
            let t24;
            if ($[56] !== minPrice) {
                t24 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(minPrice);
                $[56] = minPrice;
                $[57] = t24;
            } else {
                t24 = $[57];
            }
            const t25 = `Price: ${t24} – ${maxText}`;
            let t26;
            if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
                t26 = ()=>setPriceRange(0, DEFAULT_MAX_PRICE);
                $[58] = t26;
            } else {
                t26 = $[58];
            }
            let t27;
            if ($[59] !== t25) {
                t27 = {
                    key: "price",
                    label: t25,
                    onRemove: t26
                };
                $[59] = t25;
                $[60] = t27;
            } else {
                t27 = $[60];
            }
            chips.push(t27);
        }
        if (inStockOnly) {
            let t23;
            if ($[61] === Symbol.for("react.memo_cache_sentinel")) {
                t23 = {
                    key: "inStock",
                    label: "In Stock Only",
                    onRemove: ()=>setInStockOnly(false)
                };
                $[61] = t23;
            } else {
                t23 = $[61];
            }
            chips.push(t23);
        }
        if (onSaleOnly) {
            let t23;
            if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
                t23 = {
                    key: "onSale",
                    label: "On Sale",
                    onRemove: ()=>setOnSaleOnly(false)
                };
                $[62] = t23;
            } else {
                t23 = $[62];
            }
            chips.push(t23);
        }
        if (searchQuery.trim()) {
            let t23;
            if ($[63] !== searchQuery) {
                t23 = searchQuery.trim();
                $[63] = searchQuery;
                $[64] = t23;
            } else {
                t23 = $[64];
            }
            const t24 = `Search: "${t23}"`;
            let t25;
            if ($[65] === Symbol.for("react.memo_cache_sentinel")) {
                t25 = ()=>setSearchQuery("");
                $[65] = t25;
            } else {
                t25 = $[65];
            }
            let t26;
            if ($[66] !== t24) {
                t26 = {
                    key: "search",
                    label: t24,
                    onRemove: t25
                };
                $[66] = t24;
                $[67] = t26;
            } else {
                t26 = $[67];
            }
            chips.push(t26);
        }
        $[42] = flag;
        $[43] = inStockOnly;
        $[44] = maxPrice;
        $[45] = minPrice;
        $[46] = onSaleOnly;
        $[47] = searchQuery;
        $[48] = chips;
    } else {
        chips = $[48];
    }
    const activeChips = chips;
    let t23;
    if ($[68] !== activeChips || $[69] !== flag || $[70] !== gridCols || $[71] !== inStockOnly || $[72] !== maxPrice || $[73] !== minPrice || $[74] !== mobileFilterOpen || $[75] !== onSaleOnly || $[76] !== page || $[77] !== pageSize || $[78] !== resultMeta || $[79] !== searchQuery || $[80] !== sort) {
        t23 = {
            flag,
            sort,
            minPrice,
            maxPrice,
            inStockOnly,
            onSaleOnly,
            searchQuery,
            page,
            pageSize,
            gridCols,
            mobileFilterOpen,
            resultMeta,
            activeFilterCount: activeChips.length,
            activeChips,
            setFlag,
            setSort,
            setPriceRange,
            setInStockOnly,
            setOnSaleOnly,
            setSearchQuery,
            setPage,
            setPageSize,
            setGridCols,
            setMobileFilterOpen,
            setResultMeta,
            resetFilters
        };
        $[68] = activeChips;
        $[69] = flag;
        $[70] = gridCols;
        $[71] = inStockOnly;
        $[72] = maxPrice;
        $[73] = minPrice;
        $[74] = mobileFilterOpen;
        $[75] = onSaleOnly;
        $[76] = page;
        $[77] = pageSize;
        $[78] = resultMeta;
        $[79] = searchQuery;
        $[80] = sort;
        $[81] = t23;
    } else {
        t23 = $[81];
    }
    const value = t23;
    let t24;
    if ($[82] !== children || $[83] !== value) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CollectionFilterContext.Provider, {
            value: value,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionFilterContext.tsx",
            lineNumber: 600,
            columnNumber: 11
        }, this);
        $[82] = children;
        $[83] = value;
        $[84] = t24;
    } else {
        t24 = $[84];
    }
    return t24;
}
_s(CollectionFilterProvider, "n01i9JdAQ+4SRq7bCbsU4npQtBs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = CollectionFilterProvider;
function useCollectionFilters() {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(1);
    if ($[0] !== "bfd2f5ad597128c051e1471df94b67b19bbbc4adda645f1dd1dd1bc1b5cb5b66") {
        for(let $i = 0; $i < 1; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bfd2f5ad597128c051e1471df94b67b19bbbc4adda645f1dd1dd1bc1b5cb5b66";
    }
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CollectionFilterContext);
    if (!ctx) {
        throw new Error("useCollectionFilters must be used inside CollectionFilterProvider");
    }
    return ctx;
}
_s1(useCollectionFilters, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "CollectionFilterProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/collections/CollectionLayoutShell.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CollectionLayoutShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/sheet.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/collections/CollectionFilterContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/collections/CollectionSidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/collections/CollectionToolbar.tsx [app-client] (ecmascript)");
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
;
function CollectionLayoutFrame(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(32);
    if ($[0] !== "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83") {
        for(let $i = 0; $i < 32; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83";
    }
    const { categories, children } = t0;
    const { mobileFilterOpen, setMobileFilterOpen, resultMeta } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"])();
    let t1;
    let t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/",
            className: "hover:text-[var(--primary-color)]",
            children: "Home"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 34,
            columnNumber: 10
        }, this);
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "/"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 35,
            columnNumber: 10
        }, this);
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/collections/all",
            prefetch: true,
            className: "hover:text-[var(--primary-color)]",
            children: "Collections"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[1] = t1;
        $[2] = t2;
        $[3] = t3;
    } else {
        t1 = $[1];
        t2 = $[2];
        t3 = $[3];
    }
    let t4;
    if ($[4] !== resultMeta.collectionTitle || $[5] !== resultMeta.slug) {
        t4 = resultMeta.slug !== "all" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "/"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 47,
                    columnNumber: 40
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-semibold text-[#1e1e1e]",
                    children: resultMeta.collectionTitle
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 47,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 47,
            columnNumber: 38
        }, this) : null;
        $[4] = resultMeta.collectionTitle;
        $[5] = resultMeta.slug;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Breadcrumb",
            className: "text-xs text-[#78716c] flex items-center gap-1.5 mb-5",
            children: [
                t1,
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 56,
            columnNumber: 10
        }, this);
        $[7] = t4;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 font-bold text-sm text-[#1e1e1e] pb-3 mb-4 border-b border-[#f3ece4]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                    className: "w-4 h-4 text-[var(--primary-color)]"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 64,
                    columnNumber: 120
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Filter & Browse"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 64,
                    columnNumber: 178
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== categories) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "hidden lg:block bg-white border border-[#ede2d6] rounded-2xl p-5 sticky top-28 shadow-xs",
            children: [
                t6,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    categories: categories
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 71,
                    columnNumber: 122
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 71,
            columnNumber: 10
        }, this);
        $[10] = categories;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    let t8;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] !== children) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "min-w-0",
            children: [
                t8,
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 86,
            columnNumber: 10
        }, this);
        $[13] = children;
        $[14] = t9;
    } else {
        t9 = $[14];
    }
    let t10;
    if ($[15] !== t7 || $[16] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 lg:grid-cols-[272px_1fr] gap-6 items-start",
            children: [
                t7,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 94,
            columnNumber: 11
        }, this);
        $[15] = t7;
        $[16] = t9;
        $[17] = t10;
    } else {
        t10 = $[17];
    }
    let t11;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "px-5 py-4 bg-[#1e1e1e] text-white flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                    className: "w-4 h-4 text-[#ff9149]"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 103,
                    columnNumber: 86
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetTitle"], {
                    className: "text-sm font-bold text-white",
                    children: "Filter & Browse"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 103,
                    columnNumber: 131
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    let t12;
    if ($[19] !== setMobileFilterOpen) {
        t12 = ({
            "CollectionLayoutFrame[<CollectionSidebar>.onNavigate]": ()=>setMobileFilterOpen(false)
        })["CollectionLayoutFrame[<CollectionSidebar>.onNavigate]"];
        $[19] = setMobileFilterOpen;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    let t13;
    if ($[21] !== categories || $[22] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetContent"], {
            side: "left",
            className: "p-0 lg:hidden",
            children: [
                t11,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto p-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        categories: categories,
                        onNavigate: t12
                    }, void 0, false, {
                        fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                        lineNumber: 120,
                        columnNumber: 112
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                    lineNumber: 120,
                    columnNumber: 68
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[21] = categories;
        $[22] = t12;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    let t14;
    if ($[24] !== mobileFilterOpen || $[25] !== setMobileFilterOpen || $[26] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sheet"], {
            open: mobileFilterOpen,
            onOpenChange: setMobileFilterOpen,
            children: t13
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 129,
            columnNumber: 11
        }, this);
        $[24] = mobileFilterOpen;
        $[25] = setMobileFilterOpen;
        $[26] = t13;
        $[27] = t14;
    } else {
        t14 = $[27];
    }
    let t15;
    if ($[28] !== t10 || $[29] !== t14 || $[30] !== t5) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: "collection-grid-top",
            className: "gb-container py-6",
            children: [
                t5,
                t10,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 139,
            columnNumber: 11
        }, this);
        $[28] = t10;
        $[29] = t14;
        $[30] = t5;
        $[31] = t15;
    } else {
        t15 = $[31];
    }
    return t15;
}
_s(CollectionLayoutFrame, "ZLqZYoOEojP2XA3TaesOEH7CiLQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"]
    ];
});
_c = CollectionLayoutFrame;
function CollectionShellFallback(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83";
    }
    const { children } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
            className: "hidden lg:block h-[540px] rounded-2xl"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 162,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
            className: "h-14 w-full rounded-2xl"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 169,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== children) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-container py-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-[272px_1fr] gap-6",
                children: [
                    t1,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-5",
                        children: [
                            t2,
                            children
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                        lineNumber: 176,
                        columnNumber: 114
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                lineNumber: 176,
                columnNumber: 45
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 176,
            columnNumber: 10
        }, this);
        $[3] = children;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    return t3;
}
_c1 = CollectionShellFallback;
function CollectionLayoutShell(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "77b5f6e9465834c02918d66930e9cf83459e6df83acd20b9dcc2be88e9118b83";
    }
    const { categories, children } = t0;
    let t1;
    if ($[1] !== children) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CollectionShellFallback, {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 198,
            columnNumber: 10
        }, this);
        $[1] = children;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== categories || $[4] !== children) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollectionFilterProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CollectionLayoutFrame, {
                categories: categories,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
                lineNumber: 206,
                columnNumber: 36
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 206,
            columnNumber: 10
        }, this);
        $[3] = categories;
        $[4] = children;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== t1 || $[7] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionLayoutShell.tsx",
            lineNumber: 215,
            columnNumber: 10
        }, this);
        $[6] = t1;
        $[7] = t2;
        $[8] = t3;
    } else {
        t3 = $[8];
    }
    return t3;
}
_c2 = CollectionLayoutShell;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "CollectionLayoutFrame");
__turbopack_context__.k.register(_c1, "CollectionShellFallback");
__turbopack_context__.k.register(_c2, "CollectionLayoutShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/collections/CollectionSidebar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CollectionSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.js [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.js [app-client] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/tag.js [app-client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/separator.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/collections/CollectionFilterContext.tsx [app-client] (ecmascript)");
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
;
;
const PRICE_PRESETS = [
    {
        label: "Under ৳500",
        min: 0,
        max: 500
    },
    {
        label: "৳500 – ৳1,500",
        min: 500,
        max: 1500
    },
    {
        label: "৳1,500 – ৳3,000",
        min: 1500,
        max: 3000
    },
    {
        label: "৳3,000+",
        min: 3000,
        max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MAX_PRICE"]
    }
];
function CollectionSidebar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(107);
    if ($[0] !== "c4b3f9b29d0a5eb27e55fe7c606b5a20a56a8290e3b8103a4159a0a3e14b2622") {
        for(let $i = 0; $i < 107; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c4b3f9b29d0a5eb27e55fe7c606b5a20a56a8290e3b8103a4159a0a3e14b2622";
    }
    const { categories, onNavigate } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { flag, minPrice, maxPrice, inStockOnly, onSaleOnly, activeFilterCount, setFlag, setPriceRange, setInStockOnly, setOnSaleOnly, resetFilters } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"])();
    let t1;
    if ($[1] !== pathname) {
        t1 = pathname.startsWith("/collections/") ? decodeURIComponent(pathname.replace("/collections/", "").split("/")[0] || "all") : "all";
        $[1] = pathname;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const activeSlug = t1;
    const topCategories = categories.filter(_CollectionSidebarCategoriesFilter);
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {};
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const [expandedMap, setExpandedMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    let t3;
    if ($[4] !== activeSlug || $[5] !== expandedMap) {
        t3 = ({
            "CollectionSidebar[isParentExpanded]": (cat)=>{
                if (expandedMap[cat.id] !== undefined) {
                    return expandedMap[cat.id];
                }
                if (cat.slug === activeSlug) {
                    return true;
                }
                return Boolean(cat.children?.some({
                    "CollectionSidebar[isParentExpanded > (anonymous)()]": (sub)=>sub.slug === activeSlug
                }["CollectionSidebar[isParentExpanded > (anonymous)()]"]));
            }
        })["CollectionSidebar[isParentExpanded]"];
        $[4] = activeSlug;
        $[5] = expandedMap;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const isParentExpanded = t3;
    const t4 = "space-y-5";
    let t5;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-[11px] font-extrabold uppercase tracking-wider text-[#78716c] mb-2.5",
            children: "Collections"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 104,
            columnNumber: 10
        }, this);
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    const t6 = "Collection categories";
    const t7 = "space-y-1";
    const t8 = activeSlug === "all" ? "bg-[#1e1e1e] text-white shadow-xs" : "text-[#2a2725] hover:bg-[#fdf6ee] hover:text-[#b84e0a]";
    let t9;
    if ($[8] !== t8) {
        t9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all", t8);
        $[8] = t8;
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    let t10;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                    className: "w-3.5 h-3.5 text-[#ff9149]"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 122,
                    columnNumber: 60
                }, this),
                "All Products"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 122,
            columnNumber: 11
        }, this);
        $[10] = t10;
    } else {
        t10 = $[10];
    }
    let t11;
    if ($[11] !== onNavigate || $[12] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/collections/all",
            prefetch: true,
            onClick: onNavigate,
            className: t9,
            children: t10
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 129,
            columnNumber: 11
        }, this);
        $[11] = onNavigate;
        $[12] = t9;
        $[13] = t11;
    } else {
        t11 = $[13];
    }
    const t12 = activeSlug === "offer-zone" ? "bg-[#fff4eb] text-[#b84e0a] ring-1 ring-[#ffd9bd]" : "text-[#b84e0a] hover:bg-[#fff4eb]";
    let t13;
    if ($[14] !== t12) {
        t13 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all", t12);
        $[14] = t12;
        $[15] = t13;
    } else {
        t13 = $[15];
    }
    let t14;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                    className: "w-3.5 h-3.5 text-[#ff9149] fill-current"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 147,
                    columnNumber: 60
                }, this),
                "Offer Zone & Deals"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[16] = t14;
    } else {
        t14 = $[16];
    }
    let t15;
    if ($[17] !== onNavigate || $[18] !== t13) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/collections/offer-zone",
            prefetch: true,
            onClick: onNavigate,
            className: t13,
            children: t14
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[17] = onNavigate;
        $[18] = t13;
        $[19] = t15;
    } else {
        t15 = $[19];
    }
    const t16 = activeSlug === "organic-certified" ? "bg-emerald-50 text-[#168755] ring-1 ring-emerald-200" : "text-[#168755] hover:bg-emerald-50/70";
    let t17;
    if ($[20] !== t16) {
        t17 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all", t16);
        $[20] = t16;
        $[21] = t17;
    } else {
        t17 = $[21];
    }
    let t18;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 172,
                    columnNumber: 60
                }, this),
                "Organic Certified"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 172,
            columnNumber: 11
        }, this);
        $[22] = t18;
    } else {
        t18 = $[22];
    }
    let t19;
    if ($[23] !== onNavigate || $[24] !== t17) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/collections/organic-certified",
            prefetch: true,
            onClick: onNavigate,
            className: t17,
            children: t18
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        $[23] = onNavigate;
        $[24] = t17;
        $[25] = t19;
    } else {
        t19 = $[25];
    }
    const t20 = "pt-1.5 space-y-0.5 max-h-[300px] overflow-y-auto pr-1";
    let t21;
    if ($[26] !== activeSlug || $[27] !== isParentExpanded || $[28] !== onNavigate) {
        t21 = ({
            "CollectionSidebar[topCategories.map()]": (cat_0)=>{
                const hasChildren = Boolean(cat_0.children && cat_0.children.length > 0);
                const isActive = activeSlug === cat_0.slug;
                const isOpen = hasChildren && isParentExpanded(cat_0);
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/collections/${cat_0.slug}`,
                                    prefetch: true,
                                    onClick: onNavigate,
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex-1 min-w-0 flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-all", isActive ? "bg-[#fff4eb] text-[#b84e0a] font-extrabold ring-1 ring-[#ffd9bd]" : "text-[#5a5550] hover:bg-[#fdf6ee] hover:text-[#1e1e1e]"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "truncate",
                                            children: cat_0.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                            lineNumber: 194,
                                            columnNumber: 421
                                        }, this),
                                        cat_0._count?.products ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-[10.5px] font-bold ml-1.5 shrink-0", isActive ? "text-[#b84e0a]" : "text-[#8c8279]"),
                                            children: cat_0._count.products
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                            lineNumber: 194,
                                            columnNumber: 493
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                    lineNumber: 194,
                                    columnNumber: 77
                                }, this),
                                hasChildren ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: {
                                        "CollectionSidebar[topCategories.map() > <button>.onClick]": ()=>setExpandedMap({
                                                "CollectionSidebar[topCategories.map() > <button>.onClick > setExpandedMap()]": (prev)=>({
                                                        ...prev,
                                                        [cat_0.id]: !isOpen
                                                    })
                                            }["CollectionSidebar[topCategories.map() > <button>.onClick > setExpandedMap()]"])
                                    }["CollectionSidebar[topCategories.map() > <button>.onClick]"],
                                    "aria-label": `Toggle ${cat_0.name} subcategories`,
                                    className: "p-1.5 rounded-lg text-[#8c8279] hover:text-[#1e1e1e] hover:bg-[#fdf6ee]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-3.5 h-3.5 transition-transform", isOpen && "rotate-180")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                        lineNumber: 201,
                                        columnNumber: 211
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                    lineNumber: 194,
                                    columnNumber: 665
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                            lineNumber: 194,
                            columnNumber: 36
                        }, this),
                        hasChildren && isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-3 pl-2.5 border-l border-[#ede2d6] mt-0.5 mb-1.5 space-y-0.5",
                            children: cat_0.children.map({
                                "CollectionSidebar[topCategories.map() > cat_0.children.map()]": (sub_0)=>{
                                    const subActive = activeSlug === sub_0.slug;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/collections/${sub_0.slug}`,
                                        prefetch: true,
                                        onClick: onNavigate,
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("block px-2.5 py-1.5 rounded-lg text-[11.5px] transition-colors truncate", subActive ? "bg-[#fff4eb] text-[#b84e0a] font-bold" : "text-[#5a5550] hover:bg-[#fdf6ee] hover:text-[#1e1e1e]"),
                                        children: sub_0.name
                                    }, sub_0.id, false, {
                                        fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                                        lineNumber: 204,
                                        columnNumber: 24
                                    }, this);
                                }
                            }["CollectionSidebar[topCategories.map() > cat_0.children.map()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                            lineNumber: 201,
                            columnNumber: 349
                        }, this) : null
                    ]
                }, cat_0.id, true, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 194,
                    columnNumber: 16
                }, this);
            }
        })["CollectionSidebar[topCategories.map()]"];
        $[26] = activeSlug;
        $[27] = isParentExpanded;
        $[28] = onNavigate;
        $[29] = t21;
    } else {
        t21 = $[29];
    }
    const t22 = topCategories.map(t21);
    let t23;
    if ($[30] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t20,
            children: t22
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 219,
            columnNumber: 11
        }, this);
        $[30] = t22;
        $[31] = t23;
    } else {
        t23 = $[31];
    }
    let t24;
    if ($[32] !== t11 || $[33] !== t15 || $[34] !== t19 || $[35] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": t6,
            className: t7,
            children: [
                t11,
                t15,
                t19,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[32] = t11;
        $[33] = t15;
        $[34] = t19;
        $[35] = t23;
        $[36] = t24;
    } else {
        t24 = $[36];
    }
    let t25;
    if ($[37] !== t24 || $[38] !== t5) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t5,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 238,
            columnNumber: 11
        }, this);
        $[37] = t24;
        $[38] = t5;
        $[39] = t25;
    } else {
        t25 = $[39];
    }
    let t26;
    let t27;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-[11px] font-extrabold uppercase tracking-wider text-[#78716c] mb-2.5",
            children: "Highlight Tags"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[40] = t26;
        $[41] = t27;
    } else {
        t26 = $[40];
        t27 = $[41];
    }
    let t28;
    if ($[42] !== flag || $[43] !== setFlag) {
        t28 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QUICK_FLAG_OPTIONS"].map({
            "CollectionSidebar[QUICK_FLAG_OPTIONS.map()]": (f)=>{
                const active = flag === f.key;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "CollectionSidebar[QUICK_FLAG_OPTIONS.map() > <button>.onClick]": ()=>setFlag(f.key)
                    }["CollectionSidebar[QUICK_FLAG_OPTIONS.map() > <button>.onClick]"],
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-2.5 py-1 rounded-full text-[11.5px] font-bold border transition-all", active ? "bg-[var(--primary-color)] text-white border-transparent shadow-xs" : "bg-white text-[#5a5550] border-[#e8ddd2] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"),
                    children: f.label
                }, f.key, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 261,
                    columnNumber: 16
                }, this);
            }
        }["CollectionSidebar[QUICK_FLAG_OPTIONS.map()]"]);
        $[42] = flag;
        $[43] = setFlag;
        $[44] = t28;
    } else {
        t28 = $[44];
    }
    let t29;
    if ($[45] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t27,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-1.5",
                    children: t28
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 274,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 274,
            columnNumber: 11
        }, this);
        $[45] = t28;
        $[46] = t29;
    } else {
        t29 = $[46];
    }
    let t30;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[47] = t30;
    } else {
        t30 = $[47];
    }
    let t31;
    if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-[11px] font-extrabold uppercase tracking-wider text-[#78716c]",
            children: "Price Range"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 289,
            columnNumber: 11
        }, this);
        $[48] = t31;
    } else {
        t31 = $[48];
    }
    let t32;
    if ($[49] !== minPrice) {
        t32 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(minPrice);
        $[49] = minPrice;
        $[50] = t32;
    } else {
        t32 = $[50];
    }
    let t33;
    if ($[51] !== maxPrice) {
        t33 = maxPrice >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MAX_PRICE"] ? "\u09F35,000+" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(maxPrice);
        $[51] = maxPrice;
        $[52] = t33;
    } else {
        t33 = $[52];
    }
    let t34;
    if ($[53] !== t32 || $[54] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between mb-2",
            children: [
                t31,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs font-extrabold text-[#b84e0a] tabular-nums",
                    children: [
                        t32,
                        " –",
                        " ",
                        t33
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 312,
                    columnNumber: 72
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 312,
            columnNumber: 11
        }, this);
        $[53] = t32;
        $[54] = t33;
        $[55] = t34;
    } else {
        t34 = $[55];
    }
    let t35;
    if ($[56] !== maxPrice || $[57] !== minPrice || $[58] !== setPriceRange) {
        t35 = PRICE_PRESETS.map({
            "CollectionSidebar[PRICE_PRESETS.map()]": (preset)=>{
                const active_0 = minPrice === preset.min && maxPrice === preset.max;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "CollectionSidebar[PRICE_PRESETS.map() > <button>.onClick]": ()=>active_0 ? setPriceRange(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MAX_PRICE"]) : setPriceRange(preset.min, preset.max)
                    }["CollectionSidebar[PRICE_PRESETS.map() > <button>.onClick]"],
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors text-center", active_0 ? "border-[var(--primary-color)] bg-[#fff4eb] text-[#b84e0a] font-bold" : "border-[#ede2d6] bg-[#fdf6ee]/60 text-[#5a5550] hover:border-[#ff9149]"),
                    children: preset.label
                }, preset.label, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 324,
                    columnNumber: 16
                }, this);
            }
        }["CollectionSidebar[PRICE_PRESETS.map()]"]);
        $[56] = maxPrice;
        $[57] = minPrice;
        $[58] = setPriceRange;
        $[59] = t35;
    } else {
        t35 = $[59];
    }
    let t36;
    if ($[60] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 gap-1.5 mb-3",
            children: t35
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 338,
            columnNumber: 11
        }, this);
        $[60] = t35;
        $[61] = t36;
    } else {
        t36 = $[61];
    }
    let t37;
    if ($[62] !== maxPrice || $[63] !== setPriceRange) {
        t37 = ({
            "CollectionSidebar[<input>.onChange]": (e)=>setPriceRange(Math.min(Number(e.target.value), maxPrice - 100), maxPrice)
        })["CollectionSidebar[<input>.onChange]"];
        $[62] = maxPrice;
        $[63] = setPriceRange;
        $[64] = t37;
    } else {
        t37 = $[64];
    }
    let t38;
    if ($[65] !== minPrice || $[66] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "range",
            "aria-label": "Minimum price",
            min: 0,
            max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MAX_PRICE"] - 200,
            step: 100,
            value: minPrice,
            onChange: t37,
            className: "w-full accent-[#ff9149] cursor-pointer"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 357,
            columnNumber: 11
        }, this);
        $[65] = minPrice;
        $[66] = t37;
        $[67] = t38;
    } else {
        t38 = $[67];
    }
    let t39;
    if ($[68] !== minPrice || $[69] !== setPriceRange) {
        t39 = ({
            "CollectionSidebar[<input>.onChange]": (e_0)=>setPriceRange(minPrice, Math.max(Number(e_0.target.value), minPrice + 100))
        })["CollectionSidebar[<input>.onChange]"];
        $[68] = minPrice;
        $[69] = setPriceRange;
        $[70] = t39;
    } else {
        t39 = $[70];
    }
    let t40;
    if ($[71] !== maxPrice || $[72] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "range",
            "aria-label": "Maximum price",
            min: 200,
            max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_MAX_PRICE"],
            step: 100,
            value: maxPrice,
            onChange: t39,
            className: "w-full accent-[#1e1e1e] cursor-pointer"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 377,
            columnNumber: 11
        }, this);
        $[71] = maxPrice;
        $[72] = t39;
        $[73] = t40;
    } else {
        t40 = $[73];
    }
    let t41;
    if ($[74] !== t38 || $[75] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2",
            children: [
                t38,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 386,
            columnNumber: 11
        }, this);
        $[74] = t38;
        $[75] = t40;
        $[76] = t41;
    } else {
        t41 = $[76];
    }
    let t42;
    if ($[77] !== t34 || $[78] !== t36 || $[79] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t34,
                t36,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 395,
            columnNumber: 11
        }, this);
        $[77] = t34;
        $[78] = t36;
        $[79] = t41;
        $[80] = t42;
    } else {
        t42 = $[80];
    }
    let t43;
    if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {}, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 405,
            columnNumber: 11
        }, this);
        $[81] = t43;
    } else {
        t43 = $[81];
    }
    let t44;
    if ($[82] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-[11px] font-extrabold uppercase tracking-wider text-[#78716c]",
            children: "Availability & Savings"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 412,
            columnNumber: 11
        }, this);
        $[82] = t44;
    } else {
        t44 = $[82];
    }
    let t45;
    if ($[83] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "In Stock Only"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 419,
            columnNumber: 11
        }, this);
        $[83] = t45;
    } else {
        t45 = $[83];
    }
    let t46;
    if ($[84] !== setInStockOnly) {
        t46 = ({
            "CollectionSidebar[<input>.onChange]": (e_1)=>setInStockOnly(e_1.target.checked)
        })["CollectionSidebar[<input>.onChange]"];
        $[84] = setInStockOnly;
        $[85] = t46;
    } else {
        t46 = $[85];
    }
    let t47;
    if ($[86] !== inStockOnly || $[87] !== t46) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "flex items-center justify-between gap-2 cursor-pointer text-xs font-semibold text-[#2a2725]",
            children: [
                t45,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "checkbox",
                    checked: inStockOnly,
                    onChange: t46,
                    className: "w-4 h-4 rounded accent-[#ff9149] cursor-pointer"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 436,
                    columnNumber: 127
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 436,
            columnNumber: 11
        }, this);
        $[86] = inStockOnly;
        $[87] = t46;
        $[88] = t47;
    } else {
        t47 = $[88];
    }
    let t48;
    if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-1.5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
                    className: "w-3.5 h-3.5 text-[#ff9149]"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 445,
                    columnNumber: 62
                }, this),
                " On Sale / Discounted"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 445,
            columnNumber: 11
        }, this);
        $[89] = t48;
    } else {
        t48 = $[89];
    }
    let t49;
    if ($[90] !== setOnSaleOnly) {
        t49 = ({
            "CollectionSidebar[<input>.onChange]": (e_2)=>setOnSaleOnly(e_2.target.checked)
        })["CollectionSidebar[<input>.onChange]"];
        $[90] = setOnSaleOnly;
        $[91] = t49;
    } else {
        t49 = $[91];
    }
    let t50;
    if ($[92] !== onSaleOnly || $[93] !== t49) {
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "flex items-center justify-between gap-2 cursor-pointer text-xs font-semibold text-[#2a2725]",
            children: [
                t48,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "checkbox",
                    checked: onSaleOnly,
                    onChange: t49,
                    className: "w-4 h-4 rounded accent-[#ff9149] cursor-pointer"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 462,
                    columnNumber: 127
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 462,
            columnNumber: 11
        }, this);
        $[92] = onSaleOnly;
        $[93] = t49;
        $[94] = t50;
    } else {
        t50 = $[94];
    }
    let t51;
    if ($[95] !== t47 || $[96] !== t50) {
        t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2.5",
            children: [
                t44,
                t47,
                t50
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 471,
            columnNumber: 11
        }, this);
        $[95] = t47;
        $[96] = t50;
        $[97] = t51;
    } else {
        t51 = $[97];
    }
    let t52;
    if ($[98] !== activeFilterCount || $[99] !== resetFilters) {
        t52 = activeFilterCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: resetFilters,
            className: "w-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
                    lineNumber: 480,
                    columnNumber: 127
                }, this),
                "Reset Filters (",
                activeFilterCount,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 480,
            columnNumber: 35
        }, this) : null;
        $[98] = activeFilterCount;
        $[99] = resetFilters;
        $[100] = t52;
    } else {
        t52 = $[100];
    }
    let t53;
    if ($[101] !== t25 || $[102] !== t29 || $[103] !== t42 || $[104] !== t51 || $[105] !== t52) {
        t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            children: [
                t25,
                t26,
                t29,
                t30,
                t42,
                t43,
                t51,
                t52
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionSidebar.tsx",
            lineNumber: 489,
            columnNumber: 11
        }, this);
        $[101] = t25;
        $[102] = t29;
        $[103] = t42;
        $[104] = t51;
        $[105] = t52;
        $[106] = t53;
    } else {
        t53 = $[106];
    }
    return t53;
}
_s(CollectionSidebar, "9C4drOHkRr1lxooO/d1/V9GM+EA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"]
    ];
});
_c = CollectionSidebar;
function _CollectionSidebarCategoriesFilter(c) {
    return !c.parentId && c.slug !== "offer-zone" && c.slug !== "organic-certified";
}
var _c;
__turbopack_context__.k.register(_c, "CollectionSidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/collections/CollectionToolbar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CollectionToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/layout-grid.js [app-client] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3X3$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/grid-3x3.js [app-client] (ecmascript) <export default as Grid3X3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js [app-client] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/collections/CollectionFilterContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function CollectionToolbar() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(77);
    if ($[0] !== "8b7e246fcb61f38c0a1732c07eded9cedb76064e94bb8d05c7a3c152ea883585") {
        for(let $i = 0; $i < 77; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8b7e246fcb61f38c0a1732c07eded9cedb76064e94bb8d05c7a3c152ea883585";
    }
    const { sort, searchQuery, gridCols, resultMeta, activeFilterCount, activeChips, setSort, setSearchQuery, setGridCols, setMobileFilterOpen, resetFilters } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"])();
    let t0;
    if ($[1] !== setMobileFilterOpen) {
        t0 = ({
            "CollectionToolbar[<Button>.onClick]": ()=>setMobileFilterOpen(true)
        })["CollectionToolbar[<Button>.onClick]"];
        $[1] = setMobileFilterOpen;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    let t1;
    let t2;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"], {
            className: "w-3.5 h-3.5"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Filters"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    let t3;
    if ($[5] !== activeFilterCount) {
        t3 = activeFilterCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--primary-color)] px-1 text-[10px] font-extrabold text-white",
            children: activeFilterCount
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 53,
            columnNumber: 34
        }, this) : null;
        $[5] = activeFilterCount;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] !== t0 || $[8] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: t0,
            className: "lg:hidden shrink-0",
            children: [
                t1,
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 61,
            columnNumber: 10
        }, this);
        $[7] = t0;
        $[8] = t3;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    let t5;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
            className: "w-3.5 h-3.5 text-[#8c8279] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 70,
            columnNumber: 10
        }, this);
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== setSearchQuery) {
        t6 = ({
            "CollectionToolbar[<input>.onChange]": (e)=>setSearchQuery(e.target.value)
        })["CollectionToolbar[<input>.onChange]"];
        $[11] = setSearchQuery;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    const t7 = `Filter in ${resultMeta.collectionTitle}...`;
    let t8;
    if ($[13] !== searchQuery || $[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            value: searchQuery,
            onChange: t6,
            placeholder: t7,
            "aria-label": "Filter within collection",
            className: "w-full h-9 pl-8 pr-8 rounded-xl bg-[#fdf6ee] border border-[#e8ddd2] text-xs font-medium text-[#1e1e1e] placeholder:text-[#8c8279] focus:outline-none focus:bg-white focus:border-[var(--primary-color)] transition-all"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 88,
            columnNumber: 10
        }, this);
        $[13] = searchQuery;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== searchQuery || $[18] !== setSearchQuery) {
        t9 = searchQuery ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: {
                "CollectionToolbar[<button>.onClick]": ()=>setSearchQuery("")
            }["CollectionToolbar[<button>.onClick]"],
            "aria-label": "Clear search filter",
            className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c8279] hover:text-[#1e1e1e]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
                lineNumber: 100,
                columnNumber: 172
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 98,
            columnNumber: 24
        }, this) : null;
        $[17] = searchQuery;
        $[18] = setSearchQuery;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== t8 || $[21] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex-1 max-w-xs",
            children: [
                t5,
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 109,
            columnNumber: 11
        }, this);
        $[20] = t8;
        $[21] = t9;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] !== resultMeta.shown) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            className: "text-[#1e1e1e]",
            children: resultMeta.shown
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 118,
            columnNumber: 11
        }, this);
        $[23] = resultMeta.shown;
        $[24] = t11;
    } else {
        t11 = $[24];
    }
    let t12;
    if ($[25] !== resultMeta.total) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            className: "text-[#1e1e1e]",
            children: resultMeta.total
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        $[25] = resultMeta.total;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    let t13;
    if ($[27] !== t11 || $[28] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "hidden xl:inline text-xs font-semibold text-[#78716c] whitespace-nowrap tabular-nums",
            children: [
                "Showing ",
                t11,
                " of",
                " ",
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 134,
            columnNumber: 11
        }, this);
        $[27] = t11;
        $[28] = t12;
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== t10 || $[31] !== t13 || $[32] !== t4) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 flex-1 min-w-[200px]",
            children: [
                t4,
                t10,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 143,
            columnNumber: 11
        }, this);
        $[30] = t10;
        $[31] = t13;
        $[32] = t4;
        $[33] = t14;
    } else {
        t14 = $[33];
    }
    let t15;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "collection-layout-sort",
            className: "text-xs text-[#78716c] font-semibold hidden sm:inline",
            children: "Sort:"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 153,
            columnNumber: 11
        }, this);
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    let t16;
    if ($[35] !== setSort) {
        t16 = ({
            "CollectionToolbar[<select>.onChange]": (e_0)=>setSort(e_0.target.value)
        })["CollectionToolbar[<select>.onChange]"];
        $[35] = setSort;
        $[36] = t16;
    } else {
        t16 = $[36];
    }
    let t17;
    let t18;
    let t19;
    let t20;
    let t21;
    let t22;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "featured",
            children: "Featured"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 175,
            columnNumber: 11
        }, this);
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price-asc",
            children: "Price: Low to High"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 176,
            columnNumber: 11
        }, this);
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price-desc",
            children: "Price: High to Low"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "discount-desc",
            children: "Biggest Discount"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "newest",
            children: "Newest First"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 179,
            columnNumber: 11
        }, this);
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "name-asc",
            children: "Name: A to Z"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[37] = t17;
        $[38] = t18;
        $[39] = t19;
        $[40] = t20;
        $[41] = t21;
        $[42] = t22;
    } else {
        t17 = $[37];
        t18 = $[38];
        t19 = $[39];
        t20 = $[40];
        t21 = $[41];
        t22 = $[42];
    }
    let t23;
    if ($[43] !== sort || $[44] !== t16) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5",
            children: [
                t15,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "collection-layout-sort",
                    value: sort,
                    onChange: t16,
                    className: "h-9 border border-[#e8ddd2] rounded-xl px-3 text-xs font-bold bg-white text-[#1e1e1e] focus:outline-none focus:border-[var(--primary-color)] cursor-pointer",
                    children: [
                        t17,
                        t18,
                        t19,
                        t20,
                        t21,
                        t22
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
                    lineNumber: 197,
                    columnNumber: 59
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[43] = sort;
        $[44] = t16;
        $[45] = t23;
    } else {
        t23 = $[45];
    }
    let t24;
    if ($[46] !== setGridCols) {
        t24 = ({
            "CollectionToolbar[<button>.onClick]": ()=>setGridCols(3)
        })["CollectionToolbar[<button>.onClick]"];
        $[46] = setGridCols;
        $[47] = t24;
    } else {
        t24 = $[47];
    }
    const t25 = gridCols === 3 ? "bg-white text-[#1e1e1e] shadow-xs" : "text-[#8c8279] hover:text-[#1e1e1e]";
    let t26;
    if ($[48] !== t25) {
        t26 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-1.5 rounded-lg transition-colors", t25);
        $[48] = t25;
        $[49] = t26;
    } else {
        t26 = $[49];
    }
    let t27;
    if ($[50] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3X3$3e$__["Grid3X3"], {
            className: "w-3.5 h-3.5"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 225,
            columnNumber: 11
        }, this);
        $[50] = t27;
    } else {
        t27 = $[50];
    }
    let t28;
    if ($[51] !== t24 || $[52] !== t26) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t24,
            title: "3 columns (Spacious)",
            "aria-label": "3 columns",
            className: t26,
            children: t27
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 232,
            columnNumber: 11
        }, this);
        $[51] = t24;
        $[52] = t26;
        $[53] = t28;
    } else {
        t28 = $[53];
    }
    let t29;
    if ($[54] !== setGridCols) {
        t29 = ({
            "CollectionToolbar[<button>.onClick]": ()=>setGridCols(4)
        })["CollectionToolbar[<button>.onClick]"];
        $[54] = setGridCols;
        $[55] = t29;
    } else {
        t29 = $[55];
    }
    const t30 = gridCols === 4 ? "bg-white text-[#1e1e1e] shadow-xs" : "text-[#8c8279] hover:text-[#1e1e1e]";
    let t31;
    if ($[56] !== t30) {
        t31 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-1.5 rounded-lg transition-colors", t30);
        $[56] = t30;
        $[57] = t31;
    } else {
        t31 = $[57];
    }
    let t32;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"], {
            className: "w-3.5 h-3.5"
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 260,
            columnNumber: 11
        }, this);
        $[58] = t32;
    } else {
        t32 = $[58];
    }
    let t33;
    if ($[59] !== t29 || $[60] !== t31) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t29,
            title: "4 columns (Compact)",
            "aria-label": "4 columns",
            className: t31,
            children: t32
        }, void 0, false, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 267,
            columnNumber: 11
        }, this);
        $[59] = t29;
        $[60] = t31;
        $[61] = t33;
    } else {
        t33 = $[61];
    }
    let t34;
    if ($[62] !== t28 || $[63] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "group",
            "aria-label": "Grid columns",
            className: "hidden xl:inline-flex items-center rounded-xl border border-[#e8ddd2] bg-[#fdf6ee] p-0.5",
            children: [
                t28,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[62] = t28;
        $[63] = t33;
        $[64] = t34;
    } else {
        t34 = $[64];
    }
    let t35;
    if ($[65] !== t23 || $[66] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2.5 ml-auto",
            children: [
                t23,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 285,
            columnNumber: 11
        }, this);
        $[65] = t23;
        $[66] = t34;
        $[67] = t35;
    } else {
        t35 = $[67];
    }
    let t36;
    if ($[68] !== t14 || $[69] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white border border-[#ede2d6] rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-xs",
            children: [
                t14,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[68] = t14;
        $[69] = t35;
        $[70] = t36;
    } else {
        t36 = $[70];
    }
    let t37;
    if ($[71] !== activeChips || $[72] !== resetFilters) {
        t37 = activeChips.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
                activeChips.map(_CollectionToolbarActiveChipsMap),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: resetFilters,
                    className: "text-xs font-bold text-[#78716c] hover:text-[#1e1e1e] underline underline-offset-2 px-1",
                    children: "Clear all"
                }, void 0, false, {
                    fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
                    lineNumber: 303,
                    columnNumber: 138
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 303,
            columnNumber: 36
        }, this) : null;
        $[71] = activeChips;
        $[72] = resetFilters;
        $[73] = t37;
    } else {
        t37 = $[73];
    }
    let t38;
    if ($[74] !== t36 || $[75] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3 mb-5",
            children: [
                t36,
                t37
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
            lineNumber: 312,
            columnNumber: 11
        }, this);
        $[74] = t36;
        $[75] = t37;
        $[76] = t38;
    } else {
        t38 = $[76];
    }
    return t38;
}
_s(CollectionToolbar, "8PKWv26uxtyP6REmbO3y9P20qZg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$collections$2f$CollectionFilterContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCollectionFilters"]
    ];
});
_c = CollectionToolbar;
function _CollectionToolbarActiveChipsMap(chip) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: chip.onRemove,
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff4eb] border border-[#ffd9bd] text-[#b84e0a] text-xs font-bold hover:bg-[#ff9149] hover:text-white hover:border-transparent transition-colors",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: chip.label
            }, void 0, false, {
                fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
                lineNumber: 322,
                columnNumber: 288
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-3 h-3"
            }, void 0, false, {
                fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
                lineNumber: 322,
                columnNumber: 313
            }, this)
        ]
    }, chip.key, true, {
        fileName: "[project]/src/components/collections/CollectionToolbar.tsx",
        lineNumber: 322,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "CollectionToolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/separator.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Separator",
    ()=>Separator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const Separator = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (t0, ref)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "c7416adc869f5e1ed4eee4a3434c2e1b5d523a8214292961d78ce2c19e3cbc96") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "c7416adc869f5e1ed4eee4a3434c2e1b5d523a8214292961d78ce2c19e3cbc96";
    }
    let className;
    let props;
    let t1;
    if ($[1] !== t0) {
        ({ className, orientation: t1, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
        $[4] = t1;
    } else {
        className = $[2];
        props = $[3];
        t1 = $[4];
    }
    const orientation = t1 === undefined ? "horizontal" : t1;
    const t2 = orientation === "horizontal" ? "h-px w-full" : "h-full w-px";
    let t3;
    if ($[5] !== className || $[6] !== t2) {
        t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("shrink-0 bg-[#ede2d6]", t2, className);
        $[5] = className;
        $[6] = t2;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== orientation || $[9] !== props || $[10] !== ref || $[11] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            role: "separator",
            "aria-orientation": orientation,
            className: t3,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/separator.tsx",
            lineNumber: 45,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[8] = orientation;
        $[9] = props;
        $[10] = ref;
        $[11] = t3;
        $[12] = t4;
    } else {
        t4 = $[12];
    }
    return t4;
});
_c1 = Separator;
Separator.displayName = "Separator";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Separator$React.forwardRef");
__turbopack_context__.k.register(_c1, "Separator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Skeleton",
    ()=>Skeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
function Skeleton(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(9);
    if ($[0] !== "fce5f185b62b170a7d5773aae30e93636aaae0e9b71a0974bc5276562c59c10d") {
        for(let $i = 0; $i < 9; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "fce5f185b62b170a7d5773aae30e93636aaae0e9b71a0974bc5276562c59c10d";
    }
    let className;
    let props;
    if ($[1] !== t0) {
        ({ className, ...props } = t0);
        $[1] = t0;
        $[2] = className;
        $[3] = props;
    } else {
        className = $[2];
        props = $[3];
    }
    let t1;
    if ($[4] !== className) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("animate-pulse rounded-xl bg-[#efe6dc]/85", className);
        $[4] = className;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    let t2;
    if ($[6] !== props || $[7] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/skeleton.tsx",
            lineNumber: 36,
            columnNumber: 10
        }, this);
        $[6] = props;
        $[7] = t1;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    return t2;
}
_c = Skeleton;
;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_components_1g98ky_40o-hp._.js.map