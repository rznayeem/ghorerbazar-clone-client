(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/catalog/CatalogFilters.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CatalogFilters
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
const QUICK_FLAGS = [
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
        label: "Combo"
    }
];
function CatalogFilters(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(78);
    if ($[0] !== "5335fae6fed99d8d64bbe7100b5030dd911fdb1a359f64859382486bc76d4cfb") {
        for(let $i = 0; $i < 78; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "5335fae6fed99d8d64bbe7100b5030dd911fdb1a359f64859382486bc76d4cfb";
    }
    const { categories, brands, category, brand, flag, minPrice, maxPrice, onCategoryChange, onBrandChange, onFlagChange, onMinPriceChange, onMaxPriceChange, onReset } = t0;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    if ($[1] !== categories || $[2] !== category || $[3] !== flag || $[4] !== maxPrice || $[5] !== minPrice || $[6] !== onCategoryChange || $[7] !== onFlagChange || $[8] !== onMaxPriceChange || $[9] !== onMinPriceChange) {
        const topCategories = categories.filter(_CatalogFiltersCategoriesFilter);
        t5 = "space-y-6";
        let t8;
        if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-xs font-bold uppercase tracking-wider text-[#78716c] mb-3",
                children: "Quick Collections"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 80,
                columnNumber: 12
            }, this);
            $[17] = t8;
        } else {
            t8 = $[17];
        }
        let t9;
        if ($[18] !== flag || $[19] !== onFlagChange) {
            t9 = QUICK_FLAGS.map({
                "CatalogFilters[QUICK_FLAGS.map()]": (f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "CatalogFilters[QUICK_FLAGS.map() > <button>.onClick]": ()=>onFlagChange(f.key)
                        }["CatalogFilters[QUICK_FLAGS.map() > <button>.onClick]"],
                        className: `px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${flag === f.key ? "text-white border-transparent shadow-xs" : "bg-white text-[#5a5550] border-[#e8ddd2] hover:border-[var(--primary-color)] hover:text-[#b84e0a]"}`,
                        style: flag === f.key ? {
                            backgroundColor: "var(--primary-color)"
                        } : undefined,
                        children: f.label
                    }, f.key, false, {
                        fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                        lineNumber: 88,
                        columnNumber: 51
                    }, this)
            }["CatalogFilters[QUICK_FLAGS.map()]"]);
            $[18] = flag;
            $[19] = onFlagChange;
            $[20] = t9;
        } else {
            t9 = $[20];
        }
        if ($[21] !== t9) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t8,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: t9
                    }, void 0, false, {
                        fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                        lineNumber: 101,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 101,
                columnNumber: 12
            }, this);
            $[21] = t9;
            $[22] = t6;
        } else {
            t6 = $[22];
        }
        let t10;
        if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-xs font-bold uppercase tracking-wider text-[#78716c]",
                children: "Price Range"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 109,
                columnNumber: 13
            }, this);
            $[23] = t10;
        } else {
            t10 = $[23];
        }
        let t11;
        if ($[24] !== minPrice) {
            t11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(minPrice);
            $[24] = minPrice;
            $[25] = t11;
        } else {
            t11 = $[25];
        }
        let t12;
        if ($[26] !== maxPrice) {
            t12 = maxPrice >= 5000 ? "\u09F35,000+" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(maxPrice);
            $[26] = maxPrice;
            $[27] = t12;
        } else {
            t12 = $[27];
        }
        let t13;
        if ($[28] !== t11 || $[29] !== t12) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-2",
                children: [
                    t10,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs font-bold text-[#b84e0a]",
                        children: [
                            t11,
                            " – ",
                            t12
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                        lineNumber: 132,
                        columnNumber: 74
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 132,
                columnNumber: 13
            }, this);
            $[28] = t11;
            $[29] = t12;
            $[30] = t13;
        } else {
            t13 = $[30];
        }
        let t14;
        if ($[31] !== maxPrice || $[32] !== onMinPriceChange) {
            t14 = ({
                "CatalogFilters[<input>.onChange]": (e)=>onMinPriceChange(Math.min(Number(e.target.value), maxPrice - 100))
            })["CatalogFilters[<input>.onChange]"];
            $[31] = maxPrice;
            $[32] = onMinPriceChange;
            $[33] = t14;
        } else {
            t14 = $[33];
        }
        let t15;
        if ($[34] !== minPrice || $[35] !== t14) {
            t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "range",
                "aria-label": "Minimum price",
                min: 0,
                max: 4500,
                step: 100,
                value: minPrice,
                onChange: t14,
                className: "w-full accent-[#ff9149]"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 152,
                columnNumber: 13
            }, this);
            $[34] = minPrice;
            $[35] = t14;
            $[36] = t15;
        } else {
            t15 = $[36];
        }
        let t16;
        if ($[37] !== minPrice || $[38] !== onMaxPriceChange) {
            t16 = ({
                "CatalogFilters[<input>.onChange]": (e_0)=>onMaxPriceChange(Math.max(Number(e_0.target.value), minPrice + 100))
            })["CatalogFilters[<input>.onChange]"];
            $[37] = minPrice;
            $[38] = onMaxPriceChange;
            $[39] = t16;
        } else {
            t16 = $[39];
        }
        let t17;
        if ($[40] !== maxPrice || $[41] !== t16) {
            t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "range",
                "aria-label": "Maximum price",
                min: 200,
                max: 5000,
                step: 100,
                value: maxPrice,
                onChange: t16,
                className: "w-full accent-[#1e1e1e]"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 172,
                columnNumber: 13
            }, this);
            $[40] = maxPrice;
            $[41] = t16;
            $[42] = t17;
        } else {
            t17 = $[42];
        }
        let t18;
        if ($[43] !== t15 || $[44] !== t17) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    t15,
                    t17
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 181,
                columnNumber: 13
            }, this);
            $[43] = t15;
            $[44] = t17;
            $[45] = t18;
        } else {
            t18 = $[45];
        }
        if ($[46] !== t13 || $[47] !== t18) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t13,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 189,
                columnNumber: 12
            }, this);
            $[46] = t13;
            $[47] = t18;
            $[48] = t7;
        } else {
            t7 = $[48];
        }
        if ($[49] === Symbol.for("react.memo_cache_sentinel")) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2.5",
                children: "Categories"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 197,
                columnNumber: 12
            }, this);
            $[49] = t4;
        } else {
            t4 = $[49];
        }
        t1 = "space-y-1 max-h-64 overflow-y-auto pr-1";
        let t19;
        if ($[50] !== onCategoryChange) {
            t19 = ({
                "CatalogFilters[<button>.onClick]": ()=>onCategoryChange("")
            })["CatalogFilters[<button>.onClick]"];
            $[50] = onCategoryChange;
            $[51] = t19;
        } else {
            t19 = $[51];
        }
        const t20 = `w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${!category ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"}`;
        if ($[52] !== t19 || $[53] !== t20) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: t19,
                className: t20,
                children: "All Categories"
            }, void 0, false, {
                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                lineNumber: 215,
                columnNumber: 12
            }, this);
            $[52] = t19;
            $[53] = t20;
            $[54] = t2;
        } else {
            t2 = $[54];
        }
        let t21;
        if ($[55] !== category || $[56] !== onCategoryChange) {
            t21 = ({
                "CatalogFilters[topCategories.map()]": (c_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "CatalogFilters[topCategories.map() > <button>.onClick]": ()=>onCategoryChange(c_0.slug)
                        }["CatalogFilters[topCategories.map() > <button>.onClick]"],
                        className: `w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between transition-colors ${category === c_0.slug ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate",
                                children: c_0.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                                lineNumber: 227,
                                columnNumber: 282
                            }, this),
                            c_0._count?.products ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#8c8279]",
                                children: [
                                    "(",
                                    c_0._count.products,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                                lineNumber: 227,
                                columnNumber: 350
                            }, this) : null
                        ]
                    }, c_0.id, true, {
                        fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                        lineNumber: 225,
                        columnNumber: 55
                    }, this)
            })["CatalogFilters[topCategories.map()]"];
            $[55] = category;
            $[56] = onCategoryChange;
            $[57] = t21;
        } else {
            t21 = $[57];
        }
        t3 = topCategories.map(t21);
        $[1] = categories;
        $[2] = category;
        $[3] = flag;
        $[4] = maxPrice;
        $[5] = minPrice;
        $[6] = onCategoryChange;
        $[7] = onFlagChange;
        $[8] = onMaxPriceChange;
        $[9] = onMinPriceChange;
        $[10] = t1;
        $[11] = t2;
        $[12] = t3;
        $[13] = t4;
        $[14] = t5;
        $[15] = t6;
        $[16] = t7;
    } else {
        t1 = $[10];
        t2 = $[11];
        t3 = $[12];
        t4 = $[13];
        t5 = $[14];
        t6 = $[15];
        t7 = $[16];
    }
    let t8;
    if ($[58] !== t1 || $[59] !== t2 || $[60] !== t3) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
            lineNumber: 263,
            columnNumber: 10
        }, this);
        $[58] = t1;
        $[59] = t2;
        $[60] = t3;
        $[61] = t8;
    } else {
        t8 = $[61];
    }
    let t9;
    if ($[62] !== t4 || $[63] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t4,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
            lineNumber: 273,
            columnNumber: 10
        }, this);
        $[62] = t4;
        $[63] = t8;
        $[64] = t9;
    } else {
        t9 = $[64];
    }
    let t10;
    if ($[65] !== brand || $[66] !== brands || $[67] !== onBrandChange) {
        t10 = brands.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2.5",
                    children: "Brands"
                }, void 0, false, {
                    fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                    lineNumber: 282,
                    columnNumber: 36
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: {
                                "CatalogFilters[<button>.onClick]": ()=>onBrandChange("")
                            }["CatalogFilters[<button>.onClick]"],
                            className: `w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${!brand ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"}`,
                            children: "All Brands"
                        }, void 0, false, {
                            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                            lineNumber: 282,
                            columnNumber: 155
                        }, this),
                        brands.map({
                            "CatalogFilters[brands.map()]": (b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: {
                                        "CatalogFilters[brands.map() > <button>.onClick]": ()=>onBrandChange(b.slug)
                                    }["CatalogFilters[brands.map() > <button>.onClick]"],
                                    className: `w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between transition-colors ${brand === b.slug ? "bg-[#fff4eb] text-[#b84e0a]" : "text-[#5a5550] hover:bg-[#fdf6ee]"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: b.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                                            lineNumber: 287,
                                            columnNumber: 272
                                        }, this),
                                        b._count?.products ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#8c8279]",
                                            children: [
                                                "(",
                                                b._count.products,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                                            lineNumber: 287,
                                            columnNumber: 315
                                        }, this) : null
                                    ]
                                }, b.id, true, {
                                    fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                                    lineNumber: 285,
                                    columnNumber: 48
                                }, this)
                        }["CatalogFilters[brands.map()]"])
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
                    lineNumber: 282,
                    columnNumber: 128
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
            lineNumber: 282,
            columnNumber: 31
        }, this) : null;
        $[65] = brand;
        $[66] = brands;
        $[67] = onBrandChange;
        $[68] = t10;
    } else {
        t10 = $[68];
    }
    let t11;
    if ($[69] !== onReset) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: onReset,
            className: "w-full",
            children: "Reset Filters"
        }, void 0, false, {
            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
            lineNumber: 298,
            columnNumber: 11
        }, this);
        $[69] = onReset;
        $[70] = t11;
    } else {
        t11 = $[70];
    }
    let t12;
    if ($[71] !== t10 || $[72] !== t11 || $[73] !== t5 || $[74] !== t6 || $[75] !== t7 || $[76] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t5,
            children: [
                t6,
                t7,
                t9,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/catalog/CatalogFilters.tsx",
            lineNumber: 306,
            columnNumber: 11
        }, this);
        $[71] = t10;
        $[72] = t11;
        $[73] = t5;
        $[74] = t6;
        $[75] = t7;
        $[76] = t9;
        $[77] = t12;
    } else {
        t12 = $[77];
    }
    return t12;
}
_c = CatalogFilters;
function _CatalogFiltersCategoriesFilter(c) {
    return !c.parentId;
}
var _c;
__turbopack_context__.k.register(_c, "CatalogFilters");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/storefront/CatalogView.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CatalogView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js [app-client] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/brand.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/ProductCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/CountdownTimer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$catalog$2f$CatalogFilters$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/catalog/CatalogFilters.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/sheet.tsx [app-client] (ecmascript)");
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
;
;
function CatalogView(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(97);
    if ($[0] !== "2d52311f099a9787f417d53d7efe7499e5a2af79b16e26c705fee6ca4b4fa50e") {
        for(let $i = 0; $i < 97; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2d52311f099a9787f417d53d7efe7499e5a2af79b16e26c705fee6ca4b4fa50e";
    }
    const { title, subtitle, initialCategory: t1, initialBrand: t2, initialSearch: t3, initialFlag: t4, showFlashBanner: t5, initialProducts, initialTotal, initialCategories, initialBrands } = t0;
    const initialCategory = t1 === undefined ? "" : t1;
    const initialBrand = t2 === undefined ? "" : t2;
    const initialSearch = t3 === undefined ? "" : t3;
    const initialFlag = t4 === undefined ? "" : t4;
    const showFlashBanner = t5 === undefined ? false : t5;
    const hasServerProducts = initialProducts !== undefined;
    const hasServerMeta = initialCategories !== undefined;
    let t6;
    if ($[1] !== initialProducts) {
        t6 = initialProducts ?? [];
        $[1] = initialProducts;
        $[2] = t6;
    } else {
        t6 = $[2];
    }
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t6);
    const [total, setTotal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialTotal ?? initialProducts?.length ?? 0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!hasServerProducts);
    let t7;
    if ($[3] !== initialCategories) {
        t7 = initialCategories ?? [];
        $[3] = initialCategories;
        $[4] = t7;
    } else {
        t7 = $[4];
    }
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t7);
    let t8;
    if ($[5] !== initialBrands) {
        t8 = initialBrands ?? [];
        $[5] = initialBrands;
        $[6] = t8;
    } else {
        t8 = $[6];
    }
    const [brands, setBrands] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t8);
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialCategory);
    const [brand, setBrand] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialBrand);
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialSearch);
    const [flag, setFlag] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialFlag);
    const [sort, setSort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("featured");
    const [minPrice, setMinPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [maxPrice, setMaxPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(5000);
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [mobileFilterOpen, setMobileFilterOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const skipNextFetchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(hasServerProducts);
    let t10;
    let t9;
    if ($[7] !== initialBrand || $[8] !== initialCategory || $[9] !== initialFlag || $[10] !== initialSearch) {
        t9 = ({
            "CatalogView[useEffect()]": ()=>{
                setCategory(initialCategory);
                setBrand(initialBrand);
                setSearch(initialSearch);
                setFlag(initialFlag);
                setPage(0);
            }
        })["CatalogView[useEffect()]"];
        t10 = [
            initialCategory,
            initialBrand,
            initialSearch,
            initialFlag
        ];
        $[7] = initialBrand;
        $[8] = initialCategory;
        $[9] = initialFlag;
        $[10] = initialSearch;
        $[11] = t10;
        $[12] = t9;
    } else {
        t10 = $[11];
        t9 = $[12];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t9, t10);
    let t11;
    let t12;
    if ($[13] !== hasServerMeta) {
        t11 = ({
            "CatalogView[useEffect()]": ()=>{
                if (hasServerMeta) {
                    return;
                }
                Promise.all([
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/categories"),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])("/api/brands")
                ]).then({
                    "CatalogView[useEffect() > (anonymous)()]": (t13)=>{
                        const [cRes, bRes] = t13;
                        setCategories(cRes.categories || []);
                        setBrands(bRes.brands || []);
                    }
                }["CatalogView[useEffect() > (anonymous)()]"]).catch(_CatalogViewUseEffectAnonymous);
            }
        })["CatalogView[useEffect()]"];
        t12 = [
            hasServerMeta
        ];
        $[13] = hasServerMeta;
        $[14] = t11;
        $[15] = t12;
    } else {
        t11 = $[14];
        t12 = $[15];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t11, t12);
    let t13;
    let t14;
    if ($[16] !== brand || $[17] !== category || $[18] !== flag || $[19] !== maxPrice || $[20] !== minPrice || $[21] !== page || $[22] !== search || $[23] !== sort) {
        t13 = ({
            "CatalogView[useEffect()]": ()=>{
                if (skipNextFetchRef.current) {
                    skipNextFetchRef.current = false;
                    return;
                }
                const controller = new AbortController();
                setLoading(true);
                const qs = new URLSearchParams();
                if (category) {
                    qs.set("category", category);
                }
                if (brand) {
                    qs.set("brand", brand);
                }
                if (search) {
                    qs.set("keyword", search);
                }
                if (flag) {
                    qs.set("flag", flag);
                }
                if (minPrice > 0) {
                    qs.set("minPrice", String(minPrice));
                }
                if (maxPrice < 5000) {
                    qs.set("maxPrice", String(maxPrice));
                }
                qs.set("sort", sort);
                qs.set("skip", String(page * 20));
                qs.set("take", String(20));
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])(`/api/products?${qs.toString()}`, {
                    signal: controller.signal
                }).then({
                    "CatalogView[useEffect() > (anonymous)()]": (res)=>{
                        setProducts((res.products || []).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$brand$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeProduct"]));
                        setTotal(res.total || 0);
                    }
                }["CatalogView[useEffect() > (anonymous)()]"]).catch({
                    "CatalogView[useEffect() > (anonymous)()]": (err)=>{
                        if (err?.name === "AbortError") {
                            return;
                        }
                        setProducts([]);
                        setTotal(0);
                    }
                }["CatalogView[useEffect() > (anonymous)()]"]).finally({
                    "CatalogView[useEffect() > (anonymous)()]": ()=>{
                        if (!controller.signal.aborted) {
                            setLoading(false);
                        }
                    }
                }["CatalogView[useEffect() > (anonymous)()]"]);
                return ()=>controller.abort();
            }
        })["CatalogView[useEffect()]"];
        t14 = [
            category,
            brand,
            search,
            flag,
            minPrice,
            maxPrice,
            sort,
            page
        ];
        $[16] = brand;
        $[17] = category;
        $[18] = flag;
        $[19] = maxPrice;
        $[20] = minPrice;
        $[21] = page;
        $[22] = search;
        $[23] = sort;
        $[24] = t13;
        $[25] = t14;
    } else {
        t13 = $[24];
        t14 = $[25];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t13, t14);
    const totalPages = Math.ceil(total / 20);
    let t15;
    if ($[26] !== initialBrand || $[27] !== initialCategory || $[28] !== initialFlag) {
        t15 = ({
            "CatalogView[clearFilters]": ()=>{
                setCategory(initialCategory);
                setBrand(initialBrand);
                setFlag(initialFlag);
                setMinPrice(0);
                setMaxPrice(5000);
                setSort("featured");
                setPage(0);
            }
        })["CatalogView[clearFilters]"];
        $[26] = initialBrand;
        $[27] = initialCategory;
        $[28] = initialFlag;
        $[29] = t15;
    } else {
        t15 = $[29];
    }
    const clearFilters = t15;
    let t16;
    let t17;
    let t18;
    let t19;
    let t20;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = ({
            "CatalogView[<CatalogFilters>.onCategoryChange]": (slug)=>{
                setCategory(slug);
                setPage(0);
            }
        })["CatalogView[<CatalogFilters>.onCategoryChange]"];
        t17 = ({
            "CatalogView[<CatalogFilters>.onBrandChange]": (slug_0)=>{
                setBrand(slug_0);
                setPage(0);
            }
        })["CatalogView[<CatalogFilters>.onBrandChange]"];
        t18 = ({
            "CatalogView[<CatalogFilters>.onFlagChange]": (nextFlag)=>{
                setFlag(nextFlag);
                setPage(0);
            }
        })["CatalogView[<CatalogFilters>.onFlagChange]"];
        t19 = ({
            "CatalogView[<CatalogFilters>.onMinPriceChange]": (v)=>{
                setMinPrice(v);
                setPage(0);
            }
        })["CatalogView[<CatalogFilters>.onMinPriceChange]"];
        t20 = ({
            "CatalogView[<CatalogFilters>.onMaxPriceChange]": (v_0)=>{
                setMaxPrice(v_0);
                setPage(0);
            }
        })["CatalogView[<CatalogFilters>.onMaxPriceChange]"];
        $[30] = t16;
        $[31] = t17;
        $[32] = t18;
        $[33] = t19;
        $[34] = t20;
    } else {
        t16 = $[30];
        t17 = $[31];
        t18 = $[32];
        t19 = $[33];
        t20 = $[34];
    }
    let t21;
    if ($[35] !== brand || $[36] !== brands || $[37] !== categories || $[38] !== category || $[39] !== clearFilters || $[40] !== flag || $[41] !== maxPrice || $[42] !== minPrice) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$catalog$2f$CatalogFilters$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            categories: categories,
            brands: brands,
            category: category,
            brand: brand,
            flag: flag,
            minPrice: minPrice,
            maxPrice: maxPrice,
            onCategoryChange: t16,
            onBrandChange: t17,
            onFlagChange: t18,
            onMinPriceChange: t19,
            onMaxPriceChange: t20,
            onReset: clearFilters
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 292,
            columnNumber: 11
        }, this);
        $[35] = brand;
        $[36] = brands;
        $[37] = categories;
        $[38] = category;
        $[39] = clearFilters;
        $[40] = flag;
        $[41] = maxPrice;
        $[42] = minPrice;
        $[43] = t21;
    } else {
        t21 = $[43];
    }
    const filterPanel = t21;
    let t22;
    let t23;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: "/",
            className: "hover:text-[var(--primary-color)]",
            children: "Home"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 309,
            columnNumber: 11
        }, this);
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "/"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 310,
            columnNumber: 11
        }, this);
        $[44] = t22;
        $[45] = t23;
    } else {
        t22 = $[44];
        t23 = $[45];
    }
    let t24;
    if ($[46] !== title) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Breadcrumb",
            className: "text-xs text-[#78716c] flex items-center gap-1.5 mb-4",
            children: [
                t22,
                t23,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-semibold text-[#1e1e1e]",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 319,
                    columnNumber: 116
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        $[46] = title;
        $[47] = t24;
    } else {
        t24 = $[47];
    }
    let t25;
    if ($[48] !== products || $[49] !== showFlashBanner || $[50] !== subtitle || $[51] !== title || $[52] !== total) {
        t25 = showFlashBanner ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-6 rounded-2xl bg-gradient-to-r from-[#1e1e1e] via-[#2d2621] to-[#b84e0a] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-block bg-[#ff9149] text-[#1e1e1e] text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full mb-2",
                            children: "Limited Time Offers"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 327,
                            columnNumber: 228
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "font-display text-2xl sm:text-3xl font-bold",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 327,
                            columnNumber: 382
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs sm:text-sm text-[#e7e1da] mt-1",
                            children: subtitle || "Save big on authentic mustard oil, Sundarban honey, dates & organic staples."
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 327,
                            columnNumber: 454
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 327,
                    columnNumber: 223
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 327,
                    columnNumber: 610
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 327,
            columnNumber: 29
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-section-bar flex flex-col sm:flex-row sm:items-end justify-between gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "gb-section-head text-2xl font-bold text-[#1e1e1e]",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 327,
                            columnNumber: 735
                        }, this),
                        subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-[#5a5550] mt-2 mb-2",
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 327,
                            columnNumber: 825
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 327,
                    columnNumber: 730
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-xs text-[#78716c] font-semibold pb-2",
                    children: [
                        "Showing ",
                        products.length,
                        " of ",
                        total,
                        " products"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 327,
                    columnNumber: 901
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 327,
            columnNumber: 637
        }, this);
        $[48] = products;
        $[49] = showFlashBanner;
        $[50] = subtitle;
        $[51] = title;
        $[52] = total;
        $[53] = t25;
    } else {
        t25 = $[53];
    }
    let t26;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 font-bold text-sm text-[#1e1e1e] pb-3 mb-4 border-b border-[#f3ece4]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                    className: "w-4 h-4 text-[var(--primary-color)]"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 339,
                    columnNumber: 121
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Filter Products"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 339,
                    columnNumber: 179
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 339,
            columnNumber: 11
        }, this);
        $[54] = t26;
    } else {
        t26 = $[54];
    }
    let t27;
    if ($[55] !== filterPanel) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: "hidden lg:block bg-white border border-[#ede2d6] rounded-2xl p-5 h-fit sticky top-32 shadow-xs",
            children: [
                t26,
                filterPanel
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 346,
            columnNumber: 11
        }, this);
        $[55] = filterPanel;
        $[56] = t27;
    } else {
        t27 = $[56];
    }
    let t28;
    if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = ({
            "CatalogView[<Button>.onClick]": ()=>setMobileFilterOpen(true)
        })["CatalogView[<Button>.onClick]"];
        $[57] = t28;
    } else {
        t28 = $[57];
    }
    let t29;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: t28,
            className: "lg:hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 363,
                    columnNumber: 97
                }, this),
                "Filters"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 363,
            columnNumber: 11
        }, this);
        $[58] = t29;
    } else {
        t29 = $[58];
    }
    const t30 = total === 1 ? "Product" : "Products";
    let t31;
    if ($[59] !== t30 || $[60] !== total) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "hidden lg:inline text-xs font-semibold text-[#5a5550]",
            children: [
                total,
                " ",
                t30,
                " Found"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 371,
            columnNumber: 11
        }, this);
        $[59] = t30;
        $[60] = total;
        $[61] = t31;
    } else {
        t31 = $[61];
    }
    let t32;
    if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            htmlFor: "catalog-sort",
            className: "text-xs text-[#78716c] font-semibold",
            children: "Sort by:"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 380,
            columnNumber: 11
        }, this);
        $[62] = t32;
    } else {
        t32 = $[62];
    }
    let t33;
    if ($[63] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = ({
            "CatalogView[<select>.onChange]": (e)=>{
                setSort(e.target.value);
                setPage(0);
            }
        })["CatalogView[<select>.onChange]"];
        $[63] = t33;
    } else {
        t33 = $[63];
    }
    let t34;
    let t35;
    let t36;
    let t37;
    let t38;
    if ($[64] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "featured",
            children: "Featured"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 403,
            columnNumber: 11
        }, this);
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "newest",
            children: "Newest First"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 404,
            columnNumber: 11
        }, this);
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price-asc",
            children: "Price: Low to High"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 405,
            columnNumber: 11
        }, this);
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "price-desc",
            children: "Price: High to Low"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 406,
            columnNumber: 11
        }, this);
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "name-asc",
            children: "Name: A to Z"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 407,
            columnNumber: 11
        }, this);
        $[64] = t34;
        $[65] = t35;
        $[66] = t36;
        $[67] = t37;
        $[68] = t38;
    } else {
        t34 = $[64];
        t35 = $[65];
        t36 = $[66];
        t37 = $[67];
        t38 = $[68];
    }
    let t39;
    if ($[69] !== sort) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 ml-auto",
            children: [
                t32,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "catalog-sort",
                    value: sort,
                    onChange: t33,
                    className: "border border-[#e8ddd2] rounded-xl px-2.5 py-1.5 text-xs font-semibold bg-white text-[#1e1e1e] focus:outline-none focus:border-[var(--primary-color)]",
                    children: [
                        t34,
                        t35,
                        t36,
                        t37,
                        t38
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 422,
                    columnNumber: 65
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 422,
            columnNumber: 11
        }, this);
        $[69] = sort;
        $[70] = t39;
    } else {
        t39 = $[70];
    }
    let t40;
    if ($[71] !== t31 || $[72] !== t39) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white border border-[#ede2d6] rounded-2xl p-3 mb-5 flex items-center justify-between gap-3 flex-wrap shadow-xs",
            children: [
                t29,
                t31,
                t39
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 430,
            columnNumber: 11
        }, this);
        $[71] = t31;
        $[72] = t39;
        $[73] = t40;
    } else {
        t40 = $[73];
    }
    let t41;
    if ($[74] !== clearFilters || $[75] !== loading || $[76] !== page || $[77] !== products || $[78] !== totalPages) {
        t41 = loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4",
            children: Array.from({
                length: 8
            }).map(_CatalogViewAnonymous)
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 439,
            columnNumber: 21
        }, this) : products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white border border-[#ede2d6] rounded-2xl p-12 text-center space-y-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-bold text-[#1e1e1e] text-base",
                    children: "No products matched your selection"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 441,
                    columnNumber: 159
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    type: "button",
                    variant: "primary",
                    size: "sm",
                    onClick: clearFilters,
                    children: "Clear All Filters"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 441,
                    columnNumber: 247
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 441,
            columnNumber: 70
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4",
                    children: products.map(_CatalogViewProductsMap)
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 441,
                    columnNumber: 357
                }, this),
                totalPages > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-8 flex items-center justify-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            size: "sm",
                            disabled: page === 0,
                            onClick: {
                                "CatalogView[<Button>.onClick]": ()=>setPage(_CatalogViewButtonOnClickSetPage)
                            }["CatalogView[<Button>.onClick]"],
                            children: "Previous"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 441,
                            columnNumber: 551
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-semibold text-[#5a5550] px-2",
                            children: [
                                "Page ",
                                page + 1,
                                " of ",
                                totalPages
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 443,
                            columnNumber: 62
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            size: "sm",
                            disabled: page + 1 >= totalPages,
                            onClick: {
                                "CatalogView[<Button>.onClick]": ()=>setPage(_CatalogViewButtonOnClickSetPage2)
                            }["CatalogView[<Button>.onClick]"],
                            children: "Next"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/CatalogView.tsx",
                            lineNumber: 443,
                            columnNumber: 160
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 441,
                    columnNumber: 490
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 441,
            columnNumber: 355
        }, this);
        $[74] = clearFilters;
        $[75] = loading;
        $[76] = page;
        $[77] = products;
        $[78] = totalPages;
        $[79] = t41;
    } else {
        t41 = $[79];
    }
    let t42;
    if ($[80] !== t40 || $[81] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t40,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 457,
            columnNumber: 11
        }, this);
        $[80] = t40;
        $[81] = t41;
        $[82] = t42;
    } else {
        t42 = $[82];
    }
    let t43;
    if ($[83] !== t27 || $[84] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6",
            children: [
                t27,
                t42
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 466,
            columnNumber: 11
        }, this);
        $[83] = t27;
        $[84] = t42;
        $[85] = t43;
    } else {
        t43 = $[85];
    }
    let t44;
    if ($[86] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "px-5 py-4 bg-[#1e1e1e] text-white flex items-center justify-between",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetTitle"], {
                className: "text-sm font-bold text-white flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                        className: "w-4 h-4 text-[#ff9149]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/CatalogView.tsx",
                        lineNumber: 475,
                        columnNumber: 173
                    }, this),
                    " Filter Products"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/CatalogView.tsx",
                lineNumber: 475,
                columnNumber: 96
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 475,
            columnNumber: 11
        }, this);
        $[86] = t44;
    } else {
        t44 = $[86];
    }
    let t45;
    if ($[87] !== filterPanel) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetContent"], {
            side: "left",
            className: "p-0 lg:hidden",
            children: [
                t44,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 overflow-y-auto p-5",
                    children: filterPanel
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/CatalogView.tsx",
                    lineNumber: 482,
                    columnNumber: 68
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 482,
            columnNumber: 11
        }, this);
        $[87] = filterPanel;
        $[88] = t45;
    } else {
        t45 = $[88];
    }
    let t46;
    if ($[89] !== mobileFilterOpen || $[90] !== t45) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sheet"], {
            open: mobileFilterOpen,
            onOpenChange: setMobileFilterOpen,
            children: t45
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 490,
            columnNumber: 11
        }, this);
        $[89] = mobileFilterOpen;
        $[90] = t45;
        $[91] = t46;
    } else {
        t46 = $[91];
    }
    let t47;
    if ($[92] !== t24 || $[93] !== t25 || $[94] !== t43 || $[95] !== t46) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-container py-6",
            children: [
                t24,
                t25,
                t43,
                t46
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CatalogView.tsx",
            lineNumber: 499,
            columnNumber: 11
        }, this);
        $[92] = t24;
        $[93] = t25;
        $[94] = t43;
        $[95] = t46;
        $[96] = t47;
    } else {
        t47 = $[96];
    }
    return t47;
}
_s(CatalogView, "TtEBNXqlDAR6UlWqs6yqB62Il+8=");
_c = CatalogView;
function _CatalogViewButtonOnClickSetPage2(p_1) {
    return p_1 + 1;
}
function _CatalogViewButtonOnClickSetPage(p_0) {
    return Math.max(0, p_0 - 1);
}
function _CatalogViewProductsMap(p) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        product: p
    }, p.id, false, {
        fileName: "[project]/src/components/storefront/CatalogView.tsx",
        lineNumber: 517,
        columnNumber: 10
    }, this);
}
function _CatalogViewAnonymous(_, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Skeleton"], {
        className: "h-72 rounded-2xl"
    }, i, false, {
        fileName: "[project]/src/components/storefront/CatalogView.tsx",
        lineNumber: 520,
        columnNumber: 10
    }, this);
}
function _CatalogViewUseEffectAnonymous() {}
var _c;
__turbopack_context__.k.register(_c, "CatalogView");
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

//# sourceMappingURL=src_components_0k2gvpvhowd8l._.js.map