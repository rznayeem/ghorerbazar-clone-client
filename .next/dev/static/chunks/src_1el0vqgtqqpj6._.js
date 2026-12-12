(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/design/DesignFrameRenderer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DesignFrameRenderer",
    ()=>DesignFrameRenderer,
    "ResponsiveDesignFrame",
    ()=>ResponsiveDesignFrame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
/** Converts artboard pixels to container-query width units so the frame scales 1:1 at any width. */ const cq = (px, frameWidth)=>`${(px / frameWidth * 100).toFixed(4)}cqw`;
function ElementContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(86);
    if ($[0] !== "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90") {
        for(let $i = 0; $i < 86; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90";
    }
    const { el, frameWidth, fontSize, product } = t0;
    let t1;
    if ($[1] !== el.radius || $[2] !== el.type || $[3] !== frameWidth) {
        t1 = el.type === "ellipse" ? "50%" : cq(el.radius || 0, frameWidth);
        $[1] = el.radius;
        $[2] = el.type;
        $[3] = frameWidth;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const radius = t1;
    let t2;
    if ($[5] !== el.stroke || $[6] !== el.strokeWidth || $[7] !== frameWidth) {
        t2 = el.strokeWidth ? `${cq(el.strokeWidth, frameWidth)} solid ${el.stroke || "#000"}` : undefined;
        $[5] = el.stroke;
        $[6] = el.strokeWidth;
        $[7] = frameWidth;
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    const border = t2;
    let t3;
    if ($[9] !== fontSize || $[10] !== frameWidth) {
        t3 = cq(fontSize, frameWidth);
        $[9] = fontSize;
        $[10] = frameWidth;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    const t4 = el.fontWeight || 400;
    const t5 = el.color || "#1e1e1e";
    const t6 = el.align || "left";
    const t7 = el.lineHeight || 1.25;
    const t8 = el.letterSpacing ? `${el.letterSpacing}em` : undefined;
    const t9 = el.italic ? "italic" : undefined;
    const t10 = el.uppercase ? "uppercase" : undefined;
    let t11;
    if ($[12] !== el.fontFamily || $[13] !== t10 || $[14] !== t3 || $[15] !== t4 || $[16] !== t5 || $[17] !== t6 || $[18] !== t7 || $[19] !== t8 || $[20] !== t9) {
        t11 = {
            fontSize: t3,
            fontWeight: t4,
            fontFamily: el.fontFamily,
            color: t5,
            textAlign: t6,
            lineHeight: t7,
            letterSpacing: t8,
            fontStyle: t9,
            textTransform: t10,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word"
        };
        $[12] = el.fontFamily;
        $[13] = t10;
        $[14] = t3;
        $[15] = t4;
        $[16] = t5;
        $[17] = t6;
        $[18] = t7;
        $[19] = t8;
        $[20] = t9;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    const typo = t11;
    const t12 = el.fill || "transparent";
    const t13 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHADOWS"][el.shadow || "none"];
    let t14;
    if ($[22] !== border || $[23] !== radius || $[24] !== t12 || $[25] !== t13) {
        t14 = {
            width: "100%",
            height: "100%",
            background: t12,
            borderRadius: radius,
            border,
            boxShadow: t13,
            overflow: "hidden",
            boxSizing: "border-box"
        };
        $[22] = border;
        $[23] = radius;
        $[24] = t12;
        $[25] = t13;
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    const shell = t14;
    switch(el.type){
        case "text":
            {
                let t15;
                if ($[27] !== shell || $[28] !== typo) {
                    t15 = {
                        ...shell,
                        ...typo
                    };
                    $[27] = shell;
                    $[28] = typo;
                    $[29] = t15;
                } else {
                    t15 = $[29];
                }
                let t16;
                if ($[30] !== el.text || $[31] !== t15) {
                    t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t15,
                        children: el.text
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 132,
                        columnNumber: 17
                    }, this);
                    $[30] = el.text;
                    $[31] = t15;
                    $[32] = t16;
                } else {
                    t16 = $[32];
                }
                return t16;
            }
        case "button":
        case "badge":
            {
                const t15 = el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center";
                let t16;
                if ($[33] !== frameWidth) {
                    t16 = cq(12, frameWidth);
                    $[33] = frameWidth;
                    $[34] = t16;
                } else {
                    t16 = $[34];
                }
                const t17 = `0 ${t16}`;
                let t18;
                if ($[35] !== shell || $[36] !== t15 || $[37] !== t17 || $[38] !== typo) {
                    t18 = {
                        ...shell,
                        ...typo,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: t15,
                        padding: t17,
                        whiteSpace: "nowrap"
                    };
                    $[35] = shell;
                    $[36] = t15;
                    $[37] = t17;
                    $[38] = typo;
                    $[39] = t18;
                } else {
                    t18 = $[39];
                }
                let t19;
                if ($[40] !== el.text || $[41] !== t18) {
                    t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t18,
                        children: el.text
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 175,
                        columnNumber: 17
                    }, this);
                    $[40] = el.text;
                    $[41] = t18;
                    $[42] = t19;
                } else {
                    t19 = $[42];
                }
                return t19;
            }
        case "image":
            {
                let t15;
                if ($[43] !== el.fit || $[44] !== el.name || $[45] !== el.src) {
                    t15 = el.src ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(el.src),
                        alt: el.name,
                        draggable: false,
                        style: {
                            width: "100%",
                            height: "100%",
                            objectFit: el.fit || "cover",
                            display: "block"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 188,
                        columnNumber: 26
                    }, this) : null;
                    $[43] = el.fit;
                    $[44] = el.name;
                    $[45] = el.src;
                    $[46] = t15;
                } else {
                    t15 = $[46];
                }
                let t16;
                if ($[47] !== shell || $[48] !== t15) {
                    t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: shell,
                        children: t15
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 203,
                        columnNumber: 17
                    }, this);
                    $[47] = shell;
                    $[48] = t15;
                    $[49] = t16;
                } else {
                    t16 = $[49];
                }
                return t16;
            }
        case "product":
            {
                const p = product;
                let t15;
                if ($[50] !== p) {
                    t15 = p?.regularPrice && p.regularPrice > p.price ? Math.round((p.regularPrice - p.price) / p.regularPrice * 100) : 0;
                    $[50] = p;
                    $[51] = t15;
                } else {
                    t15 = $[51];
                }
                const save = t15;
                let t16;
                if ($[52] !== shell) {
                    t16 = {
                        ...shell,
                        display: "flex",
                        flexDirection: "column",
                        containerType: "inline-size"
                    };
                    $[52] = shell;
                    $[53] = t16;
                } else {
                    t16 = $[53];
                }
                let t17;
                if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
                    t17 = {
                        position: "relative",
                        flex: "1 1 62%",
                        background: "#f6f6f6",
                        overflow: "hidden"
                    };
                    $[54] = t17;
                } else {
                    t17 = $[54];
                }
                let t18;
                if ($[55] !== p) {
                    t18 = p ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(p.thumbnail),
                        alt: p.name,
                        draggable: false,
                        style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 251,
                        columnNumber: 21
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#9ca3af",
                            fontSize: "7cqw",
                            fontWeight: 700
                        },
                        children: "Bind a product"
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 256,
                        columnNumber: 19
                    }, this);
                    $[55] = p;
                    $[56] = t18;
                } else {
                    t18 = $[56];
                }
                let t19;
                if ($[57] !== save) {
                    t19 = save > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            position: "absolute",
                            top: "4cqw",
                            left: "4cqw",
                            background: "#ff3f33",
                            color: "#fff",
                            fontWeight: 800,
                            fontSize: "4.5cqw",
                            padding: "1cqw 3cqw",
                            borderRadius: "99cqw"
                        },
                        children: [
                            "Save ",
                            save,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 273,
                        columnNumber: 29
                    }, this);
                    $[57] = save;
                    $[58] = t19;
                } else {
                    t19 = $[58];
                }
                let t20;
                if ($[59] !== t18 || $[60] !== t19) {
                    t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t17,
                        children: [
                            t18,
                            t19
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 291,
                        columnNumber: 17
                    }, this);
                    $[59] = t18;
                    $[60] = t19;
                    $[61] = t20;
                } else {
                    t20 = $[61];
                }
                let t21;
                let t22;
                if ($[62] === Symbol.for("react.memo_cache_sentinel")) {
                    t21 = {
                        padding: "5cqw",
                        display: "flex",
                        flexDirection: "column",
                        gap: "2cqw"
                    };
                    t22 = {
                        fontSize: "6cqw",
                        fontWeight: 700,
                        color: "#1e1e1e",
                        lineHeight: 1.2,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                    };
                    $[62] = t21;
                    $[63] = t22;
                } else {
                    t21 = $[62];
                    t22 = $[63];
                }
                const t23 = p?.name || "Product name";
                let t24;
                if ($[64] !== t23) {
                    t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t22,
                        children: t23
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 325,
                        columnNumber: 17
                    }, this);
                    $[64] = t23;
                    $[65] = t24;
                } else {
                    t24 = $[65];
                }
                let t25;
                let t26;
                if ($[66] === Symbol.for("react.memo_cache_sentinel")) {
                    t25 = {
                        display: "flex",
                        alignItems: "baseline",
                        gap: "3cqw"
                    };
                    t26 = {
                        fontSize: "7.5cqw",
                        fontWeight: 800,
                        color: "#ff9149"
                    };
                    $[66] = t25;
                    $[67] = t26;
                } else {
                    t25 = $[66];
                    t26 = $[67];
                }
                let t27;
                if ($[68] !== p) {
                    t27 = p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(p.price) : "\u09F30";
                    $[68] = p;
                    $[69] = t27;
                } else {
                    t27 = $[69];
                }
                let t28;
                if ($[70] !== t27) {
                    t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: t26,
                        children: t27
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 360,
                        columnNumber: 17
                    }, this);
                    $[70] = t27;
                    $[71] = t28;
                } else {
                    t28 = $[71];
                }
                let t29;
                if ($[72] !== p) {
                    t29 = p?.regularPrice && p.regularPrice > p.price ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            fontSize: "5cqw",
                            color: "#9ca3af",
                            textDecoration: "line-through"
                        },
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(p.regularPrice)
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 368,
                        columnNumber: 63
                    }, this) : null;
                    $[72] = p;
                    $[73] = t29;
                } else {
                    t29 = $[73];
                }
                let t30;
                if ($[74] !== t28 || $[75] !== t29) {
                    t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t25,
                        children: [
                            t28,
                            t29
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 380,
                        columnNumber: 17
                    }, this);
                    $[74] = t28;
                    $[75] = t29;
                    $[76] = t30;
                } else {
                    t30 = $[76];
                }
                let t31;
                if ($[77] !== t24 || $[78] !== t30) {
                    t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t21,
                        children: [
                            t24,
                            t30
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 389,
                        columnNumber: 17
                    }, this);
                    $[77] = t24;
                    $[78] = t30;
                    $[79] = t31;
                } else {
                    t31 = $[79];
                }
                let t32;
                if ($[80] !== t16 || $[81] !== t20 || $[82] !== t31) {
                    t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t16,
                        children: [
                            t20,
                            t31
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 398,
                        columnNumber: 17
                    }, this);
                    $[80] = t16;
                    $[81] = t20;
                    $[82] = t31;
                    $[83] = t32;
                } else {
                    t32 = $[83];
                }
                return t32;
            }
        default:
            {
                let t15;
                if ($[84] !== shell) {
                    t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: shell
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 412,
                        columnNumber: 17
                    }, this);
                    $[84] = shell;
                    $[85] = t15;
                } else {
                    t15 = $[85];
                }
                return t15;
            }
    }
}
_c = ElementContent;
function DesignFrameRenderer(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(34);
    if ($[0] !== "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90") {
        for(let $i = 0; $i < 34; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90";
    }
    const { frame, mode: t1, products: t2, interactive: t3, showHidden: t4, className: t5 } = t0;
    const mode = t1 === undefined ? "desktop" : t1;
    let className;
    let h;
    let interactive;
    let showHidden;
    let t6;
    let w;
    if ($[1] !== frame || $[2] !== mode || $[3] !== t2 || $[4] !== t3 || $[5] !== t4 || $[6] !== t5) {
        const products = t2 === undefined ? [] : t2;
        interactive = t3 === undefined ? true : t3;
        showHidden = t4 === undefined ? false : t4;
        className = t5 === undefined ? "" : t5;
        let t7;
        if ($[13] !== frame || $[14] !== mode) {
            t7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["frameSize"])(frame, mode);
            $[13] = frame;
            $[14] = mode;
            $[15] = t7;
        } else {
            t7 = $[15];
        }
        ({ w, h } = t7);
        t6 = new Map(products.map(_DesignFrameRendererProductsMap));
        $[1] = frame;
        $[2] = mode;
        $[3] = t2;
        $[4] = t3;
        $[5] = t4;
        $[6] = t5;
        $[7] = className;
        $[8] = h;
        $[9] = interactive;
        $[10] = showHidden;
        $[11] = t6;
        $[12] = w;
    } else {
        className = $[7];
        h = $[8];
        interactive = $[9];
        showHidden = $[10];
        t6 = $[11];
        w = $[12];
    }
    const productMap = t6;
    const t7 = `${w} / ${h}`;
    const t8 = frame.background || "#ffffff";
    let t9;
    if ($[16] !== frame.bgImage) {
        t9 = frame.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(frame.bgImage)})` : undefined;
        $[16] = frame.bgImage;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] !== t7 || $[19] !== t8 || $[20] !== t9) {
        t10 = {
            position: "relative",
            width: "100%",
            aspectRatio: t7,
            containerType: "inline-size",
            background: t8,
            backgroundImage: t9,
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden"
        };
        $[18] = t7;
        $[19] = t8;
        $[20] = t9;
        $[21] = t10;
    } else {
        t10 = $[21];
    }
    let t11;
    if ($[22] !== frame || $[23] !== h || $[24] !== interactive || $[25] !== mode || $[26] !== productMap || $[27] !== showHidden || $[28] !== w) {
        t11 = frame.elements.map({
            "DesignFrameRenderer[frame.elements.map()]": (el)=>{
                if (!showHidden && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHiddenIn"])(el, mode)) {
                    return null;
                }
                const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(el, frame, mode);
                const style = {
                    position: "absolute",
                    left: `${box.x / w * 100}%`,
                    top: `${box.y / h * 100}%`,
                    width: `${box.w / w * 100}%`,
                    height: `${box.h / h * 100}%`,
                    transform: box.rotation ? `rotate(${box.rotation}deg)` : undefined,
                    opacity: el.opacity ?? 1
                };
                const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ElementContent, {
                    el: el,
                    frameWidth: w,
                    fontSize: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveFontSize"])(el, frame, mode),
                    product: el.productId ? productMap.get(el.productId) : undefined
                }, void 0, false, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 532,
                    columnNumber: 25
                }, this);
                const href = el.href || (el.type === "product" && el.productId ? `/products/${productMap.get(el.productId)?.slug || ""}` : "");
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: style,
                    children: interactive && href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: href,
                        style: {
                            display: "block",
                            width: "100%",
                            height: "100%"
                        },
                        children: content
                    }, void 0, false, {
                        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                        lineNumber: 534,
                        columnNumber: 70
                    }, this) : content
                }, el.id, false, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 534,
                    columnNumber: 16
                }, this);
            }
        }["DesignFrameRenderer[frame.elements.map()]"]);
        $[22] = frame;
        $[23] = h;
        $[24] = interactive;
        $[25] = mode;
        $[26] = productMap;
        $[27] = showHidden;
        $[28] = w;
        $[29] = t11;
    } else {
        t11 = $[29];
    }
    let t12;
    if ($[30] !== className || $[31] !== t10 || $[32] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: className,
            style: t10,
            children: t11
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 554,
            columnNumber: 11
        }, this);
        $[30] = className;
        $[31] = t10;
        $[32] = t11;
        $[33] = t12;
    } else {
        t12 = $[33];
    }
    return t12;
}
_c1 = DesignFrameRenderer;
/** Storefront wrapper: dedicated mobile artboard below md when the frame has a mobile layout. */ function _DesignFrameRendererProductsMap(p) {
    return [
        p.id,
        p
    ];
}
function ResponsiveDesignFrame(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(20);
    if ($[0] !== "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90") {
        for(let $i = 0; $i < 20; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bab62b83a96bf8b1f3816f4727e0e8f827799f3b7219378e148e50f95c6f0f90";
    }
    const { frame, products, className: t1 } = t0;
    const className = t1 === undefined ? "" : t1;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasMobileLayout"])(frame)) {
        let t2;
        if ($[1] !== className || $[2] !== frame || $[3] !== products) {
            t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
                frame: frame,
                products: products,
                className: className
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 586,
                columnNumber: 12
            }, this);
            $[1] = className;
            $[2] = frame;
            $[3] = products;
            $[4] = t2;
        } else {
            t2 = $[4];
        }
        return t2;
    }
    const t2 = `hidden md:block ${className}`;
    let t3;
    if ($[5] !== frame || $[6] !== products) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
            frame: frame,
            products: products,
            mode: "desktop"
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 599,
            columnNumber: 10
        }, this);
        $[5] = frame;
        $[6] = products;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== t2 || $[9] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 608,
            columnNumber: 10
        }, this);
        $[8] = t2;
        $[9] = t3;
        $[10] = t4;
    } else {
        t4 = $[10];
    }
    const t5 = `md:hidden ${className}`;
    let t6;
    if ($[11] !== frame || $[12] !== products) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
            frame: frame,
            products: products,
            mode: "mobile"
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 618,
            columnNumber: 10
        }, this);
        $[11] = frame;
        $[12] = products;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] !== t5 || $[15] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t5,
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 627,
            columnNumber: 10
        }, this);
        $[14] = t5;
        $[15] = t6;
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t8;
    if ($[17] !== t4 || $[18] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t4,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 636,
            columnNumber: 10
        }, this);
        $[17] = t4;
        $[18] = t7;
        $[19] = t8;
    } else {
        t8 = $[19];
    }
    return t8;
}
_c2 = ResponsiveDesignFrame;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ElementContent");
__turbopack_context__.k.register(_c1, "DesignFrameRenderer");
__turbopack_context__.k.register(_c2, "ResponsiveDesignFrame");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/HomeClient.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomeClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/StorefrontPageRenderer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$blockCatalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/blockCatalog.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$RecentPurchaseToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/RecentPurchaseToast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function HomeClient({ initialHome, initialBootstrap }) {
    _s();
    const { bootstrap: ctxBootstrap, settings: ctxSettings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const bootstrap = ctxBootstrap ?? initialBootstrap;
    const settings = ctxSettings ?? initialBootstrap.settings;
    const [justForYou, setJustForYou] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialHome.sections.justForYou);
    const [loadingMore, setLoadingMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasMore, setHasMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialHome.sections.justForYou.length < initialHome.sections.totalProductsCount);
    const handleLoadMore = async ()=>{
        setLoadingMore(true);
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])(`/api/products?skip=${justForYou.length}&take=10`);
            const existingIds = new Set(justForYou.map((p)=>p.id));
            const appended = (res.products || []).filter((p_0)=>!existingIds.has(p_0.id));
            const next = [
                ...justForYou,
                ...appended
            ];
            setJustForYou(next);
            setHasMore(next.length < res.total && appended.length > 0);
        } catch  {
            setHasMore(false);
        } finally{
            setLoadingMore(false);
        }
    };
    const sectionOrder = settings.homepageSections?.length ? settings.homepageSections : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$blockCatalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_HOMEPAGE_VISUAL_SECTIONS"];
    const catalogSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "HomeClient.useMemo[catalogSnapshot]": ()=>({
                topSelling: initialHome.sections.topSelling,
                allNaturalHoney: initialHome.sections.allNaturalHoney,
                premiumDates: initialHome.sections.premiumDates,
                cookingEssentials: initialHome.sections.cookingEssentials,
                organicCertified: initialHome.sections.organicCertified,
                comboDeals: initialHome.sections.comboDeals,
                justForYou,
                allProducts: initialHome.sections.allProducts.length ? initialHome.sections.allProducts : justForYou,
                testimonials: initialHome.testimonials,
                featuredCategories: bootstrap.featuredCategories || [],
                brands: bootstrap.brands || [],
                heroMain: bootstrap.banners.heroMain?.length ? bootstrap.banners.heroMain : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FALLBACK_HERO_MAIN"],
                heroSide: bootstrap.banners.heroSide?.[0] || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FALLBACK_HERO_SIDE"],
                midBanner: bootstrap.banners.midFull?.[0] || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FALLBACK_MID_BANNER"],
                designFrames: initialHome.designFrames,
                designProducts: initialHome.designProducts
            })
    }["HomeClient.useMemo[catalogSnapshot]"], [
        bootstrap,
        initialHome,
        justForYou
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pb-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                sections: sectionOrder,
                catalog: catalogSnapshot,
                hasMoreJustForYou: hasMore,
                loadingMoreJustForYou: loadingMore,
                onLoadMoreJustForYou: handleLoadMore
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeClient.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$RecentPurchaseToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                enabled: Boolean(settings.showRecentPurchaseToast),
                purchases: initialHome.recentPurchases
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeClient.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeClient.tsx",
        lineNumber: 66,
        columnNumber: 10
    }, this);
}
_s(HomeClient, "Wyk9Qov8fMb7cvmyqRuhBKGkWZg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = HomeClient;
var _c;
__turbopack_context__.k.register(_c, "HomeClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/home/RecentPurchaseToast.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RecentPurchaseToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function RecentPurchaseToast(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(27);
    if ($[0] !== "2a949813aec1c84524b9db597c0a6d05f8fb147de61547dc6f91e3dd011e6243") {
        for(let $i = 0; $i < 27; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2a949813aec1c84524b9db597c0a6d05f8fb147de61547dc6f91e3dd011e6243";
    }
    const { enabled, purchases } = t0;
    const [idx, setIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] !== dismissed || $[2] !== enabled || $[3] !== purchases.length) {
        t1 = ({
            "RecentPurchaseToast[useEffect()]": ()=>{
                if (!enabled || dismissed || purchases.length === 0) {
                    return;
                }
                let revealTimer = null;
                const showTimer = setTimeout({
                    "RecentPurchaseToast[useEffect() > setTimeout()]": ()=>setVisible(true)
                }["RecentPurchaseToast[useEffect() > setTimeout()]"], 6000);
                const cycle = setInterval({
                    "RecentPurchaseToast[useEffect() > setInterval()]": ()=>{
                        setVisible(false);
                        revealTimer = setTimeout({
                            "RecentPurchaseToast[useEffect() > setInterval() > setTimeout()]": ()=>{
                                setIdx({
                                    "RecentPurchaseToast[useEffect() > setInterval() > setTimeout() > setIdx()]": (i)=>(i + 1) % purchases.length
                                }["RecentPurchaseToast[useEffect() > setInterval() > setTimeout() > setIdx()]"]);
                                setVisible(true);
                            }
                        }["RecentPurchaseToast[useEffect() > setInterval() > setTimeout()]"], 2500);
                    }
                }["RecentPurchaseToast[useEffect() > setInterval()]"], 14000);
                return ()=>{
                    clearTimeout(showTimer);
                    clearInterval(cycle);
                    if (revealTimer) {
                        clearTimeout(revealTimer);
                    }
                };
            }
        })["RecentPurchaseToast[useEffect()]"];
        t2 = [
            enabled,
            dismissed,
            purchases.length
        ];
        $[1] = dismissed;
        $[2] = enabled;
        $[3] = purchases.length;
        $[4] = t1;
        $[5] = t2;
    } else {
        t1 = $[4];
        t2 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    const current = purchases[idx];
    if (!visible || dismissed || !current) {
        return null;
    }
    const t3 = `/products/${current.productSlug}`;
    let t4;
    if ($[6] !== current.productImage || $[7] !== current.productName) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: current.productImage,
            alt: current.productName,
            className: "w-full h-full object-cover"
        }, void 0, false, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 80,
            columnNumber: 10
        }, this);
        $[6] = current.productImage;
        $[7] = current.productName;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] !== t3 || $[10] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t3,
            className: "w-12 h-12 rounded-lg overflow-hidden border border-[#ede2d6] shrink-0",
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[9] = t3;
        $[10] = t4;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 text-[#168755] font-bold text-[10px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                    className: "w-3 h-3"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                    lineNumber: 98,
                    columnNumber: 88
                }, this),
                " Verified Order"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 98,
            columnNumber: 10
        }, this);
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== current.city || $[14] !== current.customerName) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-[#1e1e1e] font-semibold truncate",
            children: [
                current.customerName,
                " (",
                current.city,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 105,
            columnNumber: 10
        }, this);
        $[13] = current.city;
        $[14] = current.customerName;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    const t8 = `/products/${current.productSlug}`;
    let t9;
    if ($[16] !== current.productName || $[17] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t8,
            className: "text-[#b84e0a] font-medium truncate block hover:underline",
            children: [
                "bought ",
                current.productName
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 115,
            columnNumber: 10
        }, this);
        $[16] = current.productName;
        $[17] = t8;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] !== t7 || $[20] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-w-0 flex-1 text-xs",
            children: [
                t6,
                t7,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[19] = t7;
        $[20] = t9;
        $[21] = t10;
    } else {
        t10 = $[21];
    }
    let t11;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "RecentPurchaseToast[<button>.onClick]": ()=>setDismissed(true)
        })["RecentPurchaseToast[<button>.onClick]"];
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t11,
            "aria-label": "Dismiss notification",
            className: "text-[#8c8279] hover:text-[#1e1e1e] self-start",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                lineNumber: 142,
                columnNumber: 140
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 142,
            columnNumber: 11
        }, this);
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== t10 || $[25] !== t5) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed bottom-20 lg:bottom-5 left-4 z-40 max-w-[320px] bg-white border border-[#ede2d6] rounded-xl shadow-xl p-3 flex items-center gap-3",
            children: [
                t5,
                t10,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[24] = t10;
        $[25] = t5;
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    return t13;
}
_s(RecentPurchaseToast, "r5wwQuI+w/X5qCkMcv6OXf5EJos=");
_c = RecentPurchaseToast;
var _c;
__turbopack_context__.k.register(_c, "RecentPurchaseToast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/page-builder/CustomColumnsSection.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CustomColumnsSection,
    "layoutColumnWidths",
    ()=>layoutColumnWidths,
    "makeDefaultWidget",
    ()=>makeDefaultWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.js [app-client] (ecmascript) <export default as Code2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heading-2.js [app-client] (ecmascript) <export default as Heading2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/type.js [app-client] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/video.js [app-client] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-client] (ecmascript)");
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
const WIDGET_PALETTE = [
    {
        type: "heading",
        label: "Heading",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__["Heading2"]
    },
    {
        type: "text",
        label: "Rich Text",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"]
    },
    {
        type: "image",
        label: "Photo",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"]
    },
    {
        type: "button",
        label: "Button",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"]
    },
    {
        type: "product",
        label: "Live Product",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"]
    },
    {
        type: "icon_box",
        label: "Icon Feature",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"]
    },
    {
        type: "video",
        label: "YouTube Video",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"]
    },
    {
        type: "countdown",
        label: "Countdown",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"]
    },
    {
        type: "divider",
        label: "Divider / Space",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"]
    },
    {
        type: "html",
        label: "Custom HTML",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__["Code2"]
    }
];
function makeDefaultWidget(type, defaultProductId) {
    const id = `w-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    switch(type){
        case "heading":
            return {
                id,
                type,
                title: "Click to Edit Column Heading",
                fontSize: 24,
                fontWeight: 800,
                color: "#1e1e1e",
                align: "left"
            };
        case "text":
            return {
                id,
                type,
                content: "<p>Click directly on this paragraph to write your content, highlight words to format, or add bullet points.</p>",
                fontSize: 14,
                color: "#4b5563",
                align: "left"
            };
        case "image":
            return {
                id,
                type,
                imageUrl: "/media/banners/y7Wvj1794204237-light-1000x400.png",
                height: 220,
                borderRadius: 14
            };
        case "button":
            return {
                id,
                type,
                title: "Shop Collection →",
                href: "/shop",
                buttonVariant: "primary",
                align: "left",
                borderRadius: 10
            };
        case "product":
            return {
                id,
                type,
                productId: defaultProductId
            };
        case "icon_box":
            return {
                id,
                type,
                title: "100% Pure & Lab Certified",
                content: "Zero chemicals, zero added sugar, sourced directly from rural farms.",
                bgColor: "#FFF4EB",
                borderRadius: 14
            };
        case "video":
            return {
                id,
                type,
                href: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                height: 220,
                borderRadius: 14
            };
        case "countdown":
            return {
                id,
                type,
                title: "Offer Ends In:",
                countdownEndsAt: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 16)
            };
        case "divider":
            return {
                id,
                type,
                height: 24
            };
        case "html":
            return {
                id,
                type,
                content: '<div style="padding:12px;background:#f8fafc;border-radius:10px;font-size:13px;">Custom HTML / Embed Box</div>'
            };
    }
}
function layoutColumnWidths(layout) {
    switch(layout){
        case "100":
            return [
                100
            ];
        case "66-33":
            return [
                66.66,
                33.34
            ];
        case "33-66":
            return [
                33.34,
                66.66
            ];
        case "33-33-33":
            return [
                33.33,
                33.33,
                33.34
            ];
        case "25-50-25":
            return [
                25,
                50,
                25
            ];
        case "25-25-25-25":
            return [
                25,
                25,
                25,
                25
            ];
        case "50-50":
        default:
            return [
                50,
                50
            ];
    }
}
function CustomColumnsSection(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(41);
    if ($[0] !== "d43ba92c329328335fecaf3d57ee075b3af7552617f66d66dfec0a124bd064e1") {
        for(let $i = 0; $i < 41; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d43ba92c329328335fecaf3d57ee075b3af7552617f66d66dfec0a124bd064e1";
    }
    const { sec, editable, products, primaryColor, selectedWidgetRef, onSelectWidget, onSelectProduct, onUpdateSection } = t0;
    const [openAddMenuCol, setOpenAddMenuCol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== editable || $[2] !== onSelectProduct || $[3] !== onSelectWidget || $[4] !== onUpdateSection || $[5] !== openAddMenuCol || $[6] !== primaryColor || $[7] !== products || $[8] !== sec.bgColor || $[9] !== sec.bgGradient || $[10] !== sec.borderRadius || $[11] !== sec.columnGap || $[12] !== sec.columnLayout || $[13] !== sec.columnSlots || $[14] !== sec.innerPadding || $[15] !== selectedWidgetRef?.colId || $[16] !== selectedWidgetRef?.widgetId) {
        const widths = layoutColumnWidths(sec.columnLayout);
        let t5;
        if ($[21] !== sec.columnSlots) {
            t5 = ({
                "CustomColumnsSection[widths.map()]": (w, idx)=>{
                    const existing = sec.columnSlots?.[idx];
                    return existing ? {
                        ...existing,
                        widthPct: w
                    } : {
                        id: `col-${idx + 1}`,
                        widthPct: w,
                        widgets: []
                    };
                }
            })["CustomColumnsSection[widths.map()]"];
            $[21] = sec.columnSlots;
            $[22] = t5;
        } else {
            t5 = $[22];
        }
        const slots = widths.map(t5);
        let t6;
        if ($[23] !== onUpdateSection) {
            t6 = ({
                "CustomColumnsSection[commitSlots]": (nextSlots)=>{
                    onUpdateSection?.({
                        columnSlots: nextSlots
                    });
                }
            })["CustomColumnsSection[commitSlots]"];
            $[23] = onUpdateSection;
            $[24] = t6;
        } else {
            t6 = $[24];
        }
        const commitSlots = t6;
        const patchWidget = {
            "CustomColumnsSection[patchWidget]": (colIdx, wIdx, patch)=>{
                const next = slots.map({
                    "CustomColumnsSection[patchWidget > slots.map()]": (c, ci)=>ci !== colIdx ? c : {
                            ...c,
                            widgets: c.widgets.map({
                                "CustomColumnsSection[patchWidget > slots.map() > c.widgets.map()]": (w_0, wi)=>wi === wIdx ? {
                                        ...w_0,
                                        ...patch
                                    } : w_0
                            }["CustomColumnsSection[patchWidget > slots.map() > c.widgets.map()]"])
                        }
                }["CustomColumnsSection[patchWidget > slots.map()]"]);
                commitSlots(next);
            }
        }["CustomColumnsSection[patchWidget]"];
        const moveWidget = {
            "CustomColumnsSection[moveWidget]": (colIdx_0, wIdx_0, dir)=>{
                const target = wIdx_0 + dir;
                const list = slots[colIdx_0]?.widgets || [];
                if (target < 0 || target >= list.length) {
                    return;
                }
                const copy = [
                    ...list
                ];
                const [m] = copy.splice(wIdx_0, 1);
                copy.splice(target, 0, m);
                commitSlots(slots.map({
                    "CustomColumnsSection[moveWidget > slots.map()]": (c_0, ci_0)=>ci_0 === colIdx_0 ? {
                            ...c_0,
                            widgets: copy
                        } : c_0
                }["CustomColumnsSection[moveWidget > slots.map()]"]));
            }
        }["CustomColumnsSection[moveWidget]"];
        const duplicateWidget = {
            "CustomColumnsSection[duplicateWidget]": (colIdx_1, wIdx_1)=>{
                const list_0 = slots[colIdx_1]?.widgets || [];
                const src = list_0[wIdx_1];
                if (!src) {
                    return;
                }
                const clone = {
                    ...JSON.parse(JSON.stringify(src)),
                    id: `w-${Date.now().toString(36)}`
                };
                const nextList = [
                    ...list_0.slice(0, wIdx_1 + 1),
                    clone,
                    ...list_0.slice(wIdx_1 + 1)
                ];
                commitSlots(slots.map({
                    "CustomColumnsSection[duplicateWidget > slots.map()]": (c_1, ci_1)=>ci_1 === colIdx_1 ? {
                            ...c_1,
                            widgets: nextList
                        } : c_1
                }["CustomColumnsSection[duplicateWidget > slots.map()]"]));
                onSelectWidget?.({
                    colId: slots[colIdx_1].id,
                    widgetId: clone.id
                });
            }
        }["CustomColumnsSection[duplicateWidget]"];
        const removeWidget = {
            "CustomColumnsSection[removeWidget]": (colIdx_2, wIdx_2)=>{
                const nextList_0 = (slots[colIdx_2]?.widgets || []).filter({
                    "CustomColumnsSection[removeWidget > (anonymous)()]": (_, i)=>i !== wIdx_2
                }["CustomColumnsSection[removeWidget > (anonymous)()]"]);
                commitSlots(slots.map({
                    "CustomColumnsSection[removeWidget > slots.map()]": (c_2, ci_2)=>ci_2 === colIdx_2 ? {
                            ...c_2,
                            widgets: nextList_0
                        } : c_2
                }["CustomColumnsSection[removeWidget > slots.map()]"]));
                onSelectWidget?.(null);
            }
        }["CustomColumnsSection[removeWidget]"];
        const addWidgetToColumn = {
            "CustomColumnsSection[addWidgetToColumn]": (colIdx_3, type)=>{
                const nw = makeDefaultWidget(type, products[0]?.id);
                const next_0 = slots.map({
                    "CustomColumnsSection[addWidgetToColumn > slots.map()]": (c_3, ci_3)=>ci_3 === colIdx_3 ? {
                            ...c_3,
                            widgets: [
                                ...c_3.widgets,
                                nw
                            ]
                        } : c_3
                }["CustomColumnsSection[addWidgetToColumn > slots.map()]"]);
                commitSlots(next_0);
                setOpenAddMenuCol(null);
                onSelectWidget?.({
                    colId: slots[colIdx_3].id,
                    widgetId: nw.id
                });
            }
        }["CustomColumnsSection[addWidgetToColumn]"];
        const gap = sec.columnGap ?? 20;
        let t7;
        if ($[25] !== products) {
            t7 = new Map(products.map(_CustomColumnsSectionProductsMap));
            $[25] = products;
            $[26] = t7;
        } else {
            t7 = $[26];
        }
        const prodMap = t7;
        const t8 = sec.bgColor || "transparent";
        const t9 = sec.bgGradient || undefined;
        const t10 = sec.borderRadius !== undefined ? `${sec.borderRadius}px` : undefined;
        const t11 = sec.innerPadding !== undefined ? `${sec.innerPadding}px` : undefined;
        if ($[27] !== t10 || $[28] !== t11 || $[29] !== t8 || $[30] !== t9) {
            t4 = {
                backgroundColor: t8,
                backgroundImage: t9,
                borderRadius: t10,
                padding: t11
            };
            $[27] = t10;
            $[28] = t11;
            $[29] = t8;
            $[30] = t9;
            $[31] = t4;
        } else {
            t4 = $[31];
        }
        t1 = "flex flex-col lg:flex-row";
        const t12 = `${gap}px`;
        if ($[32] !== t12) {
            t2 = {
                gap: t12
            };
            $[32] = t12;
            $[33] = t2;
        } else {
            t2 = $[33];
        }
        t3 = slots.map({
            "CustomColumnsSection[slots.map()]": (col, colIdx_4)=>{
                const vAlign = col.verticalAlign === "center" ? "justify-center" : col.verticalAlign === "bottom" ? "justify-end" : "justify-start";
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        flexBasis: `${col.widthPct || 50}%`,
                        backgroundColor: col.bgColor || "transparent",
                        padding: col.padding !== undefined ? `${col.padding}px` : undefined,
                        borderRadius: col.borderRadius !== undefined ? `${col.borderRadius}px` : "14px"
                    },
                    className: `flex-1 min-w-0 flex flex-col gap-3.5 ${vAlign} ${editable ? "border border-dashed border-gray-300/90 p-3 bg-white/40 hover:border-[#ff9149]" : ""}`,
                    children: [
                        col.widgets.map({
                            "CustomColumnsSection[slots.map() > col.widgets.map()]": (w_1, wIdx_3)=>{
                                const isWidgetSel = editable && selectedWidgetRef?.colId === col.id && selectedWidgetRef?.widgetId === w_1.id;
                                const alignCls = w_1.align === "center" ? "text-center" : w_1.align === "right" ? "text-right" : "text-left";
                                const boundProduct = w_1.productId ? prodMap.get(w_1.productId) || products[0] : products[0];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: {
                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onClick]": (e)=>{
                                            if (!editable) {
                                                return;
                                            }
                                            e.stopPropagation();
                                            onSelectWidget?.({
                                                colId: col.id,
                                                widgetId: w_1.id
                                            });
                                        }
                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onClick]"],
                                    className: `relative group/wdg rounded-xl transition ${editable ? isWidgetSel ? "ring-2 ring-[#0d99ff] bg-blue-50/20" : "hover:ring-1 hover:ring-[#ff9149]/70" : ""}`,
                                    children: [
                                        editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            onClick: _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick,
                                            className: `absolute -top-3 right-2 z-30 flex items-center gap-0.5 bg-[#0f172a] text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow transition ${isWidgetSel ? "opacity-100" : "opacity-0 group-hover/wdg:opacity-100"}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#ff9149] uppercase mr-1",
                                                    children: w_1.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 375,
                                                    columnNumber: 570
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]": ()=>moveWidget(colIdx_4, wIdx_3, -1)
                                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]"],
                                                    className: "p-0.5 hover:text-[#ff9149]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 377,
                                                        columnNumber: 137
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 375,
                                                    columnNumber: 635
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]": ()=>moveWidget(colIdx_4, wIdx_3, 1)
                                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]"],
                                                    className: "p-0.5 hover:text-[#ff9149]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 379,
                                                        columnNumber: 137
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 377,
                                                    columnNumber: 177
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]": ()=>duplicateWidget(colIdx_4, wIdx_3)
                                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]"],
                                                    className: "p-0.5 hover:text-[#ff9149]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 381,
                                                        columnNumber: 137
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 379,
                                                    columnNumber: 179
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]": ()=>removeWidget(colIdx_4, wIdx_3)
                                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <button>.onClick]"],
                                                    className: "p-0.5 text-rose-300 hover:text-rose-400",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 150
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 381,
                                                    columnNumber: 174
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 375,
                                            columnNumber: 271
                                        }, this),
                                        w_1.type === "heading" && (editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            contentEditable: true,
                                            suppressContentEditableWarning: true,
                                            onClick: {
                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <h3>.onClick]": (e_1)=>{
                                                    e_1.stopPropagation();
                                                    onSelectWidget?.({
                                                        colId: col.id,
                                                        widgetId: w_1.id
                                                    });
                                                }
                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <h3>.onClick]"],
                                            onBlur: {
                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <h3>.onBlur]": (e_2)=>patchWidget(colIdx_4, wIdx_3, {
                                                        title: e_2.currentTarget.innerHTML
                                                    })
                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <h3>.onBlur]"],
                                            dangerouslySetInnerHTML: {
                                                __html: w_1.title || "Heading"
                                            },
                                            style: {
                                                fontSize: w_1.fontSize ? `${w_1.fontSize}px` : "24px",
                                                fontWeight: w_1.fontWeight || 800,
                                                color: w_1.color || "#1e1e1e"
                                            },
                                            className: `${alignCls} leading-tight outline-none cursor-text`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 383,
                                            columnNumber: 235
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            dangerouslySetInnerHTML: {
                                                __html: w_1.title || ""
                                            },
                                            style: {
                                                fontSize: w_1.fontSize ? `${w_1.fontSize}px` : "24px",
                                                fontWeight: w_1.fontWeight || 800,
                                                color: w_1.color || "#1e1e1e"
                                            },
                                            className: `${alignCls} leading-tight`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 401,
                                            columnNumber: 90
                                        }, this)),
                                        w_1.type === "text" && (editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            contentEditable: true,
                                            suppressContentEditableWarning: true,
                                            onClick: {
                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onClick]": (e_3)=>{
                                                    e_3.stopPropagation();
                                                    onSelectWidget?.({
                                                        colId: col.id,
                                                        widgetId: w_1.id
                                                    });
                                                }
                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onClick]"],
                                            onBlur: {
                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]": (e_4)=>patchWidget(colIdx_4, wIdx_3, {
                                                        content: e_4.currentTarget.innerHTML
                                                    })
                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]"],
                                            dangerouslySetInnerHTML: {
                                                __html: w_1.content || "<p>Write text...</p>"
                                            },
                                            style: {
                                                fontSize: w_1.fontSize ? `${w_1.fontSize}px` : "14px",
                                                color: w_1.color || "#4b5563"
                                            },
                                            className: `gb-rich-html ${alignCls} leading-relaxed outline-none cursor-text`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 407,
                                            columnNumber: 100
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            dangerouslySetInnerHTML: {
                                                __html: w_1.content || ""
                                            },
                                            style: {
                                                fontSize: w_1.fontSize ? `${w_1.fontSize}px` : "14px",
                                                color: w_1.color || "#4b5563"
                                            },
                                            className: `gb-rich-html ${alignCls} leading-relaxed`
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 424,
                                            columnNumber: 105
                                        }, this)),
                                        w_1.type === "image" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                height: w_1.height ? `${w_1.height}px` : "220px",
                                                borderRadius: w_1.borderRadius !== undefined ? `${w_1.borderRadius}px` : "14px"
                                            },
                                            className: "relative overflow-hidden bg-gray-100 group/wimg",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    src: w_1.imageUrl,
                                                    alt: w_1.title || "",
                                                    className: "w-full h-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 432,
                                                    columnNumber: 80
                                                }, this),
                                                editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    onClick: _CustomColumnsSectionSlotsMapColWidgetsMapLabelOnClick,
                                                    className: "absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/wimg:opacity-100 transition shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 432,
                                                            columnNumber: 486
                                                        }, this),
                                                        " Change Photo",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "file",
                                                            accept: "image/*",
                                                            className: "hidden",
                                                            onChange: {
                                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <input>.onChange]": async (ev)=>{
                                                                    const f = ev.target.files?.[0];
                                                                    if (!f) {
                                                                        return;
                                                                    }
                                                                    const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(f, "banners");
                                                                    patchWidget(colIdx_4, wIdx_3, {
                                                                        imageUrl: url
                                                                    });
                                                                }
                                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <input>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 432,
                                                            columnNumber: 533
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 432,
                                                    columnNumber: 186
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 429,
                                            columnNumber: 104
                                        }, this),
                                        w_1.type === "button" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: alignCls,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: editable ? "#" : w_1.href || "/shop",
                                                onClick: {
                                                    "CustomColumnsSection[slots.map() > col.widgets.map() > <Link>.onClick]": (e_6)=>editable && e_6.preventDefault()
                                                }["CustomColumnsSection[slots.map() > col.widgets.map() > <Link>.onClick]"],
                                                style: {
                                                    borderRadius: w_1.borderRadius !== undefined ? `${w_1.borderRadius}px` : "10px",
                                                    backgroundColor: w_1.buttonVariant === "dark" ? "#1e1e1e" : w_1.buttonVariant === "outline" ? "transparent" : w_1.bgColor || primaryColor,
                                                    color: w_1.buttonVariant === "outline" ? w_1.color || primaryColor : w_1.color || "#ffffff",
                                                    border: w_1.buttonVariant === "outline" ? `2px solid ${w_1.color || primaryColor}` : undefined
                                                },
                                                className: `${w_1.fullWidth ? "w-full justify-center" : "inline-flex"} items-center px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-xs hover:opacity-95 transition`,
                                                children: editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    contentEditable: true,
                                                    suppressContentEditableWarning: true,
                                                    onClick: _CustomColumnsSectionSlotsMapColWidgetsMapSpanOnClick,
                                                    onBlur: {
                                                        "CustomColumnsSection[slots.map() > col.widgets.map() > <span>.onBlur]": (e_8)=>patchWidget(colIdx_4, wIdx_3, {
                                                                title: e_8.currentTarget.innerText.trim()
                                                            })
                                                    }["CustomColumnsSection[slots.map() > col.widgets.map() > <span>.onBlur]"],
                                                    className: "outline-none cursor-text",
                                                    children: w_1.title || "Button"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 450,
                                                    columnNumber: 204
                                                }, this) : w_1.title || "Button"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 443,
                                                columnNumber: 170
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 443,
                                            columnNumber: 144
                                        }, this),
                                        w_1.type === "product" && boundProduct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            product: boundProduct,
                                            editorInteractive: editable,
                                            onEditorSelect: {
                                                "CustomColumnsSection[slots.map() > col.widgets.map() > <ProductCard>.onEditorSelect]": (prod)=>{
                                                    onSelectWidget?.({
                                                        colId: col.id,
                                                        widgetId: w_1.id
                                                    });
                                                    onSelectProduct?.(prod);
                                                }
                                            }["CustomColumnsSection[slots.map() > col.widgets.map() > <ProductCard>.onEditorSelect]"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 454,
                                            columnNumber: 246
                                        }, this),
                                        w_1.type === "icon_box" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                backgroundColor: w_1.bgColor || "#FFF4EB",
                                                borderRadius: w_1.borderRadius !== undefined ? `${w_1.borderRadius}px` : "14px"
                                            },
                                            className: "p-4 flex items-start gap-3 border border-gray-200/60",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                        className: "w-5 h-5",
                                                        style: {
                                                            color: primaryColor
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 465,
                                                        columnNumber: 184
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 85
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-1 min-w-0 flex-1",
                                                    children: editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                contentEditable: true,
                                                                suppressContentEditableWarning: true,
                                                                onClick: _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick2,
                                                                onBlur: {
                                                                    "CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]": (e_10)=>patchWidget(colIdx_4, wIdx_3, {
                                                                            title: e_10.currentTarget.innerText.trim()
                                                                        })
                                                                }["CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]"],
                                                                className: "font-extrabold text-sm text-[#1e1e1e] outline-none cursor-text",
                                                                children: w_1.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                                lineNumber: 467,
                                                                columnNumber: 88
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                contentEditable: true,
                                                                suppressContentEditableWarning: true,
                                                                onClick: _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick3,
                                                                onBlur: {
                                                                    "CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]": (e_12)=>patchWidget(colIdx_4, wIdx_3, {
                                                                            content: e_12.currentTarget.innerText.trim()
                                                                        })
                                                                }["CustomColumnsSection[slots.map() > col.widgets.map() > <div>.onBlur]"],
                                                                className: "text-xs text-gray-600 outline-none cursor-text",
                                                                children: w_1.content
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                                lineNumber: 471,
                                                                columnNumber: 190
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 467,
                                                        columnNumber: 86
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "font-extrabold text-sm text-[#1e1e1e]",
                                                                children: w_1.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                                lineNumber: 475,
                                                                columnNumber: 184
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-xs text-gray-600",
                                                                children: w_1.content
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                                lineNumber: 475,
                                                                columnNumber: 256
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 475,
                                                        columnNumber: 182
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 467,
                                                    columnNumber: 32
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 462,
                                            columnNumber: 139
                                        }, this),
                                        w_1.type === "video" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                height: w_1.height ? `${w_1.height}px` : "240px",
                                                borderRadius: w_1.borderRadius !== undefined ? `${w_1.borderRadius}px` : "14px"
                                            },
                                            className: "overflow-hidden bg-black",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                                src: w_1.href,
                                                title: w_1.title || "Video",
                                                className: "w-full h-full",
                                                allowFullScreen: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 478,
                                                columnNumber: 57
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 475,
                                            columnNumber: 356
                                        }, this),
                                        w_1.type === "countdown" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-3 rounded-xl bg-[#1e1e1e] text-white flex items-center justify-between gap-2 text-xs font-bold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: w_1.title || "Offer Ends Soon"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 310
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[#f8b400]",
                                                    children: w_1.countdownEndsAt ? new Date(w_1.countdownEndsAt).toLocaleDateString() : "24h Left"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 478,
                                                    columnNumber: 355
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 478,
                                            columnNumber: 196
                                        }, this),
                                        w_1.type === "divider" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                height: w_1.height || 24
                                            },
                                            className: "flex items-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-full border-t border-gray-200"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 480,
                                                columnNumber: 50
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 478,
                                            columnNumber: 526
                                        }, this),
                                        w_1.type === "html" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            dangerouslySetInnerHTML: {
                                                __html: w_1.content || ""
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 480,
                                            columnNumber: 132
                                        }, this)
                                    ]
                                }, w_1.id, true, {
                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                    lineNumber: 364,
                                    columnNumber: 22
                                }, this);
                            }
                        }["CustomColumnsSection[slots.map() > col.widgets.map()]"]),
                        editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: {
                                        "CustomColumnsSection[slots.map() > <button>.onClick]": (e_13)=>{
                                            e_13.stopPropagation();
                                            setOpenAddMenuCol(openAddMenuCol === col.id ? null : col.id);
                                        }
                                    }["CustomColumnsSection[slots.map() > <button>.onClick]"],
                                    className: "w-full py-2 rounded-xl border border-dashed border-gray-300 hover:border-[#ff9149] hover:bg-[#FFF4EB]/60 text-[11px] font-extrabold text-gray-600 hover:text-[#ff9149] inline-flex items-center justify-center gap-1 transition",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 489,
                                            columnNumber: 308
                                        }, this),
                                        " Add Widget to Column ",
                                        colIdx_4 + 1
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                    lineNumber: 484,
                                    columnNumber: 115
                                }, this),
                                openAddMenuCol === col.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: _CustomColumnsSectionSlotsMapDivOnClick,
                                    className: "mt-1.5 p-2 rounded-xl bg-white border border-gray-200 shadow-xl grid grid-cols-2 gap-1.5 z-40 relative",
                                    children: WIDGET_PALETTE.map({
                                        "CustomColumnsSection[slots.map() > WIDGET_PALETTE.map()]": (wp)=>{
                                            const Icon = wp.icon;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: {
                                                    "CustomColumnsSection[slots.map() > WIDGET_PALETTE.map() > <button>.onClick]": ()=>addWidgetToColumn(colIdx_4, wp.type)
                                                }["CustomColumnsSection[slots.map() > WIDGET_PALETTE.map() > <button>.onClick]"],
                                                className: "px-2.5 py-1.5 rounded-lg border border-gray-100 hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[11px] font-bold text-[#1e1e1e] inline-flex items-center gap-1.5 text-left",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                        className: "w-3.5 h-3.5 text-[#ff9149] shrink-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 494,
                                                        columnNumber: 283
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "truncate",
                                                        children: wp.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 494,
                                                        columnNumber: 339
                                                    }, this)
                                                ]
                                            }, wp.type, true, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 492,
                                                columnNumber: 26
                                            }, this);
                                        }
                                    }["CustomColumnsSection[slots.map() > WIDGET_PALETTE.map()]"])
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                    lineNumber: 489,
                                    columnNumber: 415
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                            lineNumber: 484,
                            columnNumber: 84
                        }, this)
                    ]
                }, col.id, true, {
                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                    lineNumber: 354,
                    columnNumber: 16
                }, this);
            }
        }["CustomColumnsSection[slots.map()]"]);
        $[1] = editable;
        $[2] = onSelectProduct;
        $[3] = onSelectWidget;
        $[4] = onUpdateSection;
        $[5] = openAddMenuCol;
        $[6] = primaryColor;
        $[7] = products;
        $[8] = sec.bgColor;
        $[9] = sec.bgGradient;
        $[10] = sec.borderRadius;
        $[11] = sec.columnGap;
        $[12] = sec.columnLayout;
        $[13] = sec.columnSlots;
        $[14] = sec.innerPadding;
        $[15] = selectedWidgetRef?.colId;
        $[16] = selectedWidgetRef?.widgetId;
        $[17] = t1;
        $[18] = t2;
        $[19] = t3;
        $[20] = t4;
    } else {
        t1 = $[17];
        t2 = $[18];
        t3 = $[19];
        t4 = $[20];
    }
    let t5;
    if ($[34] !== t1 || $[35] !== t2 || $[36] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            style: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
            lineNumber: 527,
            columnNumber: 10
        }, this);
        $[34] = t1;
        $[35] = t2;
        $[36] = t3;
        $[37] = t5;
    } else {
        t5 = $[37];
    }
    let t6;
    if ($[38] !== t4 || $[39] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: t4,
            children: t5
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
            lineNumber: 537,
            columnNumber: 10
        }, this);
        $[38] = t4;
        $[39] = t5;
        $[40] = t6;
    } else {
        t6 = $[40];
    }
    return t6;
}
_s(CustomColumnsSection, "uSaiC+KCxDXUs5qI5XN7bDxU0CQ=");
_c = CustomColumnsSection;
function _CustomColumnsSectionSlotsMapDivOnClick(e_14) {
    return e_14.stopPropagation();
}
function _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick3(e_11) {
    return e_11.stopPropagation();
}
function _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick2(e_9) {
    return e_9.stopPropagation();
}
function _CustomColumnsSectionSlotsMapColWidgetsMapSpanOnClick(e_7) {
    return e_7.stopPropagation();
}
function _CustomColumnsSectionSlotsMapColWidgetsMapLabelOnClick(e_5) {
    return e_5.stopPropagation();
}
function _CustomColumnsSectionSlotsMapColWidgetsMapDivOnClick(e_0) {
    return e_0.stopPropagation();
}
function _CustomColumnsSectionProductsMap(p) {
    return [
        p.id,
        p
    ];
}
var _c;
__turbopack_context__.k.register(_c, "CustomColumnsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/page-builder/FloatingFormatToolbar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FloatingFormatToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/bold.js [app-client] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eraser.js [app-client] (ecmascript) <export default as Eraser>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/highlighter.js [app-client] (ecmascript) <export default as Highlighter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/italic.js [app-client] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/link-2.js [app-client] (ecmascript) <export default as Link2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/strikethrough.js [app-client] (ecmascript) <export default as Strikethrough>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/underline.js [app-client] (ecmascript) <export default as Underline>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const TEXT_COLORS = [
    "#1e1e1e",
    "#1e1e1e",
    "#ff9149",
    "#168755",
    "#dc2626",
    "#2563eb",
    "#ffffff"
];
const BG_HIGHLIGHTS = [
    "#fef08a",
    "#FFF4EB",
    "#dcfce7",
    "#dbeafe",
    "transparent"
];
function FloatingFormatToolbar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(36);
    if ($[0] !== "84732ff33b26262bc14f7f2a6a146e480ef886cc3ca7ce6ef4d72aa14d9cbbab") {
        for(let $i = 0; $i < 36; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "84732ff33b26262bc14f7f2a6a146e480ef886cc3ca7ce6ef4d72aa14d9cbbab";
    }
    const { active } = t0;
    const [pos, setPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showColorMenu, setShowColorMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showHighlightMenu, setShowHighlightMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    let t2;
    if ($[1] !== active) {
        t1 = ({
            "FloatingFormatToolbar[useEffect()]": ()=>{
                if (!active) {
                    setPos(null);
                    return;
                }
                const updateSelection = {
                    "FloatingFormatToolbar[useEffect() > updateSelection]": ()=>{
                        const sel = window.getSelection();
                        if (!sel || sel.isCollapsed || sel.rangeCount === 0 || !sel.toString().trim()) {
                            setPos(null);
                            setShowColorMenu(false);
                            setShowHighlightMenu(false);
                            return;
                        }
                        const anchorEl = sel.anchorNode instanceof HTMLElement ? sel.anchorNode : sel.anchorNode?.parentElement || null;
                        const editableHost = anchorEl?.closest?.("[contenteditable=\"true\"]");
                        if (!editableHost) {
                            setPos(null);
                            return;
                        }
                        const rect = sel.getRangeAt(0).getBoundingClientRect();
                        if (rect.width === 0 && rect.height === 0) {
                            setPos(null);
                            return;
                        }
                        setPos({
                            top: Math.max(12, rect.top - 48),
                            left: Math.min(window.innerWidth - 220, Math.max(160, rect.left + rect.width / 2))
                        });
                    }
                }["FloatingFormatToolbar[useEffect() > updateSelection]"];
                document.addEventListener("selectionchange", updateSelection);
                window.addEventListener("scroll", updateSelection, true);
                return ()=>{
                    document.removeEventListener("selectionchange", updateSelection);
                    window.removeEventListener("scroll", updateSelection, true);
                };
            }
        })["FloatingFormatToolbar[useEffect()]"];
        t2 = [
            active
        ];
        $[1] = active;
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!active || !pos) {
        return null;
    }
    const exec = _FloatingFormatToolbarExec;
    let t3;
    if ($[4] !== pos.left || $[5] !== pos.top) {
        t3 = {
            top: pos.top,
            left: pos.left
        };
        $[4] = pos.left;
        $[5] = pos.top;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>exec("bold")
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Bold (Ctrl+B)",
            onClick: t4,
            className: "p-1.5 rounded-lg hover:bg-white/15",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 106,
                columnNumber: 114
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 106,
            columnNumber: 10
        }, this);
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>exec("italic")
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Italic (Ctrl+I)",
            onClick: t6,
            className: "p-1.5 rounded-lg hover:bg-white/15",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 122,
                columnNumber: 116
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>exec("underline")
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[11] = t8;
    } else {
        t8 = $[11];
    }
    let t9;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Underline (Ctrl+U)",
            onClick: t8,
            className: "p-1.5 rounded-lg hover:bg-white/15",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 138,
                columnNumber: 119
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 138,
            columnNumber: 10
        }, this);
        $[12] = t9;
    } else {
        t9 = $[12];
    }
    let t10;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>exec("strikeThrough")
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    let t12;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Strikethrough",
            onClick: t10,
            className: "p-1.5 rounded-lg hover:bg-white/15",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__["Strikethrough"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 155,
                columnNumber: 116
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 155,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "w-px h-4 bg-white/20 mx-0.5"
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[14] = t11;
        $[15] = t12;
    } else {
        t11 = $[14];
        t12 = $[15];
    }
    let t13;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>{
                setShowColorMenu(_FloatingFormatToolbarButtonOnClickSetShowColorMenu);
                setShowHighlightMenu(false);
            }
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[16] = t13;
    } else {
        t13 = $[16];
    }
    let t14;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Text Color",
            onClick: t13,
            className: "px-2 py-1 rounded-lg hover:bg-white/15 font-extrabold inline-flex items-center gap-1",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "underline decoration-[#ff9149] decoration-2",
                children: "A"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 177,
                columnNumber: 163
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[17] = t14;
    } else {
        t14 = $[17];
    }
    let t15;
    if ($[18] !== showColorMenu) {
        t15 = showColorMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5",
            children: TEXT_COLORS.map({
                "FloatingFormatToolbar[TEXT_COLORS.map()]": (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "FloatingFormatToolbar[TEXT_COLORS.map() > <button>.onClick]": ()=>{
                                exec("foreColor", c);
                                setShowColorMenu(false);
                            }
                        }["FloatingFormatToolbar[TEXT_COLORS.map() > <button>.onClick]"],
                        style: {
                            backgroundColor: c
                        },
                        className: "w-5 h-5 rounded-full border border-white/40 hover:scale-110 transition"
                    }, c, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 185,
                        columnNumber: 58
                    }, this)
            }["FloatingFormatToolbar[TEXT_COLORS.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 184,
            columnNumber: 28
        }, this);
        $[18] = showColorMenu;
        $[19] = t15;
    } else {
        t15 = $[19];
    }
    let t16;
    if ($[20] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            children: [
                t14,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[20] = t15;
        $[21] = t16;
    } else {
        t16 = $[21];
    }
    let t17;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>{
                setShowHighlightMenu(_FloatingFormatToolbarButtonOnClickSetShowHighlightMenu);
                setShowColorMenu(false);
            }
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[22] = t17;
    } else {
        t17 = $[22];
    }
    let t18;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Highlight Background",
            onClick: t17,
            className: "p-1.5 rounded-lg hover:bg-white/15 text-amber-300",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__["Highlighter"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 221,
                columnNumber: 138
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[23] = t18;
    } else {
        t18 = $[23];
    }
    let t19;
    if ($[24] !== showHighlightMenu) {
        t19 = showHighlightMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5",
            children: BG_HIGHLIGHTS.map({
                "FloatingFormatToolbar[BG_HIGHLIGHTS.map()]": (c_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: {
                            "FloatingFormatToolbar[BG_HIGHLIGHTS.map() > <button>.onClick]": ()=>{
                                exec("hiliteColor", c_0);
                                setShowHighlightMenu(false);
                            }
                        }["FloatingFormatToolbar[BG_HIGHLIGHTS.map() > <button>.onClick]"],
                        style: {
                            backgroundColor: c_0 === "transparent" ? "#334155" : c_0
                        },
                        className: "w-5 h-5 rounded border border-white/40 hover:scale-110 transition text-[9px] font-bold text-white",
                        children: c_0 === "transparent" ? "\xD7" : ""
                    }, c_0, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 229,
                        columnNumber: 62
                    }, this)
            }["FloatingFormatToolbar[BG_HIGHLIGHTS.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 228,
            columnNumber: 32
        }, this);
        $[24] = showHighlightMenu;
        $[25] = t19;
    } else {
        t19 = $[25];
    }
    let t20;
    if ($[26] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, this);
        $[26] = t19;
        $[27] = t20;
    } else {
        t20 = $[27];
    }
    let t21;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>{
                const url = window.prompt("Enter link URL (e.g. /shop or https://...):", "/shop");
                if (url) {
                    exec("createLink", url);
                }
            }
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[28] = t21;
    } else {
        t21 = $[28];
    }
    let t22;
    if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Insert Link",
            onClick: t21,
            className: "p-1.5 rounded-lg hover:bg-white/15",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__["Link2"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 267,
                columnNumber: 114
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 267,
            columnNumber: 11
        }, this);
        $[29] = t22;
    } else {
        t22 = $[29];
    }
    let t23;
    if ($[30] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = ({
            "FloatingFormatToolbar[<button>.onClick]": ()=>exec("removeFormat")
        })["FloatingFormatToolbar[<button>.onClick]"];
        $[30] = t23;
    } else {
        t23 = $[30];
    }
    let t24;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            title: "Clear Formatting",
            onClick: t23,
            className: "p-1.5 rounded-lg hover:bg-white/15 text-gray-300",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__["Eraser"], {
                className: "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 283,
                columnNumber: 133
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 283,
            columnNumber: 11
        }, this);
        $[31] = t24;
    } else {
        t24 = $[31];
    }
    let t25;
    if ($[32] !== t16 || $[33] !== t20 || $[34] !== t3) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: t3,
            onMouseDown: _FloatingFormatToolbarDivOnMouseDown,
            className: "fixed -translate-x-1/2 z-[120] bg-[#0f172a] text-white rounded-xl px-2 py-1.5 shadow-2xl border border-white/15 flex items-center gap-1 text-xs",
            children: [
                t5,
                t7,
                t9,
                t11,
                t12,
                t16,
                t20,
                t22,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
            lineNumber: 290,
            columnNumber: 11
        }, this);
        $[32] = t16;
        $[33] = t20;
        $[34] = t3;
        $[35] = t25;
    } else {
        t25 = $[35];
    }
    return t25;
}
_s(FloatingFormatToolbar, "LrAEQqKsZVWc+pI8R3U9U8twHus=");
_c = FloatingFormatToolbar;
function _FloatingFormatToolbarButtonOnClickSetShowHighlightMenu(v_0) {
    return !v_0;
}
function _FloatingFormatToolbarButtonOnClickSetShowColorMenu(v) {
    return !v;
}
function _FloatingFormatToolbarDivOnMouseDown(e) {
    e.preventDefault();
    e.stopPropagation();
}
function _FloatingFormatToolbarExec(cmd, value) {
    document.execCommand(cmd, false, value);
    const sel_0 = window.getSelection();
    const anchorEl_0 = sel_0?.anchorNode instanceof HTMLElement ? sel_0.anchorNode : sel_0?.anchorNode?.parentElement || null;
    const host = anchorEl_0?.closest?.("[contenteditable=\"true\"]");
    if (host) {
        host.dispatchEvent(new Event("input", {
            bubbles: true
        }));
    }
}
var _c;
__turbopack_context__.k.register(_c, "FloatingFormatToolbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/page-builder/InlineFreeformCanvas.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>InlineFreeformCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/rotate-cw.js [app-client] (ecmascript) <export default as RotateCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/design/DesignFrameRenderer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function InlineFreeformCanvas(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(72);
    if ($[0] !== "309a623398748dafda059d116ef3f12372c82dcd318dda1d5c9b2b8d5e725e26") {
        for(let $i = 0; $i < 72; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "309a623398748dafda059d116ef3f12372c82dcd318dda1d5c9b2b8d5e725e26";
    }
    const { sec, editable, viewportMode: t1, products, selectedElementId, onSelectElement, onUpdateSection } = t0;
    const viewportMode = t1 === undefined ? "desktop" : t1;
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            x: [],
            y: []
        };
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const [guides, setGuides] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    const [editingTextId, setEditingTextId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t3;
    if ($[2] !== sec.freeformElements) {
        t3 = Array.isArray(sec.freeformElements) ? sec.freeformElements : [];
        $[2] = sec.freeformElements;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const elements = t3;
    const t4 = sec.title || "Custom Canvas";
    const t5 = sec.canvasHeight || 440;
    const t6 = sec.mobileCanvasHeight || 580;
    const t7 = sec.bgGradient || sec.bgColor || "#FFF4EB";
    const t8 = sec.bgImage || null;
    let t9;
    if ($[4] !== elements || $[5] !== sec.id || $[6] !== t4 || $[7] !== t5 || $[8] !== t6 || $[9] !== t7 || $[10] !== t8) {
        t9 = {
            id: 0,
            name: t4,
            slug: sec.id,
            width: 1200,
            height: t5,
            mobileHeight: t6,
            background: t7,
            bgImage: t8,
            elements,
            isPublished: true
        };
        $[4] = elements;
        $[5] = sec.id;
        $[6] = t4;
        $[7] = t5;
        $[8] = t6;
        $[9] = t7;
        $[10] = t8;
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    const syntheticFrame = t9;
    let t10;
    if ($[12] !== products) {
        t10 = products.map(_InlineFreeformCanvasProductsMap);
        $[12] = products;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    const designProducts = t10;
    const mode = viewportMode === "mobile" ? "mobile" : "desktop";
    const frameW = mode === "mobile" ? 390 : 1200;
    const frameH = mode === "mobile" ? syntheticFrame.mobileHeight : syntheticFrame.height;
    let t11;
    let t12;
    if ($[14] !== editable || $[15] !== editingTextId || $[16] !== elements || $[17] !== mode || $[18] !== onSelectElement || $[19] !== onUpdateSection || $[20] !== selectedElementId || $[21] !== syntheticFrame) {
        t11 = ({
            "InlineFreeformCanvas[useEffect()]": ()=>{
                if (!editable || !selectedElementId || !onUpdateSection || editingTextId) {
                    return;
                }
                const onKey = {
                    "InlineFreeformCanvas[useEffect() > onKey]": (e)=>{
                        const t = e.target;
                        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) {
                            return;
                        }
                        const target = elements.find({
                            "InlineFreeformCanvas[useEffect() > onKey > elements.find()]": (el)=>el.id === selectedElementId
                        }["InlineFreeformCanvas[useEffect() > onKey > elements.find()]"]);
                        if (!target) {
                            return;
                        }
                        if (e.key === "Delete" || e.key === "Backspace") {
                            e.preventDefault();
                            if (target.locked) {
                                return;
                            }
                            onUpdateSection({
                                freeformElements: elements.filter({
                                    "InlineFreeformCanvas[useEffect() > onKey > elements.filter()]": (el_0)=>el_0.id !== selectedElementId
                                }["InlineFreeformCanvas[useEffect() > onKey > elements.filter()]"])
                            });
                            onSelectElement?.(null);
                            return;
                        }
                        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
                            e.preventDefault();
                            const clone = {
                                ...JSON.parse(JSON.stringify(target)),
                                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                                name: `${target.name} Copy`,
                                x: target.x + 24,
                                y: target.y + 24
                            };
                            onUpdateSection({
                                freeformElements: [
                                    ...elements,
                                    clone
                                ]
                            });
                            onSelectElement?.(clone.id);
                            return;
                        }
                        if ([
                            "ArrowUp",
                            "ArrowDown",
                            "ArrowLeft",
                            "ArrowRight"
                        ].includes(e.key)) {
                            if (target.locked) {
                                return;
                            }
                            e.preventDefault();
                            const step = e.shiftKey ? 10 : 1;
                            const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
                            const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
                            const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(target, syntheticFrame, mode);
                            const nx = box.x + dx;
                            const ny = box.y + dy;
                            onUpdateSection({
                                freeformElements: elements.map({
                                    "InlineFreeformCanvas[useEffect() > onKey > elements.map()]": (item)=>{
                                        if (item.id !== target.id) {
                                            return item;
                                        }
                                        if (mode === "mobile") {
                                            return {
                                                ...item,
                                                mobile: {
                                                    ...item.mobile,
                                                    ...box,
                                                    x: nx,
                                                    y: ny
                                                }
                                            };
                                        }
                                        return {
                                            ...item,
                                            x: nx,
                                            y: ny
                                        };
                                    }
                                }["InlineFreeformCanvas[useEffect() > onKey > elements.map()]"])
                            });
                        }
                    }
                }["InlineFreeformCanvas[useEffect() > onKey]"];
                window.addEventListener("keydown", onKey);
                return ()=>window.removeEventListener("keydown", onKey);
            }
        })["InlineFreeformCanvas[useEffect()]"];
        t12 = [
            editable,
            editingTextId,
            elements,
            mode,
            onSelectElement,
            onUpdateSection,
            selectedElementId,
            syntheticFrame
        ];
        $[14] = editable;
        $[15] = editingTextId;
        $[16] = elements;
        $[17] = mode;
        $[18] = onSelectElement;
        $[19] = onUpdateSection;
        $[20] = selectedElementId;
        $[21] = syntheticFrame;
        $[22] = t11;
        $[23] = t12;
    } else {
        t11 = $[22];
        t12 = $[23];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t11, t12);
    if (!editable || !onUpdateSection) {
        const t13 = sec.borderRadius ?? 20;
        let t14;
        if ($[24] !== t13) {
            t14 = {
                borderRadius: t13
            };
            $[24] = t13;
            $[25] = t14;
        } else {
            t14 = $[25];
        }
        let t15;
        if ($[26] !== designProducts || $[27] !== syntheticFrame) {
            t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveDesignFrame"], {
                frame: syntheticFrame,
                products: designProducts
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                lineNumber: 228,
                columnNumber: 13
            }, this);
            $[26] = designProducts;
            $[27] = syntheticFrame;
            $[28] = t15;
        } else {
            t15 = $[28];
        }
        let t16;
        if ($[29] !== t14 || $[30] !== t15) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: t14,
                className: "overflow-hidden",
                children: t15
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                lineNumber: 237,
                columnNumber: 13
            }, this);
            $[29] = t14;
            $[30] = t15;
            $[31] = t16;
        } else {
            t16 = $[31];
        }
        return t16;
    }
    let t13;
    if ($[32] !== designProducts || $[33] !== editingTextId || $[34] !== elements || $[35] !== frameH || $[36] !== frameW || $[37] !== guides.hud || $[38] !== guides.x || $[39] !== guides.y || $[40] !== mode || $[41] !== onSelectElement || $[42] !== onUpdateSection || $[43] !== sec.borderRadius || $[44] !== selectedElementId || $[45] !== syntheticFrame) {
        const prodMap = new Map(designProducts.map(_InlineFreeformCanvasDesignProductsMap));
        let t14;
        if ($[47] !== onUpdateSection) {
            t14 = ({
                "InlineFreeformCanvas[commitEls]": (next)=>{
                    onUpdateSection({
                        freeformElements: next
                    });
                }
            })["InlineFreeformCanvas[commitEls]"];
            $[47] = onUpdateSection;
            $[48] = t14;
        } else {
            t14 = $[48];
        }
        const commitEls = t14;
        const startDrag = {
            "InlineFreeformCanvas[startDrag]": (e_0, el_1)=>{
                e_0.stopPropagation();
                onSelectElement?.(el_1.id);
                if (el_1.locked || editingTextId === el_1.id || !stageRef.current) {
                    return;
                }
                const rect = stageRef.current.getBoundingClientRect();
                const scale = rect.width / frameW;
                const startX = e_0.clientX;
                const startY = e_0.clientY;
                const startBox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(el_1, syntheticFrame, mode);
                const xTargets = [
                    0,
                    frameW / 2,
                    frameW
                ];
                const yTargets = [
                    0,
                    frameH / 2,
                    frameH
                ];
                for (const sib of elements){
                    if (sib.id === el_1.id || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHiddenIn"])(sib, mode)) {
                        continue;
                    }
                    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(sib, syntheticFrame, mode);
                    xTargets.push(b.x, b.x + b.w / 2, b.x + b.w);
                    yTargets.push(b.y, b.y + b.h / 2, b.y + b.h);
                }
                const onMove = {
                    "InlineFreeformCanvas[startDrag > onMove]": (ev)=>{
                        const dx_0 = (ev.clientX - startX) / scale;
                        const dy_0 = (ev.clientY - startY) / scale;
                        let nx_0 = Math.round(startBox.x + dx_0);
                        let ny_0 = Math.round(startBox.y + dy_0);
                        const gx = [];
                        const gy = [];
                        for (const tx of xTargets){
                            if (Math.abs(nx_0 - tx) <= 6) {
                                nx_0 = Math.round(tx);
                                gx.push(tx);
                                break;
                            }
                            if (Math.abs(nx_0 + startBox.w / 2 - tx) <= 6) {
                                nx_0 = Math.round(tx - startBox.w / 2);
                                gx.push(tx);
                                break;
                            }
                            if (Math.abs(nx_0 + startBox.w - tx) <= 6) {
                                nx_0 = Math.round(tx - startBox.w);
                                gx.push(tx);
                                break;
                            }
                        }
                        for (const ty of yTargets){
                            if (Math.abs(ny_0 - ty) <= 6) {
                                ny_0 = Math.round(ty);
                                gy.push(ty);
                                break;
                            }
                            if (Math.abs(ny_0 + startBox.h / 2 - ty) <= 6) {
                                ny_0 = Math.round(ty - startBox.h / 2);
                                gy.push(ty);
                                break;
                            }
                            if (Math.abs(ny_0 + startBox.h - ty) <= 6) {
                                ny_0 = Math.round(ty - startBox.h);
                                gy.push(ty);
                                break;
                            }
                        }
                        setGuides({
                            x: gx,
                            y: gy,
                            hud: `X: ${nx_0}  Y: ${ny_0}`
                        });
                        commitEls(elements.map({
                            "InlineFreeformCanvas[startDrag > onMove > elements.map()]": (item_0)=>{
                                if (item_0.id !== el_1.id) {
                                    return item_0;
                                }
                                if (mode === "mobile") {
                                    return {
                                        ...item_0,
                                        mobile: {
                                            ...item_0.mobile,
                                            ...startBox,
                                            x: nx_0,
                                            y: ny_0
                                        }
                                    };
                                }
                                return {
                                    ...item_0,
                                    x: nx_0,
                                    y: ny_0
                                };
                            }
                        }["InlineFreeformCanvas[startDrag > onMove > elements.map()]"]));
                    }
                }["InlineFreeformCanvas[startDrag > onMove]"];
                const onUp = {
                    "InlineFreeformCanvas[startDrag > onUp]": ()=>{
                        setGuides({
                            x: [],
                            y: []
                        });
                        window.removeEventListener("mousemove", onMove);
                        window.removeEventListener("mouseup", onUp);
                    }
                }["InlineFreeformCanvas[startDrag > onUp]"];
                window.addEventListener("mousemove", onMove);
                window.addEventListener("mouseup", onUp);
            }
        }["InlineFreeformCanvas[startDrag]"];
        const startResize = {
            "InlineFreeformCanvas[startResize]": (e_1, el_2, dir)=>{
                e_1.stopPropagation();
                e_1.preventDefault();
                if (el_2.locked || !stageRef.current) {
                    return;
                }
                const rect_0 = stageRef.current.getBoundingClientRect();
                const scale_0 = rect_0.width / frameW;
                const startX_0 = e_1.clientX;
                const startY_0 = e_1.clientY;
                const sb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(el_2, syntheticFrame, mode);
                const onMove_0 = {
                    "InlineFreeformCanvas[startResize > onMove_0]": (ev_0)=>{
                        const dx_1 = (ev_0.clientX - startX_0) / scale_0;
                        const dy_1 = (ev_0.clientY - startY_0) / scale_0;
                        const { x: t15, y: t16, w: t17, h: t18 } = sb;
                        let x = t15;
                        let y = t16;
                        let w = t17;
                        let h = t18;
                        if (dir.includes("e")) {
                            w = Math.max(20, Math.round(sb.w + dx_1));
                        }
                        if (dir.includes("s")) {
                            h = Math.max(16, Math.round(sb.h + dy_1));
                        }
                        if (dir.includes("w")) {
                            const nw = Math.max(20, Math.round(sb.w - dx_1));
                            x = Math.round(sb.x + (sb.w - nw));
                            w = nw;
                        }
                        if (dir.includes("n")) {
                            const nh = Math.max(16, Math.round(sb.h - dy_1));
                            y = Math.round(sb.y + (sb.h - nh));
                            h = nh;
                        }
                        setGuides({
                            x: [],
                            y: [],
                            hud: `${w} × ${h} px`
                        });
                        commitEls(elements.map({
                            "InlineFreeformCanvas[startResize > onMove_0 > elements.map()]": (item_1)=>{
                                if (item_1.id !== el_2.id) {
                                    return item_1;
                                }
                                if (mode === "mobile") {
                                    return {
                                        ...item_1,
                                        mobile: {
                                            ...item_1.mobile,
                                            x,
                                            y,
                                            w,
                                            h
                                        }
                                    };
                                }
                                return {
                                    ...item_1,
                                    x,
                                    y,
                                    w,
                                    h
                                };
                            }
                        }["InlineFreeformCanvas[startResize > onMove_0 > elements.map()]"]));
                    }
                }["InlineFreeformCanvas[startResize > onMove_0]"];
                const onUp_0 = {
                    "InlineFreeformCanvas[startResize > onUp_0]": ()=>{
                        setGuides({
                            x: [],
                            y: []
                        });
                        window.removeEventListener("mousemove", onMove_0);
                        window.removeEventListener("mouseup", onUp_0);
                    }
                }["InlineFreeformCanvas[startResize > onUp_0]"];
                window.addEventListener("mousemove", onMove_0);
                window.addEventListener("mouseup", onUp_0);
            }
        }["InlineFreeformCanvas[startResize]"];
        const startRotate = {
            "InlineFreeformCanvas[startRotate]": (e_2, el_3)=>{
                e_2.stopPropagation();
                e_2.preventDefault();
                if (el_3.locked || !stageRef.current) {
                    return;
                }
                const stageRect = stageRef.current.getBoundingClientRect();
                const box_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(el_3, syntheticFrame, mode);
                const cx = stageRect.left + (box_0.x + box_0.w / 2) / frameW * stageRect.width;
                const cy = stageRect.top + (box_0.y + box_0.h / 2) / frameH * stageRect.height;
                const onMove_1 = {
                    "InlineFreeformCanvas[startRotate > onMove_1]": (ev_1)=>{
                        let deg = Math.round(Math.atan2(ev_1.clientY - cy, ev_1.clientX - cx) * 180 / Math.PI + 90);
                        for (const snapDeg of [
                            -180,
                            -135,
                            -90,
                            -45,
                            0,
                            45,
                            90,
                            135,
                            180
                        ]){
                            if (Math.abs(deg - snapDeg) <= 4) {
                                deg = snapDeg;
                            }
                        }
                        setGuides({
                            x: [],
                            y: [],
                            hud: `${deg}°`
                        });
                        commitEls(elements.map({
                            "InlineFreeformCanvas[startRotate > onMove_1 > elements.map()]": (item_2)=>{
                                if (item_2.id !== el_3.id) {
                                    return item_2;
                                }
                                if (mode === "mobile") {
                                    return {
                                        ...item_2,
                                        mobile: {
                                            ...item_2.mobile,
                                            ...box_0,
                                            rotation: deg
                                        }
                                    };
                                }
                                return {
                                    ...item_2,
                                    rotation: deg
                                };
                            }
                        }["InlineFreeformCanvas[startRotate > onMove_1 > elements.map()]"]));
                    }
                }["InlineFreeformCanvas[startRotate > onMove_1]"];
                const onUp_1 = {
                    "InlineFreeformCanvas[startRotate > onUp_1]": ()=>{
                        setGuides({
                            x: [],
                            y: []
                        });
                        window.removeEventListener("mousemove", onMove_1);
                        window.removeEventListener("mouseup", onUp_1);
                    }
                }["InlineFreeformCanvas[startRotate > onUp_1]"];
                window.addEventListener("mousemove", onMove_1);
                window.addEventListener("mouseup", onUp_1);
            }
        }["InlineFreeformCanvas[startRotate]"];
        let t19;
        if ($[49] !== frameW) {
            t19 = ({
                "InlineFreeformCanvas[cq]": (px)=>`${(px / frameW * 100).toFixed(3)}cqw`
            })["InlineFreeformCanvas[cq]"];
            $[49] = frameW;
            $[50] = t19;
        } else {
            t19 = $[50];
        }
        const cq = t19;
        let t20;
        if ($[51] !== onSelectElement) {
            t20 = ({
                "InlineFreeformCanvas[<div>.onClick]": ()=>{
                    onSelectElement?.(null);
                    setEditingTextId(null);
                }
            })["InlineFreeformCanvas[<div>.onClick]"];
            $[51] = onSelectElement;
            $[52] = t20;
        } else {
            t20 = $[52];
        }
        const t21 = `${frameW} / ${frameH}`;
        let t22;
        if ($[53] !== syntheticFrame.bgImage) {
            t22 = syntheticFrame.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(syntheticFrame.bgImage)})` : undefined;
            $[53] = syntheticFrame.bgImage;
            $[54] = t22;
        } else {
            t22 = $[54];
        }
        const t23 = sec.borderRadius ?? 20;
        let t24;
        if ($[55] !== syntheticFrame.background || $[56] !== t21 || $[57] !== t22 || $[58] !== t23) {
            t24 = {
                position: "relative",
                width: "100%",
                aspectRatio: t21,
                containerType: "inline-size",
                background: syntheticFrame.background,
                backgroundImage: t22,
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: t23
            };
            $[55] = syntheticFrame.background;
            $[56] = t21;
            $[57] = t22;
            $[58] = t23;
            $[59] = t24;
        } else {
            t24 = $[59];
        }
        let t25;
        if ($[60] !== frameW || $[61] !== guides.x) {
            let t26;
            if ($[63] !== frameW) {
                t26 = ({
                    "InlineFreeformCanvas[guides.x.map()]": (gx_0, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                left: `${gx_0 / frameW * 100}%`
                            },
                            className: "pointer-events-none absolute top-0 bottom-0 w-px bg-[#f43f5e] z-40"
                        }, `gx-${i}`, false, {
                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                            lineNumber: 582,
                            columnNumber: 64
                        }, this)
                })["InlineFreeformCanvas[guides.x.map()]"];
                $[63] = frameW;
                $[64] = t26;
            } else {
                t26 = $[64];
            }
            t25 = guides.x.map(t26);
            $[60] = frameW;
            $[61] = guides.x;
            $[62] = t25;
        } else {
            t25 = $[62];
        }
        let t26;
        if ($[65] !== frameH || $[66] !== guides.y) {
            let t27;
            if ($[68] !== frameH) {
                t27 = ({
                    "InlineFreeformCanvas[guides.y.map()]": (gy_0, i_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                top: `${gy_0 / frameH * 100}%`
                            },
                            className: "pointer-events-none absolute left-0 right-0 h-px bg-[#f43f5e] z-40"
                        }, `gy-${i_0}`, false, {
                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                            lineNumber: 603,
                            columnNumber: 66
                        }, this)
                })["InlineFreeformCanvas[guides.y.map()]"];
                $[68] = frameH;
                $[69] = t27;
            } else {
                t27 = $[69];
            }
            t26 = guides.y.map(t27);
            $[65] = frameH;
            $[66] = guides.y;
            $[67] = t26;
        } else {
            t26 = $[67];
        }
        let t27;
        if ($[70] !== guides.hud) {
            t27 = guides.hud && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute top-3 right-3 z-50 px-2.5 py-1 rounded-md bg-[#0f172a]/90 text-white font-mono text-[11px] font-bold shadow",
                children: guides.hud
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                lineNumber: 621,
                columnNumber: 27
            }, this);
            $[70] = guides.hud;
            $[71] = t27;
        } else {
            t27 = $[71];
        }
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: stageRef,
            onClick: t20,
            style: t24,
            className: "overflow-hidden select-none",
            children: [
                t25,
                t26,
                t27,
                elements.map({
                    "InlineFreeformCanvas[elements.map()]": (el_4)=>{
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isHiddenIn"])(el_4, mode)) {
                            return null;
                        }
                        const box_1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBox"])(el_4, syntheticFrame, mode);
                        const fSize = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveFontSize"])(el_4, syntheticFrame, mode);
                        const isSel = selectedElementId === el_4.id;
                        const isTyping = editingTextId === el_4.id;
                        const p_1 = el_4.productId ? prodMap.get(el_4.productId) : undefined;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onMouseDown: {
                                "InlineFreeformCanvas[elements.map() > <div>.onMouseDown]": (e_3)=>startDrag(e_3, el_4)
                            }["InlineFreeformCanvas[elements.map() > <div>.onMouseDown]"],
                            onClick: {
                                "InlineFreeformCanvas[elements.map() > <div>.onClick]": (e_4)=>{
                                    e_4.stopPropagation();
                                    onSelectElement?.(el_4.id);
                                }
                            }["InlineFreeformCanvas[elements.map() > <div>.onClick]"],
                            onDoubleClick: {
                                "InlineFreeformCanvas[elements.map() > <div>.onDoubleClick]": (e_5)=>{
                                    e_5.stopPropagation();
                                    if (el_4.type === "text" || el_4.type === "button" || el_4.type === "badge") {
                                        setEditingTextId(el_4.id);
                                    }
                                }
                            }["InlineFreeformCanvas[elements.map() > <div>.onDoubleClick]"],
                            style: {
                                position: "absolute",
                                left: `${box_1.x / frameW * 100}%`,
                                top: `${box_1.y / frameH * 100}%`,
                                width: `${box_1.w / frameW * 100}%`,
                                height: `${box_1.h / frameH * 100}%`,
                                transform: box_1.rotation ? `rotate(${box_1.rotation}deg)` : undefined,
                                opacity: el_4.opacity ?? 1
                            },
                            className: `group/el ${el_4.locked ? "cursor-not-allowed" : isTyping ? "cursor-text" : "cursor-move"} ${isSel ? "ring-2 ring-[#0d99ff] z-20" : "hover:ring-1 hover:ring-[#0d99ff]/70"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: "100%",
                                        height: "100%",
                                        background: el_4.fill || "transparent",
                                        borderRadius: el_4.type === "ellipse" ? "50%" : cq(el_4.radius || 0),
                                        border: el_4.strokeWidth ? `${cq(el_4.strokeWidth)} solid ${el_4.stroke || "#000"}` : undefined,
                                        boxShadow: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SHADOWS"][el_4.shadow || "none"],
                                        overflow: "hidden"
                                    },
                                    children: [
                                        (el_4.type === "text" || el_4.type === "button" || el_4.type === "badge") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            contentEditable: isSel,
                                            suppressContentEditableWarning: true,
                                            onMouseDown: {
                                                "InlineFreeformCanvas[elements.map() > <div>.onMouseDown]": (e_6)=>{
                                                    if (isTyping) {
                                                        e_6.stopPropagation();
                                                    }
                                                }
                                            }["InlineFreeformCanvas[elements.map() > <div>.onMouseDown]"],
                                            onBlur: {
                                                "InlineFreeformCanvas[elements.map() > <div>.onBlur]": (e_7)=>{
                                                    const txt = e_7.currentTarget.innerText;
                                                    commitEls(elements.map({
                                                        "InlineFreeformCanvas[elements.map() > <div>.onBlur > elements.map()]": (it)=>it.id === el_4.id ? {
                                                                ...it,
                                                                text: txt
                                                            } : it
                                                    }["InlineFreeformCanvas[elements.map() > <div>.onBlur > elements.map()]"]));
                                                    setEditingTextId(null);
                                                }
                                            }["InlineFreeformCanvas[elements.map() > <div>.onBlur]"],
                                            style: {
                                                width: "100%",
                                                height: "100%",
                                                fontSize: cq(fSize),
                                                fontWeight: el_4.fontWeight || 700,
                                                fontFamily: el_4.fontFamily,
                                                fontStyle: el_4.italic ? "italic" : undefined,
                                                textTransform: el_4.uppercase ? "uppercase" : undefined,
                                                letterSpacing: el_4.letterSpacing ? `${el_4.letterSpacing}em` : undefined,
                                                color: el_4.color || "#1e1e1e",
                                                textAlign: el_4.align || "left",
                                                lineHeight: el_4.lineHeight || 1.2,
                                                whiteSpace: el_4.type === "text" ? "pre-wrap" : "nowrap",
                                                display: el_4.type === "text" ? "block" : "flex",
                                                alignItems: "center",
                                                justifyContent: el_4.align === "left" ? "flex-start" : el_4.align === "right" ? "flex-end" : "center",
                                                padding: el_4.type === "text" ? 0 : `0 ${cq(12)}`,
                                                outline: "none"
                                            },
                                            children: el_4.text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 667,
                                            columnNumber: 94
                                        }, this),
                                        el_4.type === "image" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-full h-full",
                                            children: [
                                                el_4.src ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(el_4.src),
                                                    alt: el_4.name,
                                                    draggable: false,
                                                    style: {
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: el_4.fit || "cover"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 702,
                                                    columnNumber: 114
                                                }, this) : null,
                                                isSel && !el_4.locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    onMouseDown: _InlineFreeformCanvasElementsMapLabelOnMouseDown,
                                                    onClick: _InlineFreeformCanvasElementsMapLabelOnClick,
                                                    className: "absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                            className: "w-3 h-3"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                            lineNumber: 706,
                                                            columnNumber: 354
                                                        }, this),
                                                        " Upload",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "file",
                                                            accept: "image/*",
                                                            className: "hidden",
                                                            onChange: {
                                                                "InlineFreeformCanvas[elements.map() > <input>.onChange]": async (ev_2)=>{
                                                                    const f = ev_2.target.files?.[0];
                                                                    if (!f) {
                                                                        return;
                                                                    }
                                                                    const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(f, "banners");
                                                                    commitEls(elements.map({
                                                                        "InlineFreeformCanvas[elements.map() > <input>.onChange > elements.map()]": (it_0)=>it_0.id === el_4.id ? {
                                                                                ...it_0,
                                                                                src: url
                                                                            } : it_0
                                                                    }["InlineFreeformCanvas[elements.map() > <input>.onChange > elements.map()]"]));
                                                                }
                                                            }["InlineFreeformCanvas[elements.map() > <input>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                            lineNumber: 706,
                                                            columnNumber: 391
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 706,
                                                    columnNumber: 56
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 702,
                                            columnNumber: 62
                                        }, this),
                                        el_4.type === "product" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full h-full flex flex-col bg-white",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 bg-gray-100 overflow-hidden",
                                                    children: p_1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(p_1.thumbnail),
                                                        alt: p_1.name,
                                                        draggable: false,
                                                        className: "w-full h-full object-cover"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                        lineNumber: 720,
                                                        columnNumber: 240
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold",
                                                        children: "Select Product in Sidebar →"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                        lineNumber: 720,
                                                        columnNumber: 359
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 720,
                                                    columnNumber: 181
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs font-bold text-[#1e1e1e] truncate",
                                                            children: p_1?.name || "Product Card"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                            lineNumber: 720,
                                                            columnNumber: 518
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm font-extrabold text-[#ff9149]",
                                                            children: p_1 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(p_1.price) : "\u09F30"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                            lineNumber: 720,
                                                            columnNumber: 612
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 720,
                                                    columnNumber: 495
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 720,
                                            columnNumber: 127
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 659,
                                    columnNumber: 199
                                }, this),
                                isSel && !el_4.locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: "Drag to rotate",
                                            onMouseDown: {
                                                "InlineFreeformCanvas[elements.map() > <button>.onMouseDown]": (e_10)=>startRotate(e_10, el_4)
                                            }["InlineFreeformCanvas[elements.map() > <button>.onMouseDown]"],
                                            className: "absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border border-[#0d99ff] text-[#0d99ff] flex items-center justify-center shadow cursor-grab",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__["RotateCw"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                lineNumber: 722,
                                                columnNumber: 256
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 720,
                                            columnNumber: 761
                                        }, this),
                                        [
                                            [
                                                "nw",
                                                "-top-1.5 -left-1.5 cursor-nwse-resize"
                                            ],
                                            [
                                                "n",
                                                "-top-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize"
                                            ],
                                            [
                                                "ne",
                                                "-top-1.5 -right-1.5 cursor-nesw-resize"
                                            ],
                                            [
                                                "e",
                                                "top-1/2 -right-1.5 -translate-y-1/2 cursor-ew-resize"
                                            ],
                                            [
                                                "se",
                                                "-bottom-1.5 -right-1.5 cursor-nwse-resize"
                                            ],
                                            [
                                                "s",
                                                "-bottom-1.5 left-1/2 -translate-x-1/2 cursor-ns-resize"
                                            ],
                                            [
                                                "sw",
                                                "-bottom-1.5 -left-1.5 cursor-nesw-resize"
                                            ],
                                            [
                                                "w",
                                                "top-1/2 -left-1.5 -translate-y-1/2 cursor-ew-resize"
                                            ]
                                        ].map({
                                            "InlineFreeformCanvas[elements.map() > (anonymous)()]": (t28)=>{
                                                const [dir_0, posCls] = t28;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    onMouseDown: {
                                                        "InlineFreeformCanvas[elements.map() > (anonymous)() > <div>.onMouseDown]": (e_11)=>startResize(e_11, el_4, dir_0)
                                                    }["InlineFreeformCanvas[elements.map() > (anonymous)() > <div>.onMouseDown]"],
                                                    className: `absolute w-2.5 h-2.5 bg-white border-2 border-[#0d99ff] rounded-xs shadow ${posCls}`
                                                }, dir_0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 725,
                                                    columnNumber: 26
                                                }, this);
                                            }
                                        }["InlineFreeformCanvas[elements.map() > (anonymous)()]"])
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 720,
                                    columnNumber: 759
                                }, this)
                            ]
                        }, el_4.id, true, {
                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                            lineNumber: 637,
                            columnNumber: 18
                        }, this);
                    }
                }["InlineFreeformCanvas[elements.map()]"])
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
            lineNumber: 627,
            columnNumber: 11
        }, this);
        $[32] = designProducts;
        $[33] = editingTextId;
        $[34] = elements;
        $[35] = frameH;
        $[36] = frameW;
        $[37] = guides.hud;
        $[38] = guides.x;
        $[39] = guides.y;
        $[40] = mode;
        $[41] = onSelectElement;
        $[42] = onUpdateSection;
        $[43] = sec.borderRadius;
        $[44] = selectedElementId;
        $[45] = syntheticFrame;
        $[46] = t13;
    } else {
        t13 = $[46];
    }
    return t13;
}
_s(InlineFreeformCanvas, "c+3zttkgRelnuFOqs/pxc/+c4hI=");
_c = InlineFreeformCanvas;
function _InlineFreeformCanvasElementsMapLabelOnClick(e_9) {
    return e_9.stopPropagation();
}
function _InlineFreeformCanvasElementsMapLabelOnMouseDown(e_8) {
    return e_8.stopPropagation();
}
function _InlineFreeformCanvasDesignProductsMap(p_0) {
    return [
        p_0.id,
        p_0
    ];
}
function _InlineFreeformCanvasProductsMap(p) {
    return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        regularPrice: p.regularPrice,
        thumbnail: p.thumbnail,
        stock: p.stock
    };
}
var _c;
__turbopack_context__.k.register(_c, "InlineFreeformCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/page-builder/StorefrontPageRenderer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FALLBACK_HERO_MAIN",
    ()=>FALLBACK_HERO_MAIN,
    "FALLBACK_HERO_SIDE",
    ()=>FALLBACK_HERO_SIDE,
    "FALLBACK_MID_BANNER",
    ()=>FALLBACK_MID_BANNER,
    "default",
    ()=>StorefrontPageRenderer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-client] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/award.js [app-client] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eye.js [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.js [app-client] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/package.js [app-client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/type.js [app-client] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/ProductCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$TopSellingCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/TopSellingCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/design/DesignFrameRenderer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$FloatingFormatToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/FloatingFormatToolbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$InlineFreeformCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/InlineFreeformCanvas.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$CustomColumnsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/CustomColumnsSection.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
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
;
const FALLBACK_HERO_MAIN = [
    {
        id: 1,
        slot: "HERO_MAIN",
        title: "Adi Swad Pure Heritage Organic Food",
        desktopImage: "/media/banners/adi-swad-hero-main-1000x400.jpg",
        mobileImage: "/media/banners/adi-swad-hero-main-500x279.jpg",
        linkUrl: "/shop",
        altText: "Adi Swad Heritage Pantry Hero",
        sortOrder: 1,
        isActive: true
    },
    {
        id: 2,
        slot: "HERO_MAIN",
        title: "Adi Swad Raw Sundarban & Black Seed Honey",
        desktopImage: "/media/banners/adi-swad-hero-honey-1000x400.png",
        mobileImage: "/media/banners/adi-swad-hero-honey-500x280.png",
        linkUrl: "/collections/honey-2",
        altText: "Adi Swad Natural Raw Honey Hero",
        sortOrder: 2,
        isActive: true
    },
    {
        id: 3,
        slot: "HERO_MAIN",
        title: "Adi Swad Cold-Pressed Mustard Oil & Pure Gawa Ghee",
        desktopImage: "/media/banners/adi-swad-hero-organic-1000x400.png",
        mobileImage: "/media/banners/adi-swad-hero-organic-500x280.png",
        linkUrl: "/collections/cooking-essentials",
        altText: "Adi Swad Mustard Oil and Desi Ghee Hero",
        sortOrder: 3,
        isActive: true
    }
];
const FALLBACK_HERO_SIDE = {
    id: 4,
    slot: "HERO_SIDE",
    title: "Adi Swad Family Kitchen Combo",
    desktopImage: "/media/banners/adi-swad-side-promo-500x410.jpg",
    linkUrl: "/shop?flag=combo",
    altText: "Adi Swad Family Kitchen Combo Basket",
    sortOrder: 1,
    isActive: true
};
const FALLBACK_MID_BANNER = {
    id: 5,
    slot: "MID_FULL",
    title: "Adi Swad Pure Village Taste",
    desktopImage: "/media/banners/adi-swad-mid-showcase.jpg",
    linkUrl: "/all-brands",
    altText: "Adi Swad Heritage Purity Banner",
    sortOrder: 1,
    isActive: true
};
const ELEVATION = {
    none: "",
    sm: "shadow-xs",
    md: "shadow-md",
    lg: "shadow-xl"
};
const RICH_TAG_RE = /<(b|strong|i|em|u|s|strike|span|font|a|mark|br)\b/i;
/**
 * Rich InlineText:
 * - Click anywhere on text to type directly on the page
 * - Highlight words to format Bold / Italic / Underline / Color / Highlight / Link via FloatingFormatToolbar
 * - Renders formatted HTML identically on the live customer storefront!
 */ function InlineText(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(24);
    if ($[0] !== "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442") {
        for(let $i = 0; $i < 24; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442";
    }
    const { value, editable, onChange, as: t1, className: t2, style, placeholder: t3 } = t0;
    const Tag = t1 === undefined ? "span" : t1;
    const className = t2 === undefined ? "" : t2;
    const placeholder = t3 === undefined ? "Click to type..." : t3;
    const str = value ?? "";
    const isRich = RICH_TAG_RE.test(str);
    if (!editable || !onChange) {
        if (isRich) {
            let t4;
            if ($[1] !== str) {
                t4 = {
                    __html: str
                };
                $[1] = str;
                $[2] = t4;
            } else {
                t4 = $[2];
            }
            let t5;
            if ($[3] !== Tag || $[4] !== className || $[5] !== style || $[6] !== t4) {
                t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
                    className: className,
                    style: style,
                    dangerouslySetInnerHTML: t4
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 137,
                    columnNumber: 14
                }, this);
                $[3] = Tag;
                $[4] = className;
                $[5] = style;
                $[6] = t4;
                $[7] = t5;
            } else {
                t5 = $[7];
            }
            return t5;
        }
        let t4;
        if ($[8] !== Tag || $[9] !== className || $[10] !== str || $[11] !== style) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
                className: className,
                style: style,
                children: str
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 150,
                columnNumber: 12
            }, this);
            $[8] = Tag;
            $[9] = className;
            $[10] = str;
            $[11] = style;
            $[12] = t4;
        } else {
            t4 = $[12];
        }
        return t4;
    }
    let t4;
    if ($[13] !== onChange || $[14] !== str) {
        t4 = ({
            "InlineText[<Tag>.onBlur]": (e_0)=>{
                const html = e_0.currentTarget.innerHTML.trim();
                const next = RICH_TAG_RE.test(html) ? html : e_0.currentTarget.innerText.trim();
                if (next !== str) {
                    onChange(next);
                }
            }
        })["InlineText[<Tag>.onBlur]"];
        $[13] = onChange;
        $[14] = str;
        $[15] = t4;
    } else {
        t4 = $[15];
    }
    const t5 = str || placeholder;
    let t6;
    if ($[16] !== t5) {
        t6 = {
            __html: t5
        };
        $[16] = t5;
        $[17] = t6;
    } else {
        t6 = $[17];
    }
    const t7 = `${className} outline-none rounded px-0.5 -mx-0.5 hover:ring-1 hover:ring-[#ff9149]/70 focus:ring-2 focus:ring-[#ff9149] focus:bg-white/10 cursor-text transition`;
    let t8;
    if ($[18] !== Tag || $[19] !== style || $[20] !== t4 || $[21] !== t6 || $[22] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
            contentEditable: true,
            suppressContentEditableWarning: true,
            onClick: _InlineTextTagOnClick,
            onBlur: t4,
            dangerouslySetInnerHTML: t6,
            className: t7,
            style: style
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 192,
            columnNumber: 10
        }, this);
        $[18] = Tag;
        $[19] = style;
        $[20] = t4;
        $[21] = t6;
        $[22] = t7;
        $[23] = t8;
    } else {
        t8 = $[23];
    }
    return t8;
}
_c = InlineText;
/** Smart Link wrapper: navigates on live storefront, prevents navigation inside visual editor. */ function _InlineTextTagOnClick(e) {
    return e.stopPropagation();
}
function SmartLink(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442";
    }
    const { href, editable, className: t1, style, children } = t0;
    const className = t1 === undefined ? "" : t1;
    if (editable || !href) {
        let t2;
        if ($[1] !== editable) {
            t2 = ({
                "SmartLink[<span>.onClick]": (e)=>{
                    if (editable) {
                        e.preventDefault();
                    }
                }
            })["SmartLink[<span>.onClick]"];
            $[1] = editable;
            $[2] = t2;
        } else {
            t2 = $[2];
        }
        let t3;
        if ($[3] !== children || $[4] !== className || $[5] !== style || $[6] !== t2) {
            t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                onClick: t2,
                className: className,
                style: style,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 242,
                columnNumber: 12
            }, this);
            $[3] = children;
            $[4] = className;
            $[5] = style;
            $[6] = t2;
            $[7] = t3;
        } else {
            t3 = $[7];
        }
        return t3;
    }
    let t2;
    if ($[8] !== children || $[9] !== className || $[10] !== href || $[11] !== style) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: href,
            className: className,
            style: style,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 255,
            columnNumber: 10
        }, this);
        $[8] = children;
        $[9] = className;
        $[10] = href;
        $[11] = style;
        $[12] = t2;
    } else {
        t2 = $[12];
    }
    return t2;
}
_c1 = SmartLink;
/** Hover overlay button to replace any photo directly on the page in editor mode. */ function ImageUploadOverlay({ editable, folder = "banners", label = "Change Photo", compact = false, onUploaded }) {
    _s();
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!editable || !onUploaded) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        onClick: (e)=>e.stopPropagation(),
        className: `absolute ${compact ? "bottom-1.5 right-1.5 px-2 py-1 text-[10px]" : "bottom-2.5 right-2.5 px-2.5 py-1.5 text-[11px]"} z-20 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer shadow-lg opacity-0 group-hover/img:opacity-100 transition`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                className: compact ? "w-3 h-3" : "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 284,
                columnNumber: 7
            }, this),
            busy ? "Uploading..." : label,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: async (e_0)=>{
                    const file = e_0.target.files?.[0];
                    if (!file) return;
                    setBusy(true);
                    try {
                        const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(file, folder);
                        onUploaded(url);
                    } finally{
                        setBusy(false);
                    }
                }
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 286,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 283,
        columnNumber: 10
    }, this);
}
_s(ImageUploadOverlay, "1xb9mZubXs1SxY/cOnjkSF8CKNw=");
_c2 = ImageUploadOverlay;
/** Live Countdown Pill for PROMO_BANNER */ function CountdownBadge(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(7);
    if ($[0] !== "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442") {
        for(let $i = 0; $i < 7; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442";
    }
    const { endsAt } = t0;
    const [left, setLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t1;
    let t2;
    if ($[1] !== endsAt) {
        t1 = ({
            "CountdownBadge[useEffect()]": ()=>{
                if (!endsAt) {
                    return;
                }
                const tick = {
                    "CountdownBadge[useEffect() > tick]": ()=>{
                        const diff = new Date(endsAt).getTime() - Date.now();
                        if (!Number.isFinite(diff) || diff <= 0) {
                            setLeft("Offer Ending Soon");
                            return;
                        }
                        const d = Math.floor(diff / 86400000);
                        const h = Math.floor(diff % 86400000 / 3600000);
                        const m = Math.floor(diff % 3600000 / 60000);
                        setLeft(`${d}d : ${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m`);
                    }
                }["CountdownBadge[useEffect() > tick]"];
                tick();
                const id = setInterval(tick, 30000);
                return ()=>clearInterval(id);
            }
        })["CountdownBadge[useEffect()]"];
        t2 = [
            endsAt
        ];
        $[1] = endsAt;
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!endsAt || !left) {
        return null;
    }
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
            className: "w-3.5 h-3.5 text-[#f8b400]"
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 353,
            columnNumber: 10
        }, this);
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== left) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 text-white text-xs font-mono font-extrabold",
            children: [
                t3,
                " ",
                left
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 360,
            columnNumber: 10
        }, this);
        $[5] = left;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    return t4;
}
_s1(CountdownBadge, "e2iMVyIfKCjzZqJgNay6iKg6oNo=");
_c3 = CountdownBadge;
/** Horizontal Product Carousel shared by Storefront & Visual Editor */ function ProductCarouselBlock(t0) {
    _s2();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(45);
    if ($[0] !== "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442") {
        for(let $i = 0; $i < 45; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442";
    }
    const { sec, products, editable, selectedProductId, onSelectProduct, onSelectSection, onUpdate } = t0;
    const scrollerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    if (!products.length && !editable) {
        return null;
    }
    let t1;
    if ($[1] !== onUpdate) {
        t1 = ({
            "ProductCarouselBlock[<InlineText>.onChange]": (v)=>onUpdate?.({
                    title: v
                })
        })["ProductCarouselBlock[<InlineText>.onChange]"];
        $[1] = onUpdate;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== sec.headingSize) {
        t2 = sec.headingSize ? {
            fontSize: `${sec.headingSize}px`
        } : undefined;
        $[3] = sec.headingSize;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== editable || $[6] !== sec.title || $[7] !== t1 || $[8] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
            as: "h2",
            value: sec.title,
            editable: editable,
            onChange: t1,
            style: t2,
            className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 415,
            columnNumber: 10
        }, this);
        $[5] = editable;
        $[6] = sec.title;
        $[7] = t1;
        $[8] = t2;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[10] !== editable || $[11] !== onUpdate || $[12] !== sec.subtitle || $[13] !== sec.subtitleSize) {
        t4 = sec.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
            as: "p",
            value: sec.subtitle,
            editable: editable,
            onChange: {
                "ProductCarouselBlock[<InlineText>.onChange]": (v_0)=>onUpdate?.({
                        subtitle: v_0
                    })
            }["ProductCarouselBlock[<InlineText>.onChange]"],
            style: sec.subtitleSize ? {
                fontSize: `${sec.subtitleSize}px`
            } : undefined,
            className: "text-xs text-gray-500 mt-1 pb-1"
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 426,
            columnNumber: 25
        }, this) : null;
        $[10] = editable;
        $[11] = onUpdate;
        $[12] = sec.subtitle;
        $[13] = sec.subtitleSize;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    let t5;
    if ($[15] !== t3 || $[16] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 443,
            columnNumber: 10
        }, this);
        $[15] = t3;
        $[16] = t4;
        $[17] = t5;
    } else {
        t5 = $[17];
    }
    let t6;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "ProductCarouselBlock[<button>.onClick]": (e)=>{
                e.stopPropagation();
                scrollerRef.current?.scrollBy({
                    left: -280,
                    behavior: "smooth"
                });
            }
        })["ProductCarouselBlock[<button>.onClick]"];
        $[18] = t6;
    } else {
        t6 = $[18];
    }
    let t7;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t6,
            className: "hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 467,
                columnNumber: 189
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 467,
            columnNumber: 10
        }, this);
        $[19] = t7;
    } else {
        t7 = $[19];
    }
    let t8;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "ProductCarouselBlock[<button>.onClick]": (e_0)=>{
                e_0.stopPropagation();
                scrollerRef.current?.scrollBy({
                    left: 280,
                    behavior: "smooth"
                });
            }
        })["ProductCarouselBlock[<button>.onClick]"];
        $[20] = t8;
    } else {
        t8 = $[20];
    }
    let t9;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: t8,
            className: "hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                className: "w-4 h-4"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 489,
                columnNumber: 189
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 489,
            columnNumber: 10
        }, this);
        $[21] = t9;
    } else {
        t9 = $[21];
    }
    const t10 = sec.viewAllHref || "/shop";
    const t11 = sec.viewAllText || "View all items \u2192";
    let t12;
    if ($[22] !== onUpdate) {
        t12 = ({
            "ProductCarouselBlock[<InlineText>.onChange]": (v_1)=>onUpdate?.({
                    viewAllText: v_1
                })
        })["ProductCarouselBlock[<InlineText>.onChange]"];
        $[22] = onUpdate;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== editable || $[25] !== t11 || $[26] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
            value: t11,
            editable: editable,
            onChange: t12
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 510,
            columnNumber: 11
        }, this);
        $[24] = editable;
        $[25] = t11;
        $[26] = t12;
        $[27] = t13;
    } else {
        t13 = $[27];
    }
    let t14;
    if ($[28] !== editable || $[29] !== t10 || $[30] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 pb-2",
            children: [
                t7,
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                    href: t10,
                    editable: editable,
                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline ml-1 whitespace-nowrap",
                    children: t13
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 520,
                    columnNumber: 65
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 520,
            columnNumber: 11
        }, this);
        $[28] = editable;
        $[29] = t10;
        $[30] = t13;
        $[31] = t14;
    } else {
        t14 = $[31];
    }
    let t15;
    if ($[32] !== t14 || $[33] !== t5) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-section-bar flex items-end justify-between gap-3",
            children: [
                t5,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 530,
            columnNumber: 11
        }, this);
        $[32] = t14;
        $[33] = t5;
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    let t16;
    if ($[35] !== editable || $[36] !== onSelectProduct || $[37] !== onSelectSection || $[38] !== products || $[39] !== sec.cardButtonText || $[40] !== selectedProductId) {
        t16 = products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-8 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white",
            children: "No products matched this filter yet — choose a Category, Badge, or Handpick Products in the right sidebar."
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 539,
            columnNumber: 35
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: scrollerRef,
            className: "flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth no-scrollbar",
            children: products.map({
                "ProductCarouselBlock[products.map()]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[172px] sm:w-[225px] lg:w-[244px] shrink-0 snap-start",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            product: p,
                            buttonTextOverride: sec.cardButtonText,
                            editorInteractive: editable,
                            isEditorSelected: selectedProductId === p.id,
                            onEditorSelect: {
                                "ProductCarouselBlock[products.map() > <ProductCard>.onEditorSelect]": (prod)=>{
                                    onSelectSection?.();
                                    onSelectProduct?.(prod);
                                }
                            }["ProductCarouselBlock[products.map() > <ProductCard>.onEditorSelect]"]
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 540,
                            columnNumber: 138
                        }, this)
                    }, p.id, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 540,
                        columnNumber: 54
                    }, this)
            }["ProductCarouselBlock[products.map()]"])
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 539,
            columnNumber: 246
        }, this);
        $[35] = editable;
        $[36] = onSelectProduct;
        $[37] = onSelectSection;
        $[38] = products;
        $[39] = sec.cardButtonText;
        $[40] = selectedProductId;
        $[41] = t16;
    } else {
        t16 = $[41];
    }
    let t17;
    if ($[42] !== t15 || $[43] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 559,
            columnNumber: 11
        }, this);
        $[42] = t15;
        $[43] = t16;
        $[44] = t17;
    } else {
        t17 = $[44];
    }
    return t17;
}
_s2(ProductCarouselBlock, "Vj1mQ92rMXBGXhT22Koqyz3PHFE=");
_c4 = ProductCarouselBlock;
function StorefrontPageRenderer(t0) {
    _s3();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(52);
    if ($[0] !== "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442") {
        for(let $i = 0; $i < 52; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "cbb62fc508b88b5cfe32a8884b616f2f4cc705bf8c7c090c5e6e6d5e49740442";
    }
    const { sections, catalog, settingsOverride, editable: t1, previewOnly: t2, viewportMode: t3, selectedSectionId: t4, selectedElementId: t5, selectedProductId: t6, selectedCategoryId: t7, selectedBrandId: t8, selectedTestimonialId: t9, selectedWidgetRef: t10, onSelectSection, onSelectElement, onSelectProduct, onSelectCategory, onSelectBrand, onSelectTestimonial, onSelectWidget, onQuickUpdateCategory, onQuickUpdateBrand, onQuickUpdateTestimonial, onQuickUpdateProduct, onUpdateSection, onMoveSection, onDuplicateSection, onDeleteSection, onOpenAddModal, hasMoreJustForYou: t11, loadingMoreJustForYou: t12, onLoadMoreJustForYou } = t0;
    const editable = t1 === undefined ? false : t1;
    const previewOnly = t2 === undefined ? false : t2;
    const viewportMode = t3 === undefined ? "desktop" : t3;
    const selectedSectionId = t4 === undefined ? null : t4;
    const selectedElementId = t5 === undefined ? null : t5;
    const selectedProductId = t6 === undefined ? null : t6;
    const selectedCategoryId = t7 === undefined ? null : t7;
    const selectedBrandId = t8 === undefined ? null : t8;
    const selectedTestimonialId = t9 === undefined ? null : t9;
    const selectedWidgetRef = t10 === undefined ? null : t10;
    const hasMoreJustForYou = t11 === undefined ? false : t11;
    const loadingMoreJustForYou = t12 === undefined ? false : t12;
    const { settings: ctxSettings, addToCart, showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const settings = settingsOverride || ctxSettings;
    const [heroIndex, setHeroIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [openFaqKey, setOpenFaqKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [newsletterValue, setNewsletterValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const catScrollerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isEditorInteractive = editable && !previewOnly;
    let t13;
    if ($[1] !== catalog) {
        t13 = ({
            "StorefrontPageRenderer[resolveFilteredProducts]": (sec, fallbackPool)=>{
                const lim = sec.limit || 10;
                const pool = catalog.allProducts.length ? catalog.allProducts : fallbackPool || catalog.justForYou;
                if (sec.productIds && sec.productIds.length > 0) {
                    const pMap = new Map(pool.map(_StorefrontPageRendererResolveFilteredProductsPoolMap));
                    return sec.productIds.map({
                        "StorefrontPageRenderer[resolveFilteredProducts > sec.productIds.map()]": (id)=>pMap.get(id)
                    }["StorefrontPageRenderer[resolveFilteredProducts > sec.productIds.map()]"]).filter(_StorefrontPageRendererResolveFilteredProductsAnonymous).slice(0, lim);
                }
                if (sec.categorySlug) {
                    return pool.filter({
                        "StorefrontPageRenderer[resolveFilteredProducts > pool.filter()]": (p_1)=>p_1.category?.slug === sec.categorySlug || p_1.subcategory?.slug === sec.categorySlug
                    }["StorefrontPageRenderer[resolveFilteredProducts > pool.filter()]"]).slice(0, lim);
                }
                if (sec.brandSlug) {
                    return pool.filter({
                        "StorefrontPageRenderer[resolveFilteredProducts > pool.filter()]": (p_2)=>p_2.brand?.slug === sec.brandSlug
                    }["StorefrontPageRenderer[resolveFilteredProducts > pool.filter()]"]).slice(0, lim);
                }
                if (sec.flag) {
                    if (sec.flag === "flash-sale") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter).slice(0, lim);
                    }
                    if (sec.flag === "best-selling") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter2).slice(0, lim);
                    }
                    if (sec.flag === "new-arrival") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter3).slice(0, lim);
                    }
                    if (sec.flag === "offered") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter4).slice(0, lim);
                    }
                    if (sec.flag === "organic") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter5).slice(0, lim);
                    }
                    if (sec.flag === "combo") {
                        return pool.filter(_StorefrontPageRendererResolveFilteredProductsPoolFilter6).slice(0, lim);
                    }
                }
                if (sec.sectionKey === "all-natural-honey") {
                    return catalog.allNaturalHoney.slice(0, lim);
                }
                if (sec.sectionKey === "premium-dates") {
                    return catalog.premiumDates.slice(0, lim);
                }
                if (sec.sectionKey === "cooking-essentials") {
                    return catalog.cookingEssentials.slice(0, lim);
                }
                if (sec.sectionKey === "organic-certified") {
                    return catalog.organicCertified.slice(0, lim);
                }
                return (fallbackPool || pool).slice(0, lim);
            }
        })["StorefrontPageRenderer[resolveFilteredProducts]"];
        $[1] = catalog;
        $[2] = t13;
    } else {
        t13 = $[2];
    }
    const resolveFilteredProducts = t13;
    let t14;
    let t15;
    if ($[3] !== addToCart || $[4] !== catalog || $[5] !== editable || $[6] !== hasMoreJustForYou || $[7] !== heroIndex || $[8] !== isEditorInteractive || $[9] !== loadingMoreJustForYou || $[10] !== newsletterValue || $[11] !== onDeleteSection || $[12] !== onDuplicateSection || $[13] !== onLoadMoreJustForYou || $[14] !== onMoveSection || $[15] !== onOpenAddModal || $[16] !== onQuickUpdateBrand || $[17] !== onQuickUpdateCategory || $[18] !== onQuickUpdateProduct || $[19] !== onQuickUpdateTestimonial || $[20] !== onSelectBrand || $[21] !== onSelectCategory || $[22] !== onSelectElement || $[23] !== onSelectProduct || $[24] !== onSelectSection || $[25] !== onSelectTestimonial || $[26] !== onSelectWidget || $[27] !== onUpdateSection || $[28] !== openFaqKey || $[29] !== resolveFilteredProducts || $[30] !== sections || $[31] !== selectedBrandId || $[32] !== selectedCategoryId || $[33] !== selectedElementId || $[34] !== selectedProductId || $[35] !== selectedSectionId || $[36] !== selectedTestimonialId || $[37] !== selectedWidgetRef || $[38] !== settings || $[39] !== showToast || $[40] !== viewportMode) {
        t15 = Symbol.for("react.early_return_sentinel");
        bb0: {
            const renderSectionContent = {
                "StorefrontPageRenderer[renderSectionContent]": (sec_0)=>{
                    const patchSection = isEditorInteractive && onUpdateSection ? (p_9)=>onUpdateSection(sec_0.id, p_9) : undefined;
                    const alignClass = sec_0.alignment === "center" ? "text-center items-center" : sec_0.alignment === "right" ? "text-right items-end" : "text-left items-start";
                    const radius = sec_0.borderRadius !== undefined ? `${sec_0.borderRadius}px` : undefined;
                    const elev = ELEVATION[sec_0.shadow || "none"];
                    const hStyle = sec_0.headingSize ? {
                        fontSize: `${sec_0.headingSize}px`
                    } : undefined;
                    const subStyle = sec_0.subtitleSize ? {
                        fontSize: `${sec_0.subtitleSize}px`
                    } : undefined;
                    switch(sec_0.type){
                        case "ANNOUNCEMENT_BAR":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#1e1e1e",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#ffffff",
                                        borderRadius: radius || "12px"
                                    },
                                    className: `px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-center gap-2.5 text-center ${elev}`,
                                    children: [
                                        sec_0.badgeText || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec_0.badgeText || "NEW",
                                            editable: isEditorInteractive,
                                            onChange: {
                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_75)=>patchSection?.({
                                                        badgeText: v_75
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                            className: "px-2 py-0.5 rounded text-[10px] font-extrabold uppercase text-white",
                                            style: {
                                                backgroundColor: sec_0.accentColor || settings.primaryColor
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 721,
                                            columnNumber: 188
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec_0.title,
                                            editable: isEditorInteractive,
                                            onChange: {
                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_76)=>patchSection?.({
                                                        title: v_76
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 727,
                                            columnNumber: 32
                                        }, this),
                                        sec_0.ctaText || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                            href: sec_0.ctaHref || "/shop",
                                            editable: isEditorInteractive,
                                            className: "underline font-extrabold",
                                            style: {
                                                color: sec_0.accentColor || settings.primaryColor
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: sec_0.ctaText || "Shop Now",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_77)=>patchSection?.({
                                                                ctaText: v_77
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 733,
                                                    columnNumber: 22
                                                }, this),
                                                " ",
                                                "→"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 731,
                                            columnNumber: 136
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 716,
                                    columnNumber: 24
                                }, this);
                            }
                        case "HERO":
                            {
                                const baseSlides = sec_0.heroSlides && sec_0.heroSlides.length > 0 ? sec_0.heroSlides : (catalog.heroMain.length ? catalog.heroMain : FALLBACK_HERO_MAIN).map(_StorefrontPageRendererRenderSectionContentAnonymous);
                                const side = sec_0.sideBanner || {
                                    title: (catalog.heroSide || FALLBACK_HERO_SIDE).title,
                                    imageUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).desktopImage,
                                    linkUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).linkUrl || "/offered/product"
                                };
                                const activeIdx = heroIndex % baseSlides.length;
                                const activeSlide = baseSlides[activeIdx];
                                const isFullHero = sec_0.heroLayout === "full";
                                const desktopHeroH = sec_0.heroHeight || 355;
                                const hasOverlayContent = Boolean(activeSlide.subtitle || activeSlide.badgeText || activeSlide.ctaText);
                                const updateActiveSlide = {
                                    "StorefrontPageRenderer[renderSectionContent > updateActiveSlide]": (patch)=>{
                                        const copy = baseSlides.map(_StorefrontPageRendererRenderSectionContentUpdateActiveSlideBaseSlidesMap);
                                        copy[activeIdx] = {
                                            ...copy[activeIdx],
                                            ...patch
                                        };
                                        patchSection?.({
                                            heroSlides: copy
                                        });
                                    }
                                }["StorefrontPageRenderer[renderSectionContent > updateActiveSlide]"];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-12 gap-5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `${isFullHero ? "lg:col-span-12" : "lg:col-span-8"} relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: activeSlide.linkUrl || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "block w-full h-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(activeSlide.desktopImage),
                                                        alt: activeSlide.title,
                                                        style: {
                                                            height: viewportMode === "mobile" ? 215 : desktopHeroH
                                                        },
                                                        className: "w-full object-cover"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 764,
                                                        columnNumber: 371
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 764,
                                                    columnNumber: 259
                                                }, this),
                                                hasOverlayContent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        backgroundColor: `rgba(30, 30, 30, ${(activeSlide.overlayOpacity ?? 45) / 100})`,
                                                        color: activeSlide.textColor || "#ffffff"
                                                    },
                                                    className: `absolute inset-0 p-6 sm:p-10 flex flex-col justify-center ${activeSlide.textAlign === "center" ? "items-center text-center" : activeSlide.textAlign === "right" ? "items-end text-right" : "items-start text-left"}`,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "max-w-xl space-y-2.5",
                                                        children: [
                                                            activeSlide.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                value: activeSlide.badgeText,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_68)=>updateActiveSlide({
                                                                            badgeText: v_68
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                                className: "inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase text-white",
                                                                style: {
                                                                    backgroundColor: sec_0.accentColor || settings.primaryColor
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 769,
                                                                columnNumber: 314
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "h2",
                                                                value: activeSlide.title,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_69)=>updateActiveSlide({
                                                                            title: v_69
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                                className: "text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 775,
                                                                columnNumber: 31
                                                            }, this),
                                                            (activeSlide.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "p",
                                                                value: activeSlide.subtitle,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_70)=>updateActiveSlide({
                                                                            subtitle: v_70
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                                placeholder: "Add slide subtitle...",
                                                                className: "text-xs sm:text-sm opacity-90"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 779,
                                                                columnNumber: 225
                                                            }, this),
                                                            activeSlide.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                href: activeSlide.linkUrl || "/shop",
                                                                editable: isEditorInteractive,
                                                                className: "inline-block mt-1 px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold shadow-lg",
                                                                style: {
                                                                    backgroundColor: sec_0.accentColor || settings.primaryColor
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        value: activeSlide.ctaText,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_71)=>updateActiveSlide({
                                                                                    ctaText: v_71
                                                                                })
                                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 785,
                                                                        columnNumber: 28
                                                                    }, this),
                                                                    " ",
                                                                    "→"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 783,
                                                                columnNumber: 205
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 769,
                                                        columnNumber: 250
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 766,
                                                    columnNumber: 94
                                                }, this),
                                                isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_15)=>{
                                                            e_15.stopPropagation();
                                                            if (hasOverlayContent) {
                                                                updateActiveSlide({
                                                                    badgeText: undefined,
                                                                    subtitle: undefined,
                                                                    ctaText: undefined
                                                                });
                                                            } else {
                                                                updateActiveSlide({
                                                                    badgeText: "FRESH HARVEST",
                                                                    title: activeSlide.title || "100% Pure Organic Food",
                                                                    subtitle: "Direct from rural farms across Bangladesh \u2014 Cash on Delivery.",
                                                                    ctaText: "Shop Now",
                                                                    overlayOpacity: 45
                                                                });
                                                            }
                                                        }
                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                    className: "absolute bottom-2.5 left-2.5 z-20 px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg opacity-0 group-hover/img:opacity-100 transition",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 808,
                                                            columnNumber: 321
                                                        }, this),
                                                        " ",
                                                        hasOverlayContent ? "Hide Slide Text" : "+ Add Text & Button on Slide"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 789,
                                                    columnNumber: 160
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                    editable: isEditorInteractive,
                                                    folder: "banners",
                                                    label: `Slide ${activeIdx + 1} Photo`,
                                                    onUploaded: {
                                                        "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_10)=>updateActiveSlide({
                                                                desktopImage: url_10
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 808,
                                                    columnNumber: 436
                                                }, this),
                                                baseSlides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: {
                                                                "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_16)=>{
                                                                    e_16.stopPropagation();
                                                                    setHeroIndex({
                                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick > setHeroIndex()]": (i)=>(i - 1 + baseSlides.length) % baseSlides.length
                                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick > setHeroIndex()]"]);
                                                                }
                                                            }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                            className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                                className: "w-5 h-5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 819,
                                                                columnNumber: 254
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 812,
                                                            columnNumber: 136
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: {
                                                                "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_17)=>{
                                                                    e_17.stopPropagation();
                                                                    setHeroIndex({
                                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick > setHeroIndex()]": (i_0)=>(i_0 + 1) % baseSlides.length
                                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick > setHeroIndex()]"]);
                                                                }
                                                            }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                            className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                className: "w-5 h-5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 826,
                                                                columnNumber: 255
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 819,
                                                            columnNumber: 298
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20",
                                                            children: baseSlides.map({
                                                                "StorefrontPageRenderer[renderSectionContent > baseSlides.map()]": (b_1, idx_4)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: {
                                                                            "StorefrontPageRenderer[renderSectionContent > baseSlides.map() > <button>.onClick]": (e_18)=>{
                                                                                e_18.stopPropagation();
                                                                                setHeroIndex(idx_4);
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > baseSlides.map() > <button>.onClick]"],
                                                                        className: `h-2 rounded-full transition-all ${idx_4 === activeIdx ? "w-7 bg-[var(--primary-color)]" : "w-2 bg-white/80"}`
                                                                    }, b_1.id, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 827,
                                                                        columnNumber: 110
                                                                    }, this)
                                                            }["StorefrontPageRenderer[renderSectionContent > baseSlides.map()]"])
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 826,
                                                            columnNumber: 300
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 812,
                                                    columnNumber: 134
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 764,
                                            columnNumber: 80
                                        }, this),
                                        !isFullHero && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hidden lg:block lg:col-span-4 relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: side.linkUrl || "/offered/product",
                                                    editable: isEditorInteractive,
                                                    className: "block w-full h-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(side.imageUrl),
                                                        alt: side.title,
                                                        style: {
                                                            height: desktopHeroH
                                                        },
                                                        className: "w-full object-cover transition-transform duration-300 group-hover/img:scale-[1.02]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 833,
                                                        columnNumber: 399
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 833,
                                                    columnNumber: 283
                                                }, this),
                                                (side.badgeText || side.subtitle || side.ctaText) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 flex flex-col justify-end text-white",
                                                    children: [
                                                        side.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: side.badgeText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_72)=>patchSection?.({
                                                                        sideBanner: {
                                                                            ...side,
                                                                            badgeText: v_72
                                                                        }
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            className: "inline-block self-start px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase mb-1.5",
                                                            style: {
                                                                backgroundColor: sec_0.accentColor || settings.primaryColor
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 835,
                                                            columnNumber: 342
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            as: "h3",
                                                            value: side.title,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_73)=>patchSection?.({
                                                                        sideBanner: {
                                                                            ...side,
                                                                            title: v_73
                                                                        }
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            className: "text-lg font-extrabold leading-snug"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 844,
                                                            columnNumber: 29
                                                        }, this),
                                                        side.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: side.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_74)=>patchSection?.({
                                                                        sideBanner: {
                                                                            ...side,
                                                                            ctaText: v_74
                                                                        }
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            className: "text-xs font-extrabold underline text-[#f8b400] mt-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 851,
                                                            columnNumber: 165
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 835,
                                                    columnNumber: 189
                                                }, this),
                                                isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_19)=>{
                                                            e_19.stopPropagation();
                                                            if (side.ctaText || side.badgeText) {
                                                                patchSection?.({
                                                                    sideBanner: {
                                                                        ...side,
                                                                        badgeText: undefined,
                                                                        subtitle: undefined,
                                                                        ctaText: undefined
                                                                    }
                                                                });
                                                            } else {
                                                                patchSection?.({
                                                                    sideBanner: {
                                                                        ...side,
                                                                        badgeText: "COMBO DEAL",
                                                                        title: side.title || "Special Family Pack",
                                                                        ctaText: "Grab Deal \u2192"
                                                                    }
                                                                });
                                                            }
                                                        }
                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                    className: "absolute bottom-2.5 left-2.5 z-20 px-2 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-extrabold opacity-0 group-hover/img:opacity-100 transition",
                                                    children: side.ctaText || side.badgeText ? "Hide Text" : "+ Text"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 858,
                                                    columnNumber: 197
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                    editable: isEditorInteractive,
                                                    folder: "banners",
                                                    label: "Side Photo",
                                                    compact: true,
                                                    onUploaded: {
                                                        "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_11)=>patchSection?.({
                                                                sideBanner: {
                                                                    ...side,
                                                                    imageUrl: url_11
                                                                }
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 881,
                                                    columnNumber: 343
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 833,
                                            columnNumber: 127
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 764,
                                    columnNumber: 24
                                }, this);
                            }
                        case "HERO_BANNER":
                            {
                                const overlayAlpha = (sec_0.overlayOpacity ?? 60) / 100;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        minHeight: sec_0.minHeight || 360,
                                        backgroundColor: sec_0.bgColor || "#1e1e1e",
                                        backgroundImage: sec_0.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(sec_0.bgImage)})` : sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#ffffff",
                                        borderRadius: radius || "20px",
                                        backgroundSize: "cover",
                                        backgroundPosition: "center"
                                    },
                                    className: `relative overflow-hidden flex items-center p-6 sm:p-12 group/img ${elev}`,
                                    children: [
                                        sec_0.bgImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 pointer-events-none",
                                            style: {
                                                backgroundColor: `rgba(4, 31, 30, ${overlayAlpha})`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 901,
                                            columnNumber: 125
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                            editable: isEditorInteractive,
                                            folder: "banners",
                                            onUploaded: {
                                                "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_9)=>patchSection?.({
                                                        bgImage: url_9
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 903,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `relative z-10 max-w-2xl flex flex-col gap-3.5 ${sec_0.alignment === "center" ? "mx-auto text-center items-center" : sec_0.alignment === "right" ? "ml-auto text-right items-end" : ""}`,
                                            children: [
                                                sec_0.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: sec_0.badgeText,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_63)=>patchSection?.({
                                                                badgeText: v_63
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 907,
                                                    columnNumber: 327
                                                }, this) : null,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h1",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_64)=>patchSection?.({
                                                                title: v_64
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 913,
                                                    columnNumber: 34
                                                }, this),
                                                (sec_0.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_65)=>patchSection?.({
                                                                subtitle: v_65
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    placeholder: "Add optional subtitle...",
                                                    style: subStyle,
                                                    className: "text-sm sm:text-base opacity-90 leading-relaxed"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 917,
                                                    columnNumber: 231
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-3 pt-2",
                                                    children: [
                                                        sec_0.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                            href: sec_0.ctaHref || "/shop",
                                                            editable: isEditorInteractive,
                                                            className: "px-6 py-3 rounded-xl text-white font-extrabold text-sm shadow-lg hover:opacity-95 transition",
                                                            style: {
                                                                backgroundColor: sec_0.accentColor || settings.primaryColor
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                    value: sec_0.ctaText,
                                                                    editable: isEditorInteractive,
                                                                    onChange: {
                                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_66)=>patchSection?.({
                                                                                ctaText: v_66
                                                                            })
                                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 923,
                                                                    columnNumber: 26
                                                                }, this),
                                                                " →"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 921,
                                                            columnNumber: 288
                                                        }, this) : null,
                                                        sec_0.secondaryCtaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                            href: sec_0.secondaryCtaHref || "/offered/product",
                                                            editable: isEditorInteractive,
                                                            className: "px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/30 text-white font-extrabold text-sm transition",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                value: sec_0.secondaryCtaText,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_67)=>patchSection?.({
                                                                            secondaryCtaText: v_67
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 927,
                                                                columnNumber: 392
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 927,
                                                            columnNumber: 150
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 921,
                                                    columnNumber: 215
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 907,
                                            columnNumber: 106
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 893,
                                    columnNumber: 24
                                }, this);
                            }
                        case "TRUST_BAR":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#ffffff",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        borderRadius: radius || "24px"
                                    },
                                    className: `border border-[#ede2d6] p-5 sm:p-8 space-y-5 ${elev || "shadow-xs"}`,
                                    children: [
                                        (sec_0.title || sec_0.subtitle) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#f3ece4]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        sec_0.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            as: "h2",
                                                            value: sec_0.title,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_59)=>patchSection?.({
                                                                        title: v_59
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            style: hStyle,
                                                            className: "gb-section-head text-lg sm:text-2xl font-bold text-[var(--title-color)]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 939,
                                                            columnNumber: 268
                                                        }, this),
                                                        sec_0.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            as: "p",
                                                            value: sec_0.subtitle,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_60)=>patchSection?.({
                                                                        subtitle: v_60
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            className: "text-xs sm:text-sm text-[#6b6560] mt-1.5 pl-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 943,
                                                            columnNumber: 219
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 939,
                                                    columnNumber: 247
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: "/all-brands",
                                                    editable: isEditorInteractive,
                                                    className: "self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors",
                                                    children: "Our Purity Story →"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 947,
                                                    columnNumber: 165
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 939,
                                            columnNumber: 138
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5",
                                            children: (sec_0.items || []).map({
                                                "StorefrontPageRenderer[renderSectionContent > (anonymous)()]": (it_2, idx_3)=>{
                                                    const Icon = it_2.icon === "leaf" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"] : it_2.icon === "truck" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"] : it_2.icon === "award" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"] : it_2.icon === "rotate" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"];
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-3.5 p-4 rounded-2xl bg-[#FDF6EE] border border-[#efe4d8] hover:border-[#ff9149]/60 transition-colors",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-11 h-11 rounded-2xl bg-[#1e1e1e] flex items-center justify-center shrink-0 shadow-xs",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                                    className: "w-5 h-5",
                                                                    style: {
                                                                        color: sec_0.accentColor || settings.primaryColor
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 950,
                                                                    columnNumber: 298
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 950,
                                                                columnNumber: 194
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "min-w-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "div",
                                                                        value: it_2.title,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_61)=>{
                                                                                const next_15 = [
                                                                                    ...sec_0.items || []
                                                                                ];
                                                                                next_15[idx_3] = {
                                                                                    ...it_2,
                                                                                    title: v_61
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_15
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                        className: "text-xs sm:text-sm font-extrabold text-[#1e1e1e]"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 952,
                                                                        columnNumber: 65
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "div",
                                                                        value: it_2.subtitle,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_62)=>{
                                                                                const next_16 = [
                                                                                    ...sec_0.items || []
                                                                                ];
                                                                                next_16[idx_3] = {
                                                                                    ...it_2,
                                                                                    subtitle: v_62
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_16
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                        className: "text-[11.5px] text-[#5a5550] mt-1 leading-relaxed"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 963,
                                                                        columnNumber: 183
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 952,
                                                                columnNumber: 40
                                                            }, this)
                                                        ]
                                                    }, it_2.id || idx_3, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 950,
                                                        columnNumber: 32
                                                    }, this);
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > (anonymous)()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 947,
                                            columnNumber: 457
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 935,
                                    columnNumber: 24
                                }, this);
                            }
                        case "CATEGORIES":
                            {
                                const allCats = catalog.featuredCategories;
                                const displayCats = sec_0.categoryIds && sec_0.categoryIds.length > 0 ? sec_0.categoryIds.map({
                                    "StorefrontPageRenderer[renderSectionContent > sec_0.categoryIds.map()]": (id_1)=>allCats.find({
                                            "StorefrontPageRenderer[renderSectionContent > sec_0.categoryIds.map() > allCats.find()]": (c)=>c.id === id_1
                                        }["StorefrontPageRenderer[renderSectionContent > sec_0.categoryIds.map() > allCats.find()]"])
                                }["StorefrontPageRenderer[renderSectionContent > sec_0.categoryIds.map()]"]).filter(_StorefrontPageRendererRenderSectionContentAnonymous2) : allCats;
                                if (!displayCats.length && !editable) {
                                    return null;
                                }
                                const shape = sec_0.categoryShape || "rounded";
                                const isGrid = sec_0.categoryLayout === "grid";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Shop by Category",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_57)=>patchSection?.({
                                                                title: v_57
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "gb-section-head text-[19px] sm:text-[24px] font-bold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 991,
                                                    columnNumber: 98
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "px-3.5 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors shrink-0",
                                                    children: "All Products →"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 995,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 991,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                !isGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_12)=>{
                                                            e_12.stopPropagation();
                                                            catScrollerRef.current?.scrollBy({
                                                                left: -260,
                                                                behavior: "smooth"
                                                            });
                                                        }
                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                    className: "hidden md:flex absolute -left-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1003,
                                                        columnNumber: 292
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 995,
                                                    columnNumber: 510
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    ref: catScrollerRef,
                                                    className: isGrid ? "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4" : "flex gap-4 sm:gap-5 overflow-x-auto pb-2 no-scrollbar scroll-smooth",
                                                    children: displayCats.map({
                                                        "StorefrontPageRenderer[renderSectionContent > displayCats.map()]": (cat)=>{
                                                            const isCatSel = isEditorInteractive && selectedCategoryId === cat.id;
                                                            const imgShapeCls = shape === "circle" ? "rounded-full ring-2 ring-[#ff9149]/20" : shape === "pill" ? "rounded-2xl h-[84px] sm:h-[96px]" : "rounded-[20px]";
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                onClick: {
                                                                    "StorefrontPageRenderer[renderSectionContent > displayCats.map() > <div>.onClick]": (e_13)=>{
                                                                        if (!isEditorInteractive) {
                                                                            return;
                                                                        }
                                                                        e_13.stopPropagation();
                                                                        onSelectSection?.(sec_0.id);
                                                                        onSelectCategory?.(cat);
                                                                    }
                                                                }["StorefrontPageRenderer[renderSectionContent > displayCats.map() > <div>.onClick]"],
                                                                className: `${isGrid ? "" : "shrink-0 w-[104px] sm:w-[146px]"} flex flex-col items-center group relative rounded-2xl p-1 transition ${isEditorInteractive ? isCatSel ? "ring-2 ring-[#0d99ff] bg-blue-50/40" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: `relative w-[100px] h-[100px] sm:w-[138px] sm:h-[138px] ${imgShapeCls} overflow-hidden bg-white border border-[#ede2d6] group-hover:border-[#ff9149] shadow-xs group-hover:shadow-md transition-all group/img`,
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                                href: `/collections/${cat.slug}`,
                                                                                editable: isEditorInteractive,
                                                                                className: "block w-full h-full",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                    src: cat.image,
                                                                                    alt: cat.name,
                                                                                    className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                    lineNumber: 1016,
                                                                                    columnNumber: 697
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1016,
                                                                                columnNumber: 589
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                                editable: isEditorInteractive,
                                                                                folder: "categories",
                                                                                label: "Photo",
                                                                                compact: true,
                                                                                onUploaded: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > displayCats.map() > <ImageUploadOverlay>.onUploaded]": (url_8)=>onQuickUpdateCategory?.(cat.id, {
                                                                                            image: url_8
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > displayCats.map() > <ImageUploadOverlay>.onUploaded]"]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1016,
                                                                                columnNumber: 851
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1016,
                                                                        columnNumber: 365
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "p",
                                                                        value: cat.name,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > displayCats.map() > <InlineText>.onChange]": (v_58)=>onQuickUpdateCategory?.(cat.id, {
                                                                                    name: v_58
                                                                                })
                                                                        }["StorefrontPageRenderer[renderSectionContent > displayCats.map() > <InlineText>.onChange]"],
                                                                        className: "mt-2.5 text-[13px] sm:text-[15px] font-medium text-[var(--title-color)] text-center line-clamp-1 group-hover:text-[var(--primary-color)]"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1020,
                                                                        columnNumber: 144
                                                                    }, this)
                                                                ]
                                                            }, cat.id, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1007,
                                                                columnNumber: 34
                                                            }, this);
                                                        }
                                                    }["StorefrontPageRenderer[renderSectionContent > displayCats.map()]"])
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1003,
                                                    columnNumber: 337
                                                }, this),
                                                !isGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <button>.onClick]": (e_14)=>{
                                                            e_14.stopPropagation();
                                                            catScrollerRef.current?.scrollBy({
                                                                left: 260,
                                                                behavior: "smooth"
                                                            });
                                                        }
                                                    }["StorefrontPageRenderer[renderSectionContent > <button>.onClick]"],
                                                    className: "hidden md:flex absolute -right-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1034,
                                                        columnNumber: 293
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1026,
                                                    columnNumber: 112
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 995,
                                            columnNumber: 472
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 991,
                                    columnNumber: 24
                                }, this);
                            }
                        case "TOP_SELLING":
                            {
                                const items_0 = sec_0.productIds && sec_0.productIds.length > 0 ? resolveFilteredProducts({
                                    ...sec_0,
                                    limit: sec_0.limit || 4
                                }, catalog.topSelling) : catalog.topSelling.slice(0, sec_0.limit || 4);
                                if (!items_0.length && !editable) {
                                    return null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Top Selling Products",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_55)=>patchSection?.({
                                                                title: v_55
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1045,
                                                    columnNumber: 92
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.viewAllHref || "/shop?flag=best-selling",
                                                    editable: isEditorInteractive,
                                                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.viewAllText || "View all \u2192",
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_56)=>patchSection?.({
                                                                    viewAllText: v_56
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1049,
                                                        columnNumber: 394
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1049,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1045,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 xl:grid-cols-2 gap-6",
                                            children: items_0.map({
                                                "StorefrontPageRenderer[renderSectionContent > items_0.map()]": (p_12)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$TopSellingCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        product: p_12,
                                                        buttonTextOverride: sec_0.cardButtonText,
                                                        editorInteractive: isEditorInteractive,
                                                        isEditorSelected: selectedProductId === p_12.id,
                                                        onEditorSelect: {
                                                            "StorefrontPageRenderer[renderSectionContent > items_0.map() > <TopSellingCard>.onEditorSelect]": (prod_1)=>{
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectProduct?.(prod_1);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > items_0.map() > <TopSellingCard>.onEditorSelect]"]
                                                    }, p_12.id, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1054,
                                                        columnNumber: 95
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > items_0.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1053,
                                            columnNumber: 118
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1045,
                                    columnNumber: 24
                                }, this);
                            }
                        case "BRANDS":
                            {
                                if (!editable) {
                                    return null;
                                }
                                const displayBrands = sec_0.brandIds && sec_0.brandIds.length > 0 ? sec_0.brandIds.map({
                                    "StorefrontPageRenderer[renderSectionContent > sec_0.brandIds.map()]": (id_0)=>catalog.brands.find({
                                            "StorefrontPageRenderer[renderSectionContent > sec_0.brandIds.map() > catalog.brands.find()]": (b)=>b.id === id_0
                                        }["StorefrontPageRenderer[renderSectionContent > sec_0.brandIds.map() > catalog.brands.find()]"])
                                }["StorefrontPageRenderer[renderSectionContent > sec_0.brandIds.map()]"]).filter(_StorefrontPageRendererRenderSectionContentAnonymous3) : catalog.brands;
                                if (!displayBrands.length && !editable) {
                                    return null;
                                }
                                const cols_2 = sec_0.columns || 5;
                                const brandGridCls = cols_2 === 3 ? "grid-cols-2 sm:grid-cols-3" : cols_2 === 4 ? "grid-cols-2 sm:grid-cols-4" : cols_2 === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Our Brands",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_52)=>patchSection?.({
                                                                title: v_52
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1077,
                                                    columnNumber: 92
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.viewAllHref || "/all-brands",
                                                    editable: isEditorInteractive,
                                                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.viewAllText || "See all \u2192",
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_53)=>patchSection?.({
                                                                    viewAllText: v_53
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1081,
                                                        columnNumber: 382
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1081,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1077,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `grid ${brandGridCls} gap-4`,
                                            children: displayBrands.map({
                                                "StorefrontPageRenderer[renderSectionContent > displayBrands.map()]": (brand)=>{
                                                    const isBrandSel = isEditorInteractive && selectedBrandId === brand.id;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        onClick: {
                                                            "StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <div>.onClick]": (e_11)=>{
                                                                if (!isEditorInteractive) {
                                                                    return;
                                                                }
                                                                e_11.stopPropagation();
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectBrand?.(brand);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <div>.onClick]"],
                                                        className: `relative bg-white border border-[#eeeeee] rounded-lg p-5 flex flex-col items-center justify-center gap-2 hover:border-[var(--primary-color)] hover:shadow-md transition-all group group/img ${isEditorInteractive ? isBrandSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                href: `/brand/${brand.slug}`,
                                                                editable: isEditorInteractive,
                                                                className: "flex flex-col items-center gap-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(brand.logo),
                                                                    alt: brand.name,
                                                                    className: "h-[64px] w-auto max-w-[124px] object-contain transition-transform group-hover:scale-105"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1097,
                                                                    columnNumber: 538
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1097,
                                                                columnNumber: 421
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                value: brand.name,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <InlineText>.onChange]": (v_54)=>onQuickUpdateBrand?.(brand.id, {
                                                                            name: v_54
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <InlineText>.onChange]"],
                                                                className: "text-xs font-semibold text-gray-700 group-hover:text-[var(--primary-color)]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1097,
                                                                columnNumber: 708
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "logos",
                                                                label: "Logo",
                                                                compact: true,
                                                                onUploaded: {
                                                                    "StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <ImageUploadOverlay>.onUploaded]": (url_7)=>onQuickUpdateBrand?.(brand.id, {
                                                                            logo: url_7
                                                                        })
                                                                }["StorefrontPageRenderer[renderSectionContent > displayBrands.map() > <ImageUploadOverlay>.onUploaded]"]
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1101,
                                                                columnNumber: 214
                                                            }, this)
                                                        ]
                                                    }, brand.id, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1088,
                                                        columnNumber: 32
                                                    }, this);
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > displayBrands.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1085,
                                            columnNumber: 118
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1077,
                                    columnNumber: 24
                                }, this);
                            }
                        case "PRODUCT_SLIDER":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductCarouselBlock, {
                                    sec: sec_0,
                                    products: resolveFilteredProducts(sec_0),
                                    editable: isEditorInteractive,
                                    selectedProductId: selectedProductId,
                                    onSelectProduct: onSelectProduct,
                                    onSelectSection: {
                                        "StorefrontPageRenderer[renderSectionContent > <ProductCarouselBlock>.onSelectSection]": ()=>onSelectSection?.(sec_0.id)
                                    }["StorefrontPageRenderer[renderSectionContent > <ProductCarouselBlock>.onSelectSection]"],
                                    onUpdate: patchSection
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1111,
                                    columnNumber: 24
                                }, this);
                            }
                        case "PRODUCT_GRID":
                            {
                                const items = resolveFilteredProducts(sec_0);
                                const cols_1 = sec_0.columns || 4;
                                const gridCols = cols_1 === 2 ? "grid-cols-2" : cols_1 === 3 ? "grid-cols-2 lg:grid-cols-3" : cols_1 === 5 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : cols_1 === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            as: "h2",
                                                            value: sec_0.title,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_49)=>patchSection?.({
                                                                        title: v_49
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            style: hStyle,
                                                            className: "gb-section-head text-[18px] sm:text-[22px] font-bold text-[var(--title-color)]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1120,
                                                            columnNumber: 103
                                                        }, this),
                                                        sec_0.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            as: "p",
                                                            value: sec_0.subtitle,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_50)=>patchSection?.({
                                                                        subtitle: v_50
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            style: subStyle,
                                                            className: "text-xs text-gray-500 mt-1 pb-2"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1124,
                                                            columnNumber: 224
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1120,
                                                    columnNumber: 98
                                                }, this),
                                                sec_0.viewAllHref || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.viewAllHref || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.viewAllText || "View all \u2192",
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_51)=>patchSection?.({
                                                                    viewAllText: v_51
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1128,
                                                        columnNumber: 391
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1128,
                                                    columnNumber: 219
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1120,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `grid ${gridCols} gap-4`,
                                            children: items.map({
                                                "StorefrontPageRenderer[renderSectionContent > items.map()]": (p_11)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        product: p_11,
                                                        buttonTextOverride: sec_0.cardButtonText,
                                                        editorInteractive: isEditorInteractive,
                                                        isEditorSelected: selectedProductId === p_11.id,
                                                        onEditorSelect: {
                                                            "StorefrontPageRenderer[renderSectionContent > items.map() > <ProductCard>.onEditorSelect]": (prod_0)=>{
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectProduct?.(prod_0);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > items.map() > <ProductCard>.onEditorSelect]"]
                                                    }, p_11.id, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1133,
                                                        columnNumber: 93
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > items.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1132,
                                            columnNumber: 126
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1120,
                                    columnNumber: 24
                                }, this);
                            }
                        case "MID_BANNER":
                            {
                                const imgUrl = sec_0.imageUrl || catalog.midBanner?.desktopImage || FALLBACK_MID_BANNER.desktopImage;
                                const dest = sec_0.ctaHref || catalog.midBanner?.linkUrl || FALLBACK_MID_BANNER.linkUrl || "/shop";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group/img",
                                    style: {
                                        borderRadius: radius || "24px",
                                        overflow: "hidden"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                            href: dest,
                                            editable: isEditorInteractive,
                                            className: `block border border-[#e8ddd2] ${elev || "shadow-md"}`,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(imgUrl),
                                                alt: sec_0.title,
                                                style: sec_0.minHeight ? {
                                                    height: `${sec_0.minHeight}px`
                                                } : undefined,
                                                className: "w-full h-auto max-h-[420px] object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1148,
                                                columnNumber: 141
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1148,
                                            columnNumber: 20
                                        }, this),
                                        (sec_0.subtitle || sec_0.ctaText) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-black/40 p-6 flex flex-col justify-center items-start text-white",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h3",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_46)=>patchSection?.({
                                                                title: v_46
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "text-xl sm:text-3xl font-extrabold"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1150,
                                                    columnNumber: 243
                                                }, this),
                                                sec_0.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_47)=>patchSection?.({
                                                                subtitle: v_47
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "text-xs sm:text-sm opacity-90 mt-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1154,
                                                    columnNumber: 164
                                                }, this),
                                                sec_0.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: dest,
                                                    editable: isEditorInteractive,
                                                    className: "mt-3 px-5 py-2 rounded-xl text-white text-xs font-extrabold",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.ctaText,
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_48)=>patchSection?.({
                                                                    ctaText: v_48
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1160,
                                                        columnNumber: 24
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1158,
                                                    columnNumber: 164
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1150,
                                            columnNumber: 141
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                            editable: isEditorInteractive,
                                            folder: "banners",
                                            onUploaded: {
                                                "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_6)=>patchSection?.({
                                                        imageUrl: url_6
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1164,
                                            columnNumber: 120
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1145,
                                    columnNumber: 24
                                }, this);
                            }
                        case "IMAGE_GALLERY":
                            {
                                const cards_0 = sec_0.items || [];
                                const cols_0 = sec_0.columns || 2;
                                const colCls_0 = cols_0 === 1 ? "grid-cols-1" : cols_0 === 3 ? "grid-cols-1 md:grid-cols-3" : cols_0 === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-2";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        sec_0.title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            as: "h2",
                                            value: sec_0.title,
                                            editable: isEditorInteractive,
                                            onChange: {
                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_42)=>patchSection?.({
                                                        title: v_42
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                            style: hStyle,
                                            className: "text-lg sm:text-xl font-extrabold text-[var(--title-color)]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1175,
                                            columnNumber: 66
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `grid ${colCls_0} gap-4`,
                                            children: cards_0.map({
                                                "StorefrontPageRenderer[renderSectionContent > cards_0.map()]": (it_1, idx_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            borderRadius: radius || "16px",
                                                            minHeight: sec_0.minHeight || 210
                                                        },
                                                        className: `relative overflow-hidden border border-gray-200 bg-gray-900 group/img flex items-end ${elev || "shadow-xs"}`,
                                                        children: [
                                                            it_1.imageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(it_1.imageUrl),
                                                                alt: it_1.title,
                                                                className: "absolute inset-0 w-full h-full object-cover opacity-85 group-hover/img:scale-[1.02] transition-transform duration-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1183,
                                                                columnNumber: 166
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1183,
                                                                columnNumber: 358
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "banners",
                                                                onUploaded: {
                                                                    "StorefrontPageRenderer[renderSectionContent > cards_0.map() > <ImageUploadOverlay>.onUploaded]": (url_5)=>{
                                                                        const next_11 = [
                                                                            ...cards_0
                                                                        ];
                                                                        next_11[idx_2] = {
                                                                            ...it_1,
                                                                            imageUrl: url_5
                                                                        };
                                                                        patchSection?.({
                                                                            items: next_11
                                                                        });
                                                                    }
                                                                }["StorefrontPageRenderer[renderSectionContent > cards_0.map() > <ImageUploadOverlay>.onUploaded]"]
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1183,
                                                                columnNumber: 473
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative z-10 p-5 text-white space-y-1 w-full",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "h3",
                                                                        value: it_1.title,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]": (v_43)=>{
                                                                                const next_12 = [
                                                                                    ...cards_0
                                                                                ];
                                                                                next_12[idx_2] = {
                                                                                    ...it_1,
                                                                                    title: v_43
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_12
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]"],
                                                                        className: "text-lg font-extrabold"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1194,
                                                                        columnNumber: 191
                                                                    }, this),
                                                                    (it_1.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "p",
                                                                        value: it_1.subtitle,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]": (v_44)=>{
                                                                                const next_13 = [
                                                                                    ...cards_0
                                                                                ];
                                                                                next_13[idx_2] = {
                                                                                    ...it_1,
                                                                                    subtitle: v_44
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_13
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]"],
                                                                        placeholder: "Add caption...",
                                                                        className: "text-xs text-gray-200"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1205,
                                                                        columnNumber: 198
                                                                    }, this),
                                                                    it_1.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                        href: it_1.ctaHref || "/shop",
                                                                        editable: isEditorInteractive,
                                                                        className: "inline-block pt-1 text-xs font-extrabold underline text-[#f8b400]",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                            value: it_1.ctaText,
                                                                            editable: isEditorInteractive,
                                                                            onChange: {
                                                                                "StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]": (v_45)=>{
                                                                                    const next_14 = [
                                                                                        ...cards_0
                                                                                    ];
                                                                                    next_14[idx_2] = {
                                                                                        ...it_1,
                                                                                        ctaText: v_45
                                                                                    };
                                                                                    patchSection?.({
                                                                                        items: next_14
                                                                                    });
                                                                                }
                                                                            }["StorefrontPageRenderer[renderSectionContent > cards_0.map() > <InlineText>.onChange]"]
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                            lineNumber: 1216,
                                                                            columnNumber: 351
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1216,
                                                                        columnNumber: 200
                                                                    }, this) : null
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1194,
                                                                columnNumber: 128
                                                            }, this)
                                                        ]
                                                    }, it_1.id || idx_2, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1180,
                                                        columnNumber: 104
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > cards_0.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1179,
                                            columnNumber: 191
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1175,
                                    columnNumber: 24
                                }, this);
                            }
                        case "PROMO_BANNER":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#1e1e1e",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#ffffff",
                                        borderRadius: radius || "20px"
                                    },
                                    className: `p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden ${elev || "shadow-md"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-8 space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-2",
                                                    children: [
                                                        sec_0.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.badgeText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_38)=>patchSection?.({
                                                                        badgeText: v_38
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                            className: "inline-block px-3 py-1 rounded-full text-white text-[11px] font-extrabold uppercase",
                                                            style: {
                                                                backgroundColor: sec_0.accentColor || settings.primaryColor
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1237,
                                                            columnNumber: 247
                                                        }, this) : null,
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownBadge, {
                                                            endsAt: sec_0.countdownEndsAt
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1243,
                                                            columnNumber: 36
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1237,
                                                    columnNumber: 177
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_39)=>patchSection?.({
                                                                title: v_39
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-3xl font-extrabold leading-tight"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1243,
                                                    columnNumber: 91
                                                }, this),
                                                (sec_0.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_40)=>patchSection?.({
                                                                subtitle: v_40
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs sm:text-sm opacity-90 max-w-2xl"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1247,
                                                    columnNumber: 218
                                                }, this),
                                                sec_0.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.ctaHref || "/offered/product",
                                                    editable: isEditorInteractive,
                                                    className: "inline-block mt-1 px-6 py-2.5 rounded-xl text-white font-extrabold text-sm shadow hover:opacity-95",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_41)=>patchSection?.({
                                                                        ctaText: v_41
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1253,
                                                            columnNumber: 24
                                                        }, this),
                                                        " →"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1251,
                                                    columnNumber: 185
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1237,
                                            columnNumber: 136
                                        }, this),
                                        sec_0.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-4 relative rounded-xl overflow-hidden shadow-lg group/img",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    src: sec_0.imageUrl,
                                                    alt: sec_0.title,
                                                    className: "w-full h-48 object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1257,
                                                    columnNumber: 233
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                    editable: isEditorInteractive,
                                                    folder: "banners",
                                                    onUploaded: {
                                                        "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_4)=>patchSection?.({
                                                                imageUrl: url_4
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1257,
                                                    columnNumber: 322
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1257,
                                            columnNumber: 146
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1232,
                                    columnNumber: 24
                                }, this);
                            }
                        case "SPLIT_STORY":
                            {
                                const imgRight = sec_0.imagePosition === "right";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#FFF4EB",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#1e1e1e",
                                        borderRadius: radius || "20px"
                                    },
                                    className: `border border-gray-200/80 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                                    children: [
                                        sec_0.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `lg:col-span-5 relative rounded-xl overflow-hidden shadow-sm group/img ${imgRight ? "lg:order-2" : ""}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    src: sec_0.imageUrl,
                                                    alt: sec_0.title,
                                                    className: "w-full h-64 object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1271,
                                                    columnNumber: 270
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                    editable: isEditorInteractive,
                                                    folder: "banners",
                                                    onUploaded: {
                                                        "StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]": (url_3)=>patchSection?.({
                                                                imageUrl: url_3
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <ImageUploadOverlay>.onUploaded]"]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1271,
                                                    columnNumber: 359
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1271,
                                            columnNumber: 149
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `lg:col-span-7 space-y-3 ${imgRight ? "lg:order-1" : ""}`,
                                            children: [
                                                sec_0.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "div",
                                                    value: sec_0.badgeText,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_34)=>patchSection?.({
                                                                badgeText: v_34
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "text-xs font-extrabold uppercase tracking-wider",
                                                    style: {
                                                        color: sec_0.accentColor || settings.primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1275,
                                                    columnNumber: 216
                                                }, this) : null,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_35)=>patchSection?.({
                                                                title: v_35
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-2xl font-extrabold leading-snug"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1281,
                                                    columnNumber: 34
                                                }, this),
                                                (sec_0.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_36)=>patchSection?.({
                                                                subtitle: v_36
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs sm:text-sm opacity-85 leading-relaxed"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1285,
                                                    columnNumber: 217
                                                }, this),
                                                sec_0.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.ctaHref || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "inline-block px-5 py-2.5 rounded-xl text-white text-xs font-extrabold hover:opacity-95",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || "#1e1e1e"
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_37)=>patchSection?.({
                                                                        ctaText: v_37
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1291,
                                                            columnNumber: 24
                                                        }, this),
                                                        " →"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1289,
                                                    columnNumber: 191
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1275,
                                            columnNumber: 122
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1266,
                                    columnNumber: 24
                                }, this);
                            }
                        case "MULTI_COLUMN":
                            {
                                const cards = sec_0.items || [];
                                const cols = sec_0.columns || 3;
                                const colCls = cols === 2 ? "grid-cols-1 md:grid-cols-2" : cols === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-3";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "transparent",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#1e1e1e",
                                        borderRadius: radius
                                    },
                                    className: sec_0.bgColor && sec_0.bgColor !== "transparent" ? `p-6 sm:p-8 border border-gray-200/80 ${elev}` : "",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `flex flex-col ${alignClass} mb-6`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_28)=>patchSection?.({
                                                                title: v_28
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-2xl font-extrabold"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1307,
                                                    columnNumber: 187
                                                }, this),
                                                sec_0.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_29)=>patchSection?.({
                                                                subtitle: v_29
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1311,
                                                    columnNumber: 178
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1307,
                                            columnNumber: 135
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `grid ${colCls} gap-5`,
                                            children: cards.map({
                                                "StorefrontPageRenderer[renderSectionContent > cards.map()]": (it_0, idx_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#ff9149]/60 transition",
                                                        children: [
                                                            it_0.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative h-44 bg-gray-100 overflow-hidden group/img",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        src: it_0.imageUrl,
                                                                        alt: it_0.title,
                                                                        className: "w-full h-full object-cover"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1316,
                                                                        columnNumber: 365
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                        editable: isEditorInteractive,
                                                                        folder: "banners",
                                                                        onUploaded: {
                                                                            "StorefrontPageRenderer[renderSectionContent > cards.map() > <ImageUploadOverlay>.onUploaded]": (url_2)=>{
                                                                                const next_6 = [
                                                                                    ...cards
                                                                                ];
                                                                                next_6[idx_1] = {
                                                                                    ...it_0,
                                                                                    imageUrl: url_2
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_6
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > cards.map() > <ImageUploadOverlay>.onUploaded]"]
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1316,
                                                                        columnNumber: 454
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1316,
                                                                columnNumber: 296
                                                            }, this) : null,
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "p-5 space-y-2 flex-1 flex flex-col justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-1.5",
                                                                        children: [
                                                                            it_0.badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                value: it_0.badge,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]": (v_30)=>{
                                                                                        const next_7 = [
                                                                                            ...cards
                                                                                        ];
                                                                                        next_7[idx_1] = {
                                                                                            ...it_0,
                                                                                            badge: v_30
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_7
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]"],
                                                                                className: "inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4EB] text-[#ff9149] text-[10px] font-extrabold uppercase"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1327,
                                                                                columnNumber: 253
                                                                            }, this) : null,
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "h3",
                                                                                value: it_0.title,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]": (v_31)=>{
                                                                                        const next_8 = [
                                                                                            ...cards
                                                                                        ];
                                                                                        next_8[idx_1] = {
                                                                                            ...it_0,
                                                                                            title: v_31
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_8
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]"],
                                                                                className: "text-base font-extrabold text-[#1e1e1e]"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1338,
                                                                                columnNumber: 245
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "p",
                                                                                value: it_0.subtitle,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]": (v_32)=>{
                                                                                        const next_9 = [
                                                                                            ...cards
                                                                                        ];
                                                                                        next_9[idx_1] = {
                                                                                            ...it_0,
                                                                                            subtitle: v_32
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_9
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]"],
                                                                                className: "text-xs text-gray-600 leading-relaxed"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1349,
                                                                                columnNumber: 172
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1327,
                                                                        columnNumber: 210
                                                                    }, this),
                                                                    it_0.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                        href: it_0.ctaHref || "/shop",
                                                                        editable: isEditorInteractive,
                                                                        className: "inline-block pt-2 text-xs font-extrabold text-[#ff9149] hover:underline",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                value: it_0.ctaText,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]": (v_33)=>{
                                                                                        const next_10 = [
                                                                                            ...cards
                                                                                        ];
                                                                                        next_10[idx_1] = {
                                                                                            ...it_0,
                                                                                            ctaText: v_33
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_10
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > cards.map() > <InlineText>.onChange]"]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1360,
                                                                                columnNumber: 349
                                                                            }, this),
                                                                            " ",
                                                                            "→"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1360,
                                                                        columnNumber: 192
                                                                    }, this) : null
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1327,
                                                                columnNumber: 142
                                                            }, this)
                                                        ]
                                                    }, it_0.id || idx_1, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1316,
                                                        columnNumber: 102
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > cards.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1315,
                                            columnNumber: 189
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1302,
                                    columnNumber: 24
                                }, this);
                            }
                        case "CUSTOM_COLUMNS":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$CustomColumnsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    sec: sec_0,
                                    editable: isEditorInteractive,
                                    products: catalog.allProducts.length ? catalog.allProducts : catalog.justForYou,
                                    primaryColor: sec_0.accentColor || settings.primaryColor,
                                    selectedWidgetRef: selectedSectionId === sec_0.id ? selectedWidgetRef : null,
                                    onSelectWidget: {
                                        "StorefrontPageRenderer[renderSectionContent > <CustomColumnsSection>.onSelectWidget]": (ref)=>{
                                            onSelectSection?.(sec_0.id);
                                            onSelectWidget?.(ref);
                                        }
                                    }["StorefrontPageRenderer[renderSectionContent > <CustomColumnsSection>.onSelectWidget]"],
                                    onSelectProduct: onSelectProduct,
                                    onUpdateSection: patchSection
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1376,
                                    columnNumber: 24
                                }, this);
                            }
                        case "RICH_TEXT":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#ffffff",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#1e1e1e",
                                        borderRadius: radius || "16px"
                                    },
                                    className: `border border-gray-200 p-6 sm:p-10 ${elev || "shadow-xs"}`,
                                    children: [
                                        sec_0.title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            as: "h2",
                                            value: sec_0.title,
                                            editable: isEditorInteractive,
                                            onChange: {
                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_27)=>patchSection?.({
                                                        title: v_27
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                            style: hStyle,
                                            className: "gb-section-head text-xl sm:text-2xl font-extrabold mb-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1390,
                                            columnNumber: 107
                                        }, this) : null,
                                        isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            contentEditable: true,
                                            suppressContentEditableWarning: true,
                                            onClick: _StorefrontPageRendererRenderSectionContentDivOnClick,
                                            onBlur: {
                                                "StorefrontPageRenderer[renderSectionContent > <div>.onBlur]": (e_10)=>patchSection?.({
                                                        htmlContent: e_10.currentTarget.innerHTML
                                                    })
                                            }["StorefrontPageRenderer[renderSectionContent > <div>.onBlur]"],
                                            dangerouslySetInnerHTML: {
                                                __html: sec_0.htmlContent || "<p>Click here to write your page content...</p>"
                                            },
                                            className: "gb-rich-html text-sm leading-relaxed outline-none rounded-lg p-2 -m-2 focus:ring-2 focus:ring-[#ff9149]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1394,
                                            columnNumber: 210
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-rich-html text-sm leading-relaxed",
                                            dangerouslySetInnerHTML: {
                                                __html: sec_0.htmlContent || ""
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1400,
                                            columnNumber: 143
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1385,
                                    columnNumber: 24
                                }, this);
                            }
                        case "FAQ_ACCORDION":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#ffffff",
                                        borderRadius: radius || "18px"
                                    },
                                    className: `border border-gray-200 p-6 sm:p-8 space-y-4 ${elev || "shadow-xs"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Frequently Asked Questions",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_23)=>patchSection?.({
                                                                title: v_23
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-2xl font-extrabold text-[#1e1e1e]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1409,
                                                    columnNumber: 106
                                                }, this),
                                                sec_0.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_24)=>patchSection?.({
                                                                subtitle: v_24
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs text-gray-500 mt-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1413,
                                                    columnNumber: 193
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1409,
                                            columnNumber: 101
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "divide-y border rounded-xl overflow-hidden bg-[#FDF6EE]/50",
                                            children: (sec_0.items || []).map({
                                                "StorefrontPageRenderer[renderSectionContent > (anonymous)()]": (q, idx_0)=>{
                                                    const key = `${sec_0.id}-${idx_0}`;
                                                    const open = isEditorInteractive || openFaqKey === key || openFaqKey === null && idx_0 === 0;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: {
                                                                    "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <button>.onClick]": (e_8)=>{
                                                                        e_8.stopPropagation();
                                                                        setOpenFaqKey(open && openFaqKey === key ? "" : key);
                                                                    }
                                                                }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <button>.onClick]"],
                                                                className: "w-full flex items-center justify-between gap-3 text-left",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "span",
                                                                        value: q.title,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_25)=>{
                                                                                const next_4 = [
                                                                                    ...sec_0.items || []
                                                                                ];
                                                                                next_4[idx_0] = {
                                                                                    ...q,
                                                                                    title: v_25
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_4
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                        className: "text-sm font-extrabold text-[#1e1e1e]"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1426,
                                                                        columnNumber: 182
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                        className: `w-4 h-4 text-[#ff9149] shrink-0 transition-transform ${open ? "rotate-180" : ""}`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1437,
                                                                        columnNumber: 172
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1421,
                                                                columnNumber: 73
                                                            }, this),
                                                            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "p",
                                                                value: q.subtitle,
                                                                editable: isEditorInteractive,
                                                                onChange: {
                                                                    "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_26)=>{
                                                                        const next_5 = [
                                                                            ...sec_0.items || []
                                                                        ];
                                                                        next_5[idx_0] = {
                                                                            ...q,
                                                                            subtitle: v_26
                                                                        };
                                                                        patchSection?.({
                                                                            items: next_5
                                                                        });
                                                                    }
                                                                }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                className: "text-xs text-gray-600 leading-relaxed mt-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1437,
                                                                columnNumber: 300
                                                            }, this)
                                                        ]
                                                    }, q.id || idx_0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1421,
                                                        columnNumber: 32
                                                    }, this);
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > (anonymous)()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1417,
                                            columnNumber: 168
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1406,
                                    columnNumber: 24
                                }, this);
                            }
                        case "VIDEO_SPOTLIGHT":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#ffffff",
                                        borderRadius: radius || "20px"
                                    },
                                    className: `border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-7 aspect-video rounded-xl overflow-hidden bg-black",
                                            children: sec_0.videoUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                                src: sec_0.videoUrl,
                                                title: sec_0.title,
                                                className: "w-full h-full",
                                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                                allowFullScreen: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1457,
                                                columnNumber: 219
                                            }, this) : null
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1457,
                                            columnNumber: 121
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-5 space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_20)=>patchSection?.({
                                                                title: v_20
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl font-extrabold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1457,
                                                    columnNumber: 471
                                                }, this),
                                                (sec_0.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_21)=>patchSection?.({
                                                                subtitle: v_21
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-sm text-gray-600 leading-relaxed"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1461,
                                                    columnNumber: 218
                                                }, this),
                                                sec_0.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.ctaHref || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "inline-block px-5 py-2.5 rounded-xl text-white font-extrabold text-xs",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_22)=>patchSection?.({
                                                                        ctaText: v_22
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1467,
                                                            columnNumber: 24
                                                        }, this),
                                                        " →"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1465,
                                                    columnNumber: 183
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1457,
                                            columnNumber: 430
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1454,
                                    columnNumber: 24
                                }, this);
                            }
                        case "COMBO_DEALS":
                            {
                                const combos = sec_0.productIds && sec_0.productIds.length > 0 ? resolveFilteredProducts({
                                    ...sec_0,
                                    limit: sec_0.limit || 6
                                }, catalog.comboDeals) : catalog.comboDeals.slice(0, sec_0.limit || 6);
                                if (!combos.length && !editable) {
                                    return null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Special Combo & Bundle Packs",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_16)=>patchSection?.({
                                                                title: v_16
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1482,
                                                    columnNumber: 92
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.viewAllHref || "/shop?flag=combo",
                                                    editable: isEditorInteractive,
                                                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.viewAllText || "View all combos \u2192",
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_17)=>patchSection?.({
                                                                    viewAllText: v_17
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1486,
                                                        columnNumber: 387
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1486,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1482,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
                                            children: combos.map({
                                                "StorefrontPageRenderer[renderSectionContent > combos.map()]": (combo)=>{
                                                    const save = combo.regularPrice && combo.regularPrice > combo.price ? combo.regularPrice - combo.price : 0;
                                                    const isComboSel = isEditorInteractive && selectedProductId === combo.id;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        onClick: {
                                                            "StorefrontPageRenderer[renderSectionContent > combos.map() > <div>.onClick]": (e_6)=>{
                                                                if (!isEditorInteractive) {
                                                                    return;
                                                                }
                                                                e_6.stopPropagation();
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectProduct?.(combo);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > combos.map() > <div>.onClick]"],
                                                        className: `bg-white border border-[#cccccc] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--primary-color)] transition-all relative group ${isEditorInteractive ? isComboSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80" : ""}`,
                                                        children: [
                                                            isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `absolute top-1.5 right-2 z-20 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isComboSel ? "bg-[#0d99ff] text-white" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                                                        className: "w-2.5 h-2.5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1503,
                                                                        columnNumber: 677
                                                                    }, this),
                                                                    " Edit Combo"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1503,
                                                                columnNumber: 419
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "p-4 flex gap-4 items-center",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "relative w-28 h-28 rounded-lg overflow-hidden border shrink-0 group/img",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                                href: `/products/${combo.slug}`,
                                                                                editable: isEditorInteractive,
                                                                                className: "block w-full h-full",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                    src: combo.thumbnail,
                                                                                    alt: combo.name,
                                                                                    className: "w-full h-full object-cover"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                    lineNumber: 1503,
                                                                                    columnNumber: 971
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1503,
                                                                                columnNumber: 864
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                                editable: isEditorInteractive,
                                                                                folder: "products",
                                                                                label: "Photo",
                                                                                compact: true,
                                                                                onUploaded: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > combos.map() > <ImageUploadOverlay>.onUploaded]": (url_1)=>onQuickUpdateProduct?.(combo.id, {
                                                                                            thumbnail: url_1
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > combos.map() > <ImageUploadOverlay>.onUploaded]"]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1503,
                                                                                columnNumber: 1074
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1503,
                                                                        columnNumber: 775
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "min-w-0 flex-1",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-[#168755] mb-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                                                                        className: "w-3 h-3"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                        lineNumber: 1507,
                                                                                        columnNumber: 306
                                                                                    }, this),
                                                                                    " Bundle Pack"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1507,
                                                                                columnNumber: 171
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "div",
                                                                                value: combo.name,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > combos.map() > <InlineText>.onChange]": (v_18)=>onQuickUpdateProduct?.(combo.id, {
                                                                                            name: v_18
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > combos.map() > <InlineText>.onChange]"],
                                                                                className: "font-bold text-sm text-[var(--title-color)] line-clamp-2"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1507,
                                                                                columnNumber: 356
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mt-2 flex items-center gap-2 flex-wrap",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-lg font-extrabold text-[var(--primary-color)]",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(combo.price)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                        lineNumber: 1511,
                                                                                        columnNumber: 248
                                                                                    }, this),
                                                                                    save > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-xs bg-[#bfdb38] text-[#111827] font-bold px-2 py-0.5 rounded-full",
                                                                                        children: [
                                                                                            "Save ",
                                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(save)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                        lineNumber: 1511,
                                                                                        columnNumber: 362
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1511,
                                                                                columnNumber: 192
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1507,
                                                                        columnNumber: 139
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1503,
                                                                columnNumber: 730
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "p-3 border-t flex gap-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: {
                                                                        "StorefrontPageRenderer[renderSectionContent > combos.map() > <button>.onClick]": (e_7)=>{
                                                                            if (editable) {
                                                                                e_7.stopPropagation();
                                                                                return;
                                                                            }
                                                                            addToCart(combo, 1, "0-0");
                                                                        }
                                                                    }["StorefrontPageRenderer[renderSectionContent > combos.map() > <button>.onClick]"],
                                                                    className: "flex-1 py-2 rounded-lg text-white text-xs font-bold hover:opacity-95",
                                                                    style: {
                                                                        backgroundColor: settings.primaryColor
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        value: sec_0.cardButtonText || "Add Combo to Cart",
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > combos.map() > <InlineText>.onChange]": (v_19)=>patchSection?.({
                                                                                    cardButtonText: v_19
                                                                                })
                                                                        }["StorefrontPageRenderer[renderSectionContent > combos.map() > <InlineText>.onChange]"]
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1521,
                                                                        columnNumber: 32
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1511,
                                                                    columnNumber: 541
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1511,
                                                                columnNumber: 500
                                                            }, this)
                                                        ]
                                                    }, combo.id, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1494,
                                                        columnNumber: 32
                                                    }, this);
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > combos.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1490,
                                            columnNumber: 118
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1482,
                                    columnNumber: 24
                                }, this);
                            }
                        case "JUST_FOR_YOU":
                            {
                                const jfyItems = sec_0.productIds && sec_0.productIds.length > 0 ? resolveFilteredProducts(sec_0, catalog.justForYou) : catalog.justForYou;
                                if (!jfyItems.length && !editable) {
                                    return null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title || "Just For You",
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_14)=>patchSection?.({
                                                                title: v_14
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1535,
                                                    columnNumber: 92
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: sec_0.viewAllHref || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec_0.viewAllText || "View All Products \u2192",
                                                        editable: isEditorInteractive,
                                                        onChange: {
                                                            "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_15)=>patchSection?.({
                                                                    viewAllText: v_15
                                                                })
                                                        }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1539,
                                                        columnNumber: 376
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1539,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1535,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4",
                                            children: jfyItems.map({
                                                "StorefrontPageRenderer[renderSectionContent > jfyItems.map()]": (p_10)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        product: p_10,
                                                        buttonTextOverride: sec_0.cardButtonText,
                                                        editorInteractive: isEditorInteractive,
                                                        isEditorSelected: selectedProductId === p_10.id,
                                                        onEditorSelect: {
                                                            "StorefrontPageRenderer[renderSectionContent > jfyItems.map() > <ProductCard>.onEditorSelect]": (prod)=>{
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectProduct?.(prod);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > jfyItems.map() > <ProductCard>.onEditorSelect]"]
                                                    }, p_10.id, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1544,
                                                        columnNumber: 96
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > jfyItems.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1543,
                                            columnNumber: 118
                                        }, this),
                                        hasMoreJustForYou && onLoadMoreJustForYou && !editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-7 text-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                disabled: loadingMoreJustForYou,
                                                onClick: onLoadMoreJustForYou,
                                                className: "px-8 py-2.5 rounded-full text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-60",
                                                style: {
                                                    backgroundColor: settings.primaryColor
                                                },
                                                children: loadingMoreJustForYou ? "Loading..." : "Load More"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1550,
                                                columnNumber: 188
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1550,
                                            columnNumber: 154
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1535,
                                    columnNumber: 24
                                }, this);
                            }
                        case "TESTIMONIALS":
                            {
                                const useCustomItems = Array.isArray(sec_0.items) && sec_0.items.length > 0;
                                if (!useCustomItems && !catalog.testimonials.length && !editable) {
                                    return null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "gb-section-bar flex items-end justify-between",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                as: "h2",
                                                value: sec_0.title || "Customer Testimonials",
                                                editable: isEditorInteractive,
                                                onChange: {
                                                    "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_7)=>patchSection?.({
                                                            title: v_7
                                                        })
                                                }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                style: hStyle,
                                                className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1560,
                                                columnNumber: 92
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1560,
                                            columnNumber: 29
                                        }, this),
                                        useCustomItems ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-3 gap-5",
                                            children: sec_0.items.map({
                                                "StorefrontPageRenderer[renderSectionContent > sec_0.items.map()]": (it, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-0.5 text-[#f8b400] mb-3",
                                                                        children: [
                                                                            1,
                                                                            2,
                                                                            3,
                                                                            4,
                                                                            5
                                                                        ].map({
                                                                            "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > (anonymous)()]": (star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    type: "button",
                                                                                    onClick: {
                                                                                        "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > (anonymous)() > <button>.onClick]": (e_3)=>{
                                                                                            if (!isEditorInteractive) {
                                                                                                return;
                                                                                            }
                                                                                            e_3.stopPropagation();
                                                                                            const next = [
                                                                                                ...sec_0.items
                                                                                            ];
                                                                                            next[idx] = {
                                                                                                ...it,
                                                                                                rating: star
                                                                                            };
                                                                                            patchSection?.({
                                                                                                items: next
                                                                                            });
                                                                                        }
                                                                                    }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > (anonymous)() > <button>.onClick]"],
                                                                                    className: isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                        className: `w-4 h-4 ${star <= (it.rating || 5) ? "fill-current" : "text-gray-300"}`
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                        lineNumber: 1581,
                                                                                        columnNumber: 223
                                                                                    }, this)
                                                                                }, star, false, {
                                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                    lineNumber: 1566,
                                                                                    columnNumber: 123
                                                                                }, this)
                                                                        }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > (anonymous)()]"])
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1565,
                                                                        columnNumber: 241
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "p",
                                                                        value: it.subtitle,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]": (v_8)=>{
                                                                                const next_0 = [
                                                                                    ...sec_0.items
                                                                                ];
                                                                                next_0[idx] = {
                                                                                    ...it,
                                                                                    subtitle: v_8
                                                                                };
                                                                                patchSection?.({
                                                                                    items: next_0
                                                                                });
                                                                            }
                                                                        }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]"],
                                                                        className: "text-[14px] text-[#2a2725] leading-relaxed"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1582,
                                                                        columnNumber: 122
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1565,
                                                                columnNumber: 236
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3 mt-4 pt-3 border-t border-gray-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                src: it.imageUrl,
                                                                                alt: it.title,
                                                                                className: "w-full h-full object-cover"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1593,
                                                                                columnNumber: 352
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                                editable: isEditorInteractive,
                                                                                folder: "avatars",
                                                                                label: "",
                                                                                compact: true,
                                                                                onUploaded: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <ImageUploadOverlay>.onUploaded]": (url)=>{
                                                                                        const next_1 = [
                                                                                            ...sec_0.items
                                                                                        ];
                                                                                        next_1[idx] = {
                                                                                            ...it,
                                                                                            imageUrl: url
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_1
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <ImageUploadOverlay>.onUploaded]"]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1593,
                                                                                columnNumber: 437
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1593,
                                                                        columnNumber: 261
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "div",
                                                                                value: it.title,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]": (v_9)=>{
                                                                                        const next_2 = [
                                                                                            ...sec_0.items
                                                                                        ];
                                                                                        next_2[idx] = {
                                                                                            ...it,
                                                                                            title: v_9
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_2
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]"],
                                                                                className: "font-bold text-sm text-[#1e1e1e]"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1604,
                                                                                columnNumber: 147
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "div",
                                                                                value: it.authorRole || "Verified Buyer",
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]": (v_10)=>{
                                                                                        const next_3 = [
                                                                                            ...sec_0.items
                                                                                        ];
                                                                                        next_3[idx] = {
                                                                                            ...it,
                                                                                            authorRole: v_10
                                                                                        };
                                                                                        patchSection?.({
                                                                                            items: next_3
                                                                                        });
                                                                                    }
                                                                                }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map() > <InlineText>.onChange]"],
                                                                                className: "text-xs text-gray-500"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1615,
                                                                                columnNumber: 171
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1604,
                                                                        columnNumber: 142
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1593,
                                                                columnNumber: 185
                                                            }, this)
                                                        ]
                                                    }, it.id || idx, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1565,
                                                        columnNumber: 104
                                                    }, this)
                                            }["StorefrontPageRenderer[renderSectionContent > sec_0.items.map()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1564,
                                            columnNumber: 228
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 md:grid-cols-3 gap-5",
                                            children: catalog.testimonials.slice(0, sec_0.limit || 3).map({
                                                "StorefrontPageRenderer[renderSectionContent > (anonymous)()]": (t)=>{
                                                    const isTestiSel = isEditorInteractive && selectedTestimonialId === t.id;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        onClick: {
                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <div>.onClick]": (e_4)=>{
                                                                if (!isEditorInteractive) {
                                                                    return;
                                                                }
                                                                e_4.stopPropagation();
                                                                onSelectSection?.(sec_0.id);
                                                                onSelectTestimonial?.(t);
                                                            }
                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <div>.onClick]"],
                                                        className: `bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between transition ${isEditorInteractive ? isTestiSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-0.5 text-[#f8b400] mb-3",
                                                                        children: [
                                                                            1,
                                                                            2,
                                                                            3,
                                                                            4,
                                                                            5
                                                                        ].map({
                                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > (anonymous)()]": (star_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    type: "button",
                                                                                    onClick: {
                                                                                        "StorefrontPageRenderer[renderSectionContent > (anonymous)() > (anonymous)() > <button>.onClick]": (e_5)=>{
                                                                                            if (!isEditorInteractive) {
                                                                                                return;
                                                                                            }
                                                                                            e_5.stopPropagation();
                                                                                            onQuickUpdateTestimonial?.(t.id, {
                                                                                                rating: star_0
                                                                                            });
                                                                                        }
                                                                                    }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > (anonymous)() > <button>.onClick]"],
                                                                                    className: isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                        className: `w-4 h-4 ${star_0 <= (t.rating || 5) ? "fill-current" : "text-gray-300"}`
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                        lineNumber: 1650,
                                                                                        columnNumber: 221
                                                                                    }, this)
                                                                                }, star_0, false, {
                                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                    lineNumber: 1640,
                                                                                    columnNumber: 123
                                                                                }, this)
                                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > (anonymous)()]"])
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1639,
                                                                        columnNumber: 339
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                        as: "p",
                                                                        value: t.quote,
                                                                        editable: isEditorInteractive,
                                                                        onChange: {
                                                                            "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_11)=>onQuickUpdateTestimonial?.(t.id, {
                                                                                    quote: v_11
                                                                                })
                                                                        }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                        className: "text-[14px] text-[#2a2725] leading-relaxed"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1651,
                                                                        columnNumber: 120
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1639,
                                                                columnNumber: 334
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3 mt-4 pt-3 border-t border-gray-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                                src: t.avatar,
                                                                                alt: t.authorName,
                                                                                className: "w-12 h-12 object-cover"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1655,
                                                                                columnNumber: 350
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                                editable: isEditorInteractive,
                                                                                folder: "avatars",
                                                                                label: "",
                                                                                compact: true,
                                                                                onUploaded: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <ImageUploadOverlay>.onUploaded]": (url_0)=>onQuickUpdateTestimonial?.(t.id, {
                                                                                            avatar: url_0
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <ImageUploadOverlay>.onUploaded]"]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1655,
                                                                                columnNumber: 432
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1655,
                                                                        columnNumber: 259
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "div",
                                                                                value: t.authorName,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_12)=>onQuickUpdateTestimonial?.(t.id, {
                                                                                            authorName: v_12
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                                className: "font-bold text-sm text-[#1e1e1e]"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1659,
                                                                                columnNumber: 145
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                                as: "div",
                                                                                value: t.designation,
                                                                                editable: isEditorInteractive,
                                                                                onChange: {
                                                                                    "StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]": (v_13)=>onQuickUpdateTestimonial?.(t.id, {
                                                                                            designation: v_13
                                                                                        })
                                                                                }["StorefrontPageRenderer[renderSectionContent > (anonymous)() > <InlineText>.onChange]"],
                                                                                className: "text-xs text-gray-500"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                                lineNumber: 1663,
                                                                                columnNumber: 169
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1659,
                                                                        columnNumber: 140
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1655,
                                                                columnNumber: 183
                                                            }, this)
                                                        ]
                                                    }, t.id, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1630,
                                                        columnNumber: 32
                                                    }, this);
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > (anonymous)()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1627,
                                            columnNumber: 101
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1560,
                                    columnNumber: 24
                                }, this);
                            }
                        case "CONTACT_CTA":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#1e1e1e",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#ffffff",
                                        borderRadius: radius || "20px"
                                    },
                                    className: `p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev || "shadow-md"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-7 space-y-2.5",
                                            children: [
                                                sec_0.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: sec_0.badgeText,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_3)=>patchSection?.({
                                                                badgeText: v_3
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase text-white",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1678,
                                                    columnNumber: 184
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_4)=>patchSection?.({
                                                                title: v_4
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-3xl font-extrabold"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1684,
                                                    columnNumber: 27
                                                }, this),
                                                sec_0.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_5)=>patchSection?.({
                                                                subtitle: v_5
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs sm:text-sm opacity-85"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1688,
                                                    columnNumber: 179
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-4 pt-2 text-xs opacity-90",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-flex items-center gap-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                                    className: "w-4 h-4 text-[#ff9149]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1692,
                                                                    columnNumber: 271
                                                                }, this),
                                                                " ",
                                                                settings.address
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1692,
                                                            columnNumber: 220
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-flex items-center gap-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                                    className: "w-4 h-4 text-[#ff9149]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1692,
                                                                    columnNumber: 393
                                                                }, this),
                                                                " ",
                                                                settings.hotline
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1692,
                                                            columnNumber: 342
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1692,
                                                    columnNumber: 158
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1678,
                                            columnNumber: 121
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-5 flex flex-wrap lg:justify-end gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: editable ? undefined : `tel:${settings.hotline}`,
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <a>.onClick]": (e_1)=>editable && e_1.preventDefault()
                                                    }["StorefrontPageRenderer[renderSectionContent > <a>.onClick]"],
                                                    className: "px-5 py-3 rounded-xl bg-white text-[#1e1e1e] font-extrabold text-xs inline-flex items-center gap-2 shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                            className: "w-4 h-4 text-[#ff9149]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1694,
                                                            columnNumber: 204
                                                        }, this),
                                                        " Call ",
                                                        settings.hotline
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1692,
                                                    columnNumber: 542
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: editable ? undefined : `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`,
                                                    target: "_blank",
                                                    rel: "noreferrer",
                                                    onClick: {
                                                        "StorefrontPageRenderer[renderSectionContent > <a>.onClick]": (e_2)=>editable && e_2.preventDefault()
                                                    }["StorefrontPageRenderer[renderSectionContent > <a>.onClick]"],
                                                    className: "px-5 py-3 rounded-xl bg-[#25D366] text-white font-extrabold text-xs inline-flex items-center gap-2 shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                            className: "w-4 h-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1696,
                                                            columnNumber: 204
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.ctaText || "WhatsApp Order Desk",
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_6)=>patchSection?.({
                                                                        ctaText: v_6
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1696,
                                                            columnNumber: 241
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1694,
                                                    columnNumber: 276
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1692,
                                            columnNumber: 475
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1673,
                                    columnNumber: 24
                                }, this);
                            }
                        case "NEWSLETTER_BANNER":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        backgroundColor: sec_0.bgColor || "#FFF4EB",
                                        backgroundImage: sec_0.bgGradient || undefined,
                                        color: sec_0.textColor || "#1e1e1e",
                                        borderRadius: radius || "20px"
                                    },
                                    className: `border border-[#ff9149]/25 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lg:col-span-7 space-y-2",
                                            children: [
                                                sec_0.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: sec_0.badgeText,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v)=>patchSection?.({
                                                                badgeText: v
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    className: "inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase text-white",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1709,
                                                    columnNumber: 194
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: sec_0.title,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_0)=>patchSection?.({
                                                                title: v_0
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: hStyle,
                                                    className: "text-xl sm:text-2xl font-extrabold"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1715,
                                                    columnNumber: 27
                                                }, this),
                                                (sec_0.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: sec_0.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_1)=>patchSection?.({
                                                                subtitle: v_1
                                                            })
                                                    }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"],
                                                    style: subStyle,
                                                    className: "text-xs sm:text-sm opacity-80"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1719,
                                                    columnNumber: 204
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1709,
                                            columnNumber: 133
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                            onSubmit: {
                                                "StorefrontPageRenderer[renderSectionContent > <form>.onSubmit]": (e)=>{
                                                    e.preventDefault();
                                                    if (editable) {
                                                        return;
                                                    }
                                                    if (newsletterValue.trim()) {
                                                        showToast("Subscribed to Fresh Harvest VIP Alerts!", "success");
                                                        setNewsletterValue("");
                                                    }
                                                }
                                            }["StorefrontPageRenderer[renderSectionContent > <form>.onSubmit]"],
                                            className: "lg:col-span-5 flex gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "text",
                                                    value: newsletterValue,
                                                    onChange: {
                                                        "StorefrontPageRenderer[renderSectionContent > <input>.onChange]": (e_0)=>setNewsletterValue(e_0.target.value)
                                                    }["StorefrontPageRenderer[renderSectionContent > <input>.onChange]"],
                                                    placeholder: "Enter Mobile Number or Email...",
                                                    className: "flex-1 px-4 py-3 rounded-xl bg-white border border-gray-300 text-xs focus:outline-none focus:border-[#ff9149]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1734,
                                                    columnNumber: 125
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "submit",
                                                    style: {
                                                        backgroundColor: sec_0.accentColor || settings.primaryColor
                                                    },
                                                    className: "px-5 py-3 rounded-xl text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1738,
                                                            columnNumber: 131
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: sec_0.ctaText || "Join Free",
                                                            editable: isEditorInteractive,
                                                            onChange: {
                                                                "StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]": (v_2)=>patchSection?.({
                                                                        ctaText: v_2
                                                                    })
                                                            }["StorefrontPageRenderer[renderSectionContent > <InlineText>.onChange]"]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1738,
                                                            columnNumber: 163
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1736,
                                                    columnNumber: 261
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1723,
                                            columnNumber: 164
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1704,
                                    columnNumber: 24
                                }, this);
                            }
                        case "SPACER_DIVIDER":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        height: sec_0.minHeight || 36
                                    },
                                    className: "flex items-center",
                                    children: (sec_0.borderWidth ?? 1) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            borderTopWidth: `${sec_0.borderWidth ?? 1}px`,
                                            borderColor: sec_0.borderColor || "#e5e7eb"
                                        },
                                        className: "w-full"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1748,
                                        columnNumber: 83
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1746,
                                    columnNumber: 24
                                }, this);
                            }
                        case "FREEFORM_CANVAS":
                            {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$InlineFreeformCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    sec: sec_0,
                                    editable: isEditorInteractive && selectedSectionId === sec_0.id,
                                    viewportMode: viewportMode,
                                    products: catalog.allProducts.length ? catalog.allProducts : catalog.justForYou,
                                    selectedElementId: selectedSectionId === sec_0.id ? selectedElementId : null,
                                    onSelectElement: onSelectElement,
                                    onUpdateSection: patchSection
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1755,
                                    columnNumber: 24
                                }, this);
                            }
                        case "DESIGN_FRAME":
                            {
                                const frames = catalog.designFrames || [];
                                const matched = sec_0.frameSlug ? frames.find({
                                    "StorefrontPageRenderer[renderSectionContent > frames.find()]": (f)=>f.slug === sec_0.frameSlug
                                }["StorefrontPageRenderer[renderSectionContent > frames.find()]"]) : frames[0];
                                if (!matched) {
                                    return editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-6 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white",
                                        children: "Select a saved Design Artboard in the right sidebar."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1764,
                                        columnNumber: 37
                                    }, this) : null;
                                }
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        borderRadius: radius || "16px"
                                    },
                                    className: "overflow-hidden shadow-xs",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ResponsiveDesignFrame"], {
                                        frame: matched,
                                        products: catalog.designProducts || catalog.allProducts
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1768,
                                        columnNumber: 58
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1766,
                                    columnNumber: 24
                                }, this);
                            }
                        default:
                            {
                                return null;
                            }
                    }
                }
            }["StorefrontPageRenderer[renderSectionContent]"];
            if (sections.length === 0 && isEditorInteractive) {
                let t16;
                let t17;
                if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
                    t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-base font-extrabold text-[#1e1e1e]",
                        children: "This Page Has No Sections Yet"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1781,
                        columnNumber: 17
                    }, this);
                    t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-gray-500 max-w-md mx-auto",
                        children: "Click below to add a Hero Banner, Custom Columns Row, Product Grid, Story Section, FAQ, or Freeform Figma Canvas!"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1782,
                        columnNumber: 17
                    }, this);
                    $[43] = t16;
                    $[44] = t17;
                } else {
                    t16 = $[43];
                    t17 = $[44];
                }
                let t18;
                if ($[45] !== onOpenAddModal) {
                    t18 = ({
                        "StorefrontPageRenderer[<button>.onClick]": ()=>onOpenAddModal?.(0)
                    })["StorefrontPageRenderer[<button>.onClick]"];
                    $[45] = onOpenAddModal;
                    $[46] = t18;
                } else {
                    t18 = $[46];
                }
                let t19;
                if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
                    t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1801,
                        columnNumber: 17
                    }, this);
                    $[47] = t19;
                } else {
                    t19 = $[47];
                }
                let t20;
                if ($[48] !== t18) {
                    t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gb-container py-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-2 border-dashed border-[#ff9149]/60 bg-white rounded-2xl p-12 text-center space-y-3",
                            children: [
                                t16,
                                t17,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: t18,
                                    className: "px-5 py-2.5 rounded-xl bg-[#ff9149] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow",
                                    children: [
                                        t19,
                                        " Add First Section"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1808,
                                    columnNumber: 171
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1808,
                            columnNumber: 53
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1808,
                        columnNumber: 17
                    }, this);
                    $[48] = t18;
                    $[49] = t20;
                } else {
                    t20 = $[49];
                }
                t15 = t20;
                break bb0;
            }
            let t16;
            if ($[50] !== isEditorInteractive) {
                t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$FloatingFormatToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    active: isEditorInteractive
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1819,
                    columnNumber: 15
                }, this);
                $[50] = isEditorInteractive;
                $[51] = t16;
            } else {
                t16 = $[51];
            }
            t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    t16,
                    sections.map({
                        "StorefrontPageRenderer[sections.map()]": (sec_1, idx_5)=>{
                            if (!sec_1.enabled && !isEditorInteractive) {
                                return null;
                            }
                            const responsiveHideClass = !editable ? `${sec_1.hideOnMobile ? "hidden md:block" : ""} ${sec_1.hideOnTablet ? "md:hidden lg:block" : ""} ${sec_1.hideOnDesktop ? "lg:hidden" : ""}` : "";
                            const padTop = sec_1.paddingTop ?? sec_1.paddingY ?? 16;
                            const padBottom = sec_1.paddingBottom ?? sec_1.paddingY ?? 16;
                            const widthCls = sec_1.containerWidth === "full" ? "w-full px-2 sm:px-4" : sec_1.containerWidth === "narrow" ? "gb-container max-w-4xl" : "gb-container";
                            const isSelected = isEditorInteractive && selectedSectionId === sec_1.id;
                            const body = renderSectionContent(sec_1);
                            if (!body && !isEditorInteractive) {
                                return null;
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: sec_1.anchorId || undefined,
                                style: {
                                    paddingTop: padTop,
                                    paddingBottom: padBottom,
                                    marginTop: sec_1.marginTop || undefined,
                                    marginBottom: sec_1.marginBottom || undefined,
                                    fontFamily: sec_1.fontFamily || undefined,
                                    borderTop: sec_1.borderWidth && sec_1.type !== "SPACER_DIVIDER" ? `${sec_1.borderWidth}px solid ${sec_1.borderColor || "#e5e7eb"}` : undefined
                                },
                                onClick: {
                                    "StorefrontPageRenderer[sections.map() > <div>.onClick]": (e_20)=>{
                                        if (!isEditorInteractive) {
                                            return;
                                        }
                                        e_20.stopPropagation();
                                        onSelectSection?.(sec_1.id);
                                        onSelectProduct?.(null);
                                        onSelectCategory?.(null);
                                        onSelectBrand?.(null);
                                        onSelectTestimonial?.(null);
                                    }
                                }["StorefrontPageRenderer[sections.map() > <div>.onClick]"],
                                className: `${responsiveHideClass} ${sec_1.customClass || ""} relative transition group/sec ${isEditorInteractive ? "cursor-pointer" : ""} ${!sec_1.enabled && isEditorInteractive ? "opacity-45 grayscale" : ""}`,
                                children: [
                                    isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `pointer-events-none absolute inset-x-2 inset-y-1 rounded-2xl border-2 transition z-20 ${isSelected ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20" : "border-transparent group-hover/sec:border-[#ff9149]/75"}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1858,
                                                columnNumber: 312
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: _StorefrontPageRendererSectionsMapDivOnClick,
                                                className: `absolute top-2 left-6 z-30 flex items-center gap-1 bg-[#1e1e1e] text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow-lg transition ${isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[#ff9149] font-extrabold mr-1",
                                                        children: sec_1.title || sec_1.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1858,
                                                        columnNumber: 827
                                                    }, this),
                                                    !sec_1.enabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-200 text-[9px]",
                                                        children: "HIDDEN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1858,
                                                        columnNumber: 933
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        title: "Move Section Up",
                                                        onClick: {
                                                            "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onMoveSection?.(idx_5, -1)
                                                        }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                        className: "p-1 rounded hover:bg-white/15",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1860,
                                                            columnNumber: 125
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1858,
                                                        columnNumber: 1027
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        title: "Move Section Down",
                                                        onClick: {
                                                            "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onMoveSection?.(idx_5, 1)
                                                        }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                        className: "p-1 rounded hover:bg-white/15",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1862,
                                                            columnNumber: 125
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1860,
                                                        columnNumber: 169
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        title: "Duplicate Section",
                                                        onClick: {
                                                            "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onDuplicateSection?.(idx_5)
                                                        }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                        className: "p-1 rounded hover:bg-white/15",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1864,
                                                            columnNumber: 125
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1862,
                                                        columnNumber: 171
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        title: sec_1.enabled ? "Hide Section" : "Show Section",
                                                        onClick: {
                                                            "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onUpdateSection?.(sec_1.id, {
                                                                    enabled: !sec_1.enabled
                                                                })
                                                        }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                        className: "p-1 rounded hover:bg-white/15",
                                                        children: sec_1.enabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1868,
                                                            columnNumber: 142
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                            className: "w-3.5 h-3.5 text-amber-300"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1868,
                                                            columnNumber: 176
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1864,
                                                        columnNumber: 166
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        title: "Remove Section",
                                                        onClick: {
                                                            "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onDeleteSection?.(idx_5)
                                                        }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                        className: "p-1 rounded hover:bg-rose-500/30 text-rose-300",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1870,
                                                            columnNumber: 142
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1868,
                                                        columnNumber: 235
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1858,
                                                columnNumber: 538
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: _StorefrontPageRendererSectionsMapDivOnClick2,
                                                className: `absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 transition ${isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: {
                                                        "StorefrontPageRenderer[sections.map() > <button>.onClick]": ()=>onOpenAddModal?.(idx_5 + 1)
                                                    }["StorefrontPageRenderer[sections.map() > <button>.onClick]"],
                                                    className: "px-3 py-1 rounded-full bg-[#ff9149] hover:bg-[#e6762e] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                            className: "w-3.5 h-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1872,
                                                            columnNumber: 229
                                                        }, this),
                                                        " Add Section Here"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1870,
                                                    columnNumber: 399
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1870,
                                                columnNumber: 191
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1858,
                                        columnNumber: 310
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: widthCls,
                                        children: body
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1872,
                                        columnNumber: 297
                                    }, this)
                                ]
                            }, sec_1.id, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1839,
                                columnNumber: 20
                            }, this);
                        }
                    }["StorefrontPageRenderer[sections.map()]"])
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 1825,
                columnNumber: 13
            }, this);
        }
        $[3] = addToCart;
        $[4] = catalog;
        $[5] = editable;
        $[6] = hasMoreJustForYou;
        $[7] = heroIndex;
        $[8] = isEditorInteractive;
        $[9] = loadingMoreJustForYou;
        $[10] = newsletterValue;
        $[11] = onDeleteSection;
        $[12] = onDuplicateSection;
        $[13] = onLoadMoreJustForYou;
        $[14] = onMoveSection;
        $[15] = onOpenAddModal;
        $[16] = onQuickUpdateBrand;
        $[17] = onQuickUpdateCategory;
        $[18] = onQuickUpdateProduct;
        $[19] = onQuickUpdateTestimonial;
        $[20] = onSelectBrand;
        $[21] = onSelectCategory;
        $[22] = onSelectElement;
        $[23] = onSelectProduct;
        $[24] = onSelectSection;
        $[25] = onSelectTestimonial;
        $[26] = onSelectWidget;
        $[27] = onUpdateSection;
        $[28] = openFaqKey;
        $[29] = resolveFilteredProducts;
        $[30] = sections;
        $[31] = selectedBrandId;
        $[32] = selectedCategoryId;
        $[33] = selectedElementId;
        $[34] = selectedProductId;
        $[35] = selectedSectionId;
        $[36] = selectedTestimonialId;
        $[37] = selectedWidgetRef;
        $[38] = settings;
        $[39] = showToast;
        $[40] = viewportMode;
        $[41] = t14;
        $[42] = t15;
    } else {
        t14 = $[41];
        t15 = $[42];
    }
    if (t15 !== Symbol.for("react.early_return_sentinel")) {
        return t15;
    }
    return t14;
}
_s3(StorefrontPageRenderer, "ESvBgl6P/MJgyELJRGcXYrMbbXs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c5 = StorefrontPageRenderer;
function _StorefrontPageRendererSectionsMapDivOnClick2(e_22) {
    return e_22.stopPropagation();
}
function _StorefrontPageRendererSectionsMapDivOnClick(e_21) {
    return e_21.stopPropagation();
}
function _StorefrontPageRendererRenderSectionContentDivOnClick(e_9) {
    return e_9.stopPropagation();
}
function _StorefrontPageRendererRenderSectionContentAnonymous3(b_0) {
    return Boolean(b_0);
}
function _StorefrontPageRendererRenderSectionContentAnonymous2(c_0) {
    return Boolean(c_0);
}
function _StorefrontPageRendererRenderSectionContentUpdateActiveSlideBaseSlidesMap(s_0) {
    return {
        ...s_0
    };
}
function _StorefrontPageRendererRenderSectionContentAnonymous(s) {
    return {
        id: String(s.id),
        title: s.title,
        desktopImage: s.desktopImage,
        mobileImage: s.mobileImage || undefined,
        linkUrl: s.linkUrl || "/shop"
    };
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter6(p_8) {
    return p_8.isCombo;
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter5(p_7) {
    return p_7.isOrganicCertified;
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter4(p_6) {
    return p_6.isOffered;
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter3(p_5) {
    return p_5.isNewArrival;
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter2(p_4) {
    return p_4.isBestSelling;
}
function _StorefrontPageRendererResolveFilteredProductsPoolFilter(p_3) {
    return p_3.isFlashSale;
}
function _StorefrontPageRendererResolveFilteredProductsAnonymous(p_0) {
    return Boolean(p_0);
}
function _StorefrontPageRendererResolveFilteredProductsPoolMap(p) {
    return [
        p.id,
        p
    ];
}
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "InlineText");
__turbopack_context__.k.register(_c1, "SmartLink");
__turbopack_context__.k.register(_c2, "ImageUploadOverlay");
__turbopack_context__.k.register(_c3, "CountdownBadge");
__turbopack_context__.k.register(_c4, "ProductCarouselBlock");
__turbopack_context__.k.register(_c5, "StorefrontPageRenderer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/page-builder/blockCatalog.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BLOCK_CATEGORIES",
    ()=>BLOCK_CATEGORIES,
    "DEFAULT_HOMEPAGE_VISUAL_SECTIONS",
    ()=>DEFAULT_HOMEPAGE_VISUAL_SECTIONS,
    "FULL_PAGE_TEMPLATES",
    ()=>FULL_PAGE_TEMPLATES,
    "VISUAL_BLOCK_CATALOG",
    ()=>VISUAL_BLOCK_CATALOG
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-client] (ecmascript)");
;
const uid = (prefix)=>`${prefix}-${Date.now().toString(36).slice(-4)}-${Math.random().toString(36).slice(2, 5)}`;
const BLOCK_CATEGORIES = [
    {
        id: "banners",
        label: "Hero & Promo Banners"
    },
    {
        id: "products",
        label: "Store & Product Shelves"
    },
    {
        id: "content",
        label: "Text, Columns & Story"
    },
    {
        id: "trust",
        label: "Trust, Reviews & FAQ"
    },
    {
        id: "canvas",
        label: "Freeform Figma Canvas"
    }
];
const VISUAL_BLOCK_CATALOG = [
    // ==================== BANNERS & HEROES ====================
    {
        type: "HERO_BANNER",
        category: "banners",
        label: "Full-Width Cover Hero",
        desc: "Big photo banner with headline, subtitle & 2 buttons",
        factory: ()=>({
                id: uid("hero-cover"),
                type: "HERO_BANNER",
                title: "100% Pure & Lab-Tested Organic Groceries",
                subtitle: "Sourced directly from Sundarban Mouyals, Sirajganj dairy farms, and traditional wooden ghanis — delivered across all 64 districts.",
                badgeText: "DIRECT FROM FARMS",
                ctaText: "Shop Best Sellers",
                ctaHref: "/shop",
                secondaryCtaText: "View Offers",
                secondaryCtaHref: "/offered/product",
                bgImage: "/media/banners/v4WL81794205199-dark-1000x400.png",
                bgColor: "#1e1e1e",
                textColor: "#ffffff",
                accentColor: "#ff9149",
                overlayOpacity: 65,
                minHeight: 380,
                alignment: "left",
                borderRadius: 20,
                enabled: true
            })
    },
    {
        type: "HERO",
        category: "banners",
        label: "Home Slider + Side Promo",
        desc: "Classic Adi Swad 2-column rotating slider + side offer",
        factory: ()=>({
                id: uid("hero-slider"),
                type: "HERO",
                title: "Hero Banner Slider",
                enabled: true
            })
    },
    {
        type: "IMAGE_GALLERY",
        category: "banners",
        label: "Promo Banner Row (1–3 Cols)",
        desc: "Side-by-side clickable image banners with captions",
        factory: ()=>({
                id: uid("gallery"),
                type: "IMAGE_GALLERY",
                title: "Featured Seasonal Promotions",
                columns: 2,
                borderRadius: 16,
                enabled: true,
                items: [
                    {
                        id: uid("img"),
                        title: "Sundarban Raw Honey Harvest",
                        subtitle: "Up to 15% OFF pure unfiltered jars",
                        imageUrl: "/media/banners/y7Wvj1794204237-light-1000x400.png",
                        ctaText: "Shop Honey →",
                        ctaHref: "/collections/honey-2"
                    },
                    {
                        id: uid("img"),
                        title: "Wooden Ghani Mustard Oil",
                        subtitle: "Cold-pressed 5L family packs",
                        imageUrl: "/media/banners/v4WL81794205199-dark-1000x400.png",
                        ctaText: "Shop Oils →",
                        ctaHref: "/collections/oil-ghee"
                    }
                ]
            })
    },
    {
        type: "PROMO_BANNER",
        category: "banners",
        label: "Flash Deal & Countdown",
        desc: "High-impact promo card with optional countdown timer",
        factory: ()=>({
                id: uid("promo"),
                type: "PROMO_BANNER",
                title: "Weekend Harvest Deal — Save Up to 25%",
                subtitle: "Order ৳2,000+ today to unlock FREE nationwide courier delivery.",
                badgeText: "LIMITED TIME OFFER",
                ctaText: "Claim Offer Now",
                ctaHref: "/offered/product",
                bgColor: "#1e1e1e",
                textColor: "#ffffff",
                accentColor: "#ff9149",
                imageUrl: "/media/banners/IVSLi1794206372-500x410.jpg",
                countdownEndsAt: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 16),
                borderRadius: 20,
                enabled: true
            })
    },
    {
        type: "MID_BANNER",
        category: "banners",
        label: "Full-Width Image Banner",
        desc: "Single wide promotional banner image with link",
        factory: ()=>({
                id: uid("mid-banner"),
                type: "MID_BANNER",
                title: "Wide Brand Banner",
                imageUrl: "/media/banners/KQlqd1788006502-4000x1039.jpeg",
                ctaHref: "/shop",
                borderRadius: 14,
                enabled: true
            })
    },
    {
        type: "ANNOUNCEMENT_BAR",
        category: "banners",
        label: "Announcement Strip",
        desc: "Compact top notice bar with badge & link",
        factory: ()=>({
                id: uid("announce"),
                type: "ANNOUNCEMENT_BAR",
                title: "Free Delivery Nationwide on Orders ৳2,000+ • 100% Lab-Tested Pure Food",
                badgeText: "HOT OFFER",
                ctaText: "Shop Deals",
                ctaHref: "/offered/product",
                bgColor: "#1e1e1e",
                textColor: "#ffffff",
                borderRadius: 12,
                enabled: true
            })
    },
    // ==================== STORE & PRODUCT SHELVES ====================
    {
        type: "PRODUCT_SLIDER",
        category: "products",
        label: "Product Carousel Slider",
        desc: "Scrollable product row filtered by Category or Offer Flag",
        factory: ()=>({
                id: uid("slider"),
                type: "PRODUCT_SLIDER",
                title: "Featured Organic Collection",
                sectionKey: "organic-certified",
                viewAllHref: "/shop",
                limit: 8,
                enabled: true
            })
    },
    {
        type: "PRODUCT_GRID",
        category: "products",
        label: "Product Grid (2–5 Columns)",
        desc: "Full product grid for category spotlights or sale pages",
        factory: ()=>({
                id: uid("grid"),
                type: "PRODUCT_GRID",
                title: "Handpicked Deals For Your Family",
                subtitle: "Add directly to cart with instant Cash on Delivery.",
                columns: 4,
                limit: 8,
                viewAllHref: "/shop",
                enabled: true
            })
    },
    {
        type: "CATEGORIES",
        category: "products",
        label: "Featured Categories Strip",
        desc: "Visual category cards linking to collections",
        factory: ()=>({
                id: uid("cats"),
                type: "CATEGORIES",
                title: "Shop By Category",
                enabled: true
            })
    },
    {
        type: "TOP_SELLING",
        category: "products",
        label: "Top Selling Spotlight (2-Col)",
        desc: "Signature wide horizontal Adi Swad bestseller cards",
        factory: ()=>({
                id: uid("top"),
                type: "TOP_SELLING",
                title: "Top Selling Products",
                viewAllHref: "/shop?flag=best-selling",
                limit: 4,
                enabled: true
            })
    },
    {
        type: "COMBO_DEALS",
        category: "products",
        label: "Combo & Bundle Packs",
        desc: "Multi-item savings bundles with component breakdown",
        factory: ()=>({
                id: uid("combos"),
                type: "COMBO_DEALS",
                title: "Special Combo & Family Bundles",
                viewAllHref: "/shop?flag=combo",
                limit: 6,
                enabled: true
            })
    },
    {
        type: "BRANDS",
        category: "products",
        label: "Our Brands Grid",
        desc: "House & partner brand logos",
        factory: ()=>({
                id: uid("brands"),
                type: "BRANDS",
                title: "Our Trusted Brands",
                viewAllHref: "/all-brands",
                enabled: true
            })
    },
    {
        type: "JUST_FOR_YOU",
        category: "products",
        label: "Just For You (Load More)",
        desc: "Expandable catalog grid with Load More button",
        factory: ()=>({
                id: uid("jfy"),
                type: "JUST_FOR_YOU",
                title: "Just For You",
                viewAllHref: "/shop",
                enabled: true
            })
    },
    // ==================== CONTENT, COLUMNS & STORY ====================
    {
        type: "CUSTOM_COLUMNS",
        category: "content",
        label: "Custom Columns / Flexible Row (1–4 Cols)",
        desc: "Elementor-style row: split into 1–4 columns and drop Text, Photos, Buttons, Products or Videos inside each column!",
        factory: ()=>({
                id: uid("custom-row"),
                type: "CUSTOM_COLUMNS",
                title: "Custom Flexible Columns",
                columnLayout: "50-50",
                columnGap: 24,
                bgColor: "#ffffff",
                innerPadding: 24,
                borderRadius: 20,
                enabled: true,
                columnSlots: [
                    {
                        id: uid("col"),
                        widthPct: 50,
                        verticalAlign: "center",
                        widgets: [
                            {
                                id: uid("w"),
                                type: "heading",
                                title: "Build Any Layout With Custom Columns",
                                fontSize: 28,
                                fontWeight: 800,
                                color: "#1e1e1e"
                            },
                            {
                                id: uid("w"),
                                type: "text",
                                content: "<p>Click <strong>+ Add Widget</strong> below to stack headings, rich text, images, buttons, YouTube videos, or live product cards inside any column.</p>",
                                fontSize: 14,
                                color: "#4b5563"
                            },
                            {
                                id: uid("w"),
                                type: "button",
                                title: "Explore Products →",
                                href: "/shop",
                                buttonVariant: "primary"
                            }
                        ]
                    },
                    {
                        id: uid("col"),
                        widthPct: 50,
                        verticalAlign: "center",
                        widgets: [
                            {
                                id: uid("w"),
                                type: "image",
                                imageUrl: "/media/banners/IVSLi1794206372-500x410.jpg",
                                height: 260,
                                borderRadius: 16
                            }
                        ]
                    }
                ]
            })
    },
    {
        type: "SPLIT_STORY",
        category: "content",
        label: "Image + Text Split Story",
        desc: "2-column photo & story section (flip image Left or Right)",
        factory: ()=>({
                id: uid("story"),
                type: "SPLIT_STORY",
                title: "From Village Ghani & Sundarban Forest Directly to Your Kitchen",
                subtitle: "Every batch is moisture-checked, lab-certified for purity, and packed in tamper-proof food-grade jars at our Rampura facility.",
                badgeText: "OUR PURITY PROMISE",
                ctaText: "Explore Pure Products",
                ctaHref: "/shop",
                imageUrl: "/media/banners/v4WL81794205199-dark-1000x400.png",
                imagePosition: "left",
                bgColor: "#FFF4EB",
                textColor: "#1e1e1e",
                borderRadius: 20,
                enabled: true
            })
    },
    {
        type: "MULTI_COLUMN",
        category: "content",
        label: "Multi-Column Cards (2–4 Cols)",
        desc: "WordPress/Elementor-style feature, step, or info cards",
        factory: ()=>({
                id: uid("cols"),
                type: "MULTI_COLUMN",
                title: "How Adi Swad Guarantees 100% Purity",
                subtitle: "Three strict quality checkpoints before any jar reaches your dining table.",
                columns: 3,
                bgColor: "#ffffff",
                textColor: "#1e1e1e",
                borderRadius: 18,
                alignment: "left",
                enabled: true,
                items: [
                    {
                        id: uid("card"),
                        badge: "STEP 01",
                        title: "Direct Origin Harvesting",
                        subtitle: "We partner directly with licensed Sundarban Mouyals, Sirajganj dairy farmers, and Bogra spice growers.",
                        imageUrl: "/media/banners/y7Wvj1794204237-light-1000x400.png"
                    },
                    {
                        id: uid("card"),
                        badge: "STEP 02",
                        title: "Laboratory Moisture & Purity Test",
                        subtitle: "Every batch is screened for zero added sugar, zero synthetic color, and optimal natural moisture.",
                        imageUrl: "/media/banners/IVSLi1794206372-500x410.jpg"
                    },
                    {
                        id: uid("card"),
                        badge: "STEP 03",
                        title: "Tamper-Proof Hygienic Packing",
                        subtitle: "Sealed in food-grade jars and delivered in 24–72 hours with our 7-Day Happy Return guarantee.",
                        imageUrl: "/media/banners/mM4zY1791177103-light-1000x400.jpg"
                    }
                ]
            })
    },
    {
        type: "RICH_TEXT",
        category: "content",
        label: "Rich Text / Article Block",
        desc: "WordPress-style formatted headings, paragraphs & lists",
        factory: ()=>({
                id: uid("richtext"),
                type: "RICH_TEXT",
                title: "Pure, Honest Traditional Food",
                htmlContent: "<p>At <strong>Adi Swad (আদি স্বাদ)</strong>, we believe pure traditional food is every family's fundamental right. Write your story, policy details, or nutritional guide right here — just click anywhere on this text to edit directly!</p><ul><li>100% authentic, chemical-free traditional groceries</li><li>Fast nationwide Cash on Delivery across Bangladesh</li><li>7-Day no-questions-asked Happy Return guarantee</li></ul>",
                bgColor: "#ffffff",
                textColor: "#1e1e1e",
                containerWidth: "contained",
                borderRadius: 16,
                enabled: true
            })
    },
    {
        type: "VIDEO_SPOTLIGHT",
        category: "content",
        label: "Video Showcase + Text",
        desc: "Embedded YouTube video alongside story & CTA",
        factory: ()=>({
                id: uid("video"),
                type: "VIDEO_SPOTLIGHT",
                title: "Watch How Our Raw Honey & Gawa Ghee Are Sourced",
                subtitle: "Transparent behind-the-scenes sourcing straight from rural Bangladesh farms.",
                videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                ctaText: "Shop Organic Certified",
                ctaHref: "/collections/organic-certified",
                bgColor: "#ffffff",
                borderRadius: 20,
                enabled: true
            })
    },
    // ==================== TRUST, REVIEWS, FAQ & CONTACT ====================
    {
        type: "TRUST_BAR",
        category: "trust",
        label: "4-Column Trust Badges",
        desc: "Purity, sourcing, fast delivery & happy return icons",
        factory: ()=>({
                id: uid("trust"),
                type: "TRUST_BAR",
                title: "Why Families Trust Adi Swad",
                bgColor: "#ffffff",
                borderRadius: 16,
                enabled: true,
                items: [
                    {
                        id: uid("t"),
                        title: "100% Lab-Tested Purity",
                        subtitle: "Zero chemicals or preservatives",
                        icon: "shield"
                    },
                    {
                        id: uid("t"),
                        title: "Direct Farm Sourcing",
                        subtitle: "Sundarbans, Sirajganj & Madinah",
                        icon: "leaf"
                    },
                    {
                        id: uid("t"),
                        title: "Fast 64-District Delivery",
                        subtitle: "Steadfast, Pathao & Express Riders",
                        icon: "truck"
                    },
                    {
                        id: uid("t"),
                        title: "7-Day Happy Return",
                        subtitle: "Instant replacement or refund",
                        icon: "rotate"
                    }
                ]
            })
    },
    {
        type: "FAQ_ACCORDION",
        category: "trust",
        label: "Interactive FAQ Accordion",
        desc: "Expandable customer Questions & Answers",
        factory: ()=>({
                id: uid("faq"),
                type: "FAQ_ACCORDION",
                title: "Frequently Asked Questions",
                subtitle: "Quick answers about purity, delivery charges, and return policy.",
                bgColor: "#ffffff",
                borderRadius: 18,
                enabled: true,
                items: [
                    {
                        id: uid("q"),
                        title: "How do I know Adi Swad honey and ghee are 100% pure?",
                        subtitle: "Every harvest batch is lab-tested for moisture and purity before bottling, backed by our 7-Day Happy Return guarantee."
                    },
                    {
                        id: uid("q"),
                        title: "How long does delivery take inside and outside Dhaka?",
                        subtitle: "Inside Dhaka takes 24–48 hours (৳60). Outside Dhaka takes 2–4 working days (৳120). Orders ৳2,000+ get FREE delivery!"
                    },
                    {
                        id: uid("q"),
                        title: "Can I check the parcel in front of the delivery rider?",
                        subtitle: "Yes! Inspect your glass jars upon delivery. If anything is damaged in transit, we replace or refund immediately."
                    }
                ]
            })
    },
    {
        type: "TESTIMONIALS",
        category: "trust",
        label: "Customer Testimonials",
        desc: "5-star customer reviews carousel",
        factory: ()=>({
                id: uid("testi"),
                type: "TESTIMONIALS",
                title: "What Our Customers Say",
                enabled: true
            })
    },
    {
        type: "CONTACT_CTA",
        category: "trust",
        label: "Contact, Hotline & WhatsApp Box",
        desc: "Showroom address, phone call button & 1-click WhatsApp chat",
        factory: ()=>({
                id: uid("contact"),
                type: "CONTACT_CTA",
                title: "Need Help Ordering or Bulk Corporate Gifting?",
                subtitle: "Our Dhaka support team is available every day from 9:00 AM – 10:00 PM on Phone & WhatsApp.",
                badgeText: "CUSTOMER CARE DESK",
                ctaText: "Chat on WhatsApp",
                bgColor: "#1e1e1e",
                textColor: "#ffffff",
                accentColor: "#ff9149",
                borderRadius: 20,
                enabled: true
            })
    },
    {
        type: "NEWSLETTER_BANNER",
        category: "trust",
        label: "VIP Offer & WhatsApp Club Signup",
        desc: "Collect customer phone/email for harvest alerts & discount codes",
        factory: ()=>({
                id: uid("vip"),
                type: "NEWSLETTER_BANNER",
                title: "Join the Adi Swad Fresh Harvest Club",
                subtitle: "Get instant SMS/WhatsApp alerts when fresh Sundarban Honey & Winter Date Jaggery arrive.",
                badgeText: "VIP HARVEST ALERTS",
                ctaText: "Join Free",
                bgColor: "#FFF4EB",
                textColor: "#1e1e1e",
                accentColor: "#ff9149",
                borderRadius: 20,
                enabled: true
            })
    },
    {
        type: "SPACER_DIVIDER",
        category: "content",
        label: "Spacer / Decorative Divider",
        desc: "Clean breathing room or subtle horizontal divider between sections",
        factory: ()=>({
                id: uid("spacer"),
                type: "SPACER_DIVIDER",
                title: "Section Divider",
                minHeight: 36,
                borderColor: "#e5e7eb",
                borderWidth: 1,
                enabled: true
            })
    },
    // ==================== FREEFORM FIGMA CANVAS ====================
    {
        type: "FREEFORM_CANVAS",
        category: "canvas",
        label: "Freeform Visual Canvas (Figma Mode)",
        desc: "Drag, resize & rotate text, photos, buttons & product cards freely anywhere!",
        factory: ()=>({
                id: uid("canvas"),
                type: "FREEFORM_CANVAS",
                title: "Custom Freeform Banner",
                bgColor: "#FFF4EB",
                canvasHeight: 420,
                mobileCanvasHeight: 580,
                borderRadius: 20,
                enabled: true,
                freeformElements: [
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "ellipse",
                        name: "Accent Circle",
                        x: 760,
                        y: -50,
                        w: 480,
                        h: 480,
                        fill: "#FFD9BD",
                        opacity: 0.9,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "badge",
                        name: "Top Badge",
                        x: 60,
                        y: 54,
                        w: 190,
                        h: 32,
                        text: "CUSTOM DESIGN BLOCK",
                        fontSize: 12,
                        fontWeight: 800,
                        color: "#ffffff",
                        fill: "#1e1e1e",
                        radius: 999,
                        align: "center",
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "text",
                        name: "Main Heading",
                        x: 60,
                        y: 106,
                        w: 560,
                        h: 120,
                        text: "Drag & Resize Anything\nFreely On This Section!",
                        fontSize: 42,
                        fontWeight: 800,
                        color: "#1e1e1e",
                        lineHeight: 1.15,
                        fill: "transparent",
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "text",
                        name: "Description",
                        x: 60,
                        y: 238,
                        w: 500,
                        h: 60,
                        text: "Click any element here to move it, resize its corners, change colors, or bind a live product card.",
                        fontSize: 16,
                        fontWeight: 500,
                        color: "#4b5563",
                        lineHeight: 1.45,
                        fill: "transparent",
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "button",
                        name: "CTA Button",
                        x: 60,
                        y: 318,
                        w: 200,
                        h: 50,
                        text: "Shop Collection →",
                        fontSize: 15,
                        fontWeight: 800,
                        color: "#ffffff",
                        fill: "#ff9149",
                        radius: 12,
                        href: "/shop",
                        align: "center",
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["newElementId"])(),
                        type: "image",
                        name: "Feature Image",
                        x: 720,
                        y: 46,
                        w: 410,
                        h: 328,
                        src: "/media/banners/IVSLi1794206372-500x410.jpg",
                        fit: "cover",
                        radius: 20,
                        shadow: "lg",
                        visible: true
                    }
                ]
            })
    }
];
const FULL_PAGE_TEMPLATES = [
    {
        id: "seasonal-sale",
        name: "Seasonal Campaign / Mega Sale Page",
        desc: "Cover Hero + Trust Badges + Countdown Offer + 4-Col Product Grid + FAQ",
        defaultGroup: "Information",
        makeSections: ()=>[
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "ANNOUNCEMENT_BAR").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "HERO_BANNER").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "TRUST_BAR").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "PRODUCT_GRID").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "PROMO_BANNER").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "FAQ_ACCORDION").factory()
            ]
    },
    {
        id: "brand-story",
        name: "About Us / Farm-to-Home Story",
        desc: "Editorial Cover + Split Farm Story + 3-Step Purity Process + Reviews",
        defaultGroup: "Information",
        makeSections: ()=>[
                {
                    ...VISUAL_BLOCK_CATALOG.find((b)=>b.type === "HERO_BANNER").factory(),
                    title: "Safe, Unadulterated Food For Every Bangladeshi Home",
                    badgeText: "OUR STORY"
                },
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "MULTI_COLUMN").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "SPLIT_STORY").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "TESTIMONIALS").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "CONTACT_CTA").factory()
            ]
    },
    {
        id: "contact-page",
        name: "Contact Us & Showroom Page",
        desc: "Contact Hero + Hotline/WhatsApp Card + 3-Col Hub Info + FAQs",
        defaultGroup: "Support",
        makeSections: ()=>[
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "CONTACT_CTA").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "MULTI_COLUMN").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "FAQ_ACCORDION").factory()
            ]
    },
    {
        id: "policy-doc",
        name: "Clean Policy / Information Page",
        desc: "Formatted Rich Text Document + Customer Support CTA",
        defaultGroup: "Consumer Policy",
        makeSections: ()=>[
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "RICH_TEXT").factory(),
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "CONTACT_CTA").factory()
            ]
    },
    {
        id: "blank",
        name: "Blank Page (Start Fresh)",
        desc: "Starts with one clean banner — add any blocks you like",
        defaultGroup: "Information",
        makeSections: ()=>[
                VISUAL_BLOCK_CATALOG.find((b)=>b.type === "HERO_BANNER").factory()
            ]
    }
];
const DEFAULT_HOMEPAGE_VISUAL_SECTIONS = [
    {
        id: "hero",
        type: "HERO",
        title: "Hero",
        enabled: true
    },
    {
        id: "categories",
        type: "CATEGORIES",
        title: "Featured Categories",
        enabled: true
    },
    {
        id: "top-selling",
        type: "TOP_SELLING",
        title: "Top Selling Products",
        enabled: true
    },
    {
        id: "brands",
        type: "BRANDS",
        title: "Our Brands",
        enabled: true
    },
    {
        id: "all-natural-honey",
        type: "PRODUCT_SLIDER",
        title: "All Natural Honey",
        enabled: true,
        sectionKey: "all-natural-honey",
        viewAllHref: "/collections/honey-2"
    },
    {
        id: "premium-dates",
        type: "PRODUCT_SLIDER",
        title: "Premium Dates",
        enabled: true,
        sectionKey: "premium-dates",
        viewAllHref: "/collections/dates"
    },
    {
        id: "mid-banner",
        type: "MID_BANNER",
        title: "Mid Banner",
        enabled: true
    },
    {
        id: "cooking-essentials",
        type: "PRODUCT_SLIDER",
        title: "Cooking Essentials",
        enabled: true,
        sectionKey: "cooking-essentials",
        viewAllHref: "/collections/cooking-essentials"
    },
    {
        id: "organic-certified",
        type: "PRODUCT_SLIDER",
        title: "Organic Certified",
        enabled: true,
        sectionKey: "organic-certified",
        viewAllHref: "/collections/organic-certified"
    },
    {
        id: "combo-deals",
        type: "COMBO_DEALS",
        title: "Special Combo & Bundle Packs",
        enabled: true,
        viewAllHref: "/shop?flag=combo"
    },
    {
        id: "just-for-you",
        type: "JUST_FOR_YOU",
        title: "Just For You",
        enabled: true,
        viewAllHref: "/shop"
    },
    {
        id: "testimonials",
        type: "TESTIMONIALS",
        title: "Customer Testimonials",
        enabled: true
    }
];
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
}),"[project]/src/components/storefront/TopSellingCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TopSellingCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.js [app-client] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-client] (ecmascript)");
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
function TopSellingCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(91);
    if ($[0] !== "2c043e300730522eb56968c7e63da6ed1825ea512ed63a7343dd72b3e754554a") {
        for(let $i = 0; $i < 91; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2c043e300730522eb56968c7e63da6ed1825ea512ed63a7343dd72b3e754554a";
    }
    const { product, buttonTextOverride, editorInteractive: t1, isEditorSelected: t2, onEditorSelect } = t0;
    const editorInteractive = t1 === undefined ? false : t1;
    const isEditorSelected = t2 === undefined ? false : t2;
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { settings, addToCart, updateCartQty, getCartQtyForProduct } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const qtyInCart = getCartQtyForProduct(product.id, "0-0");
    const cartKey = `${product.id}-0-0`;
    const hasDiscount = Boolean(product.regularPrice && product.regularPrice > product.price);
    let buyNowLabel;
    let ctaLabel;
    let handleBuyNow;
    let t10;
    let t11;
    let t12;
    let t13;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[1] !== addToCart || $[2] !== buttonTextOverride || $[3] !== editorInteractive || $[4] !== hasDiscount || $[5] !== isEditorSelected || $[6] !== onEditorSelect || $[7] !== product || $[8] !== qtyInCart || $[9] !== router || $[10] !== settings.addToCartText || $[11] !== settings.buyNowText) {
        const saveAmount = hasDiscount ? Math.round(product.regularPrice - product.price) : 0;
        let t14;
        if ($[26] !== addToCart || $[27] !== product || $[28] !== qtyInCart || $[29] !== router) {
            t14 = ({
                "TopSellingCard[handleBuyNow]": ()=>{
                    if (qtyInCart === 0) {
                        const ok = addToCart(product, 1, "0-0");
                        if (!ok) {
                            return;
                        }
                    }
                    router.push("/checkout");
                }
            })["TopSellingCard[handleBuyNow]"];
            $[26] = addToCart;
            $[27] = product;
            $[28] = qtyInCart;
            $[29] = router;
            $[30] = t14;
        } else {
            t14 = $[30];
        }
        handleBuyNow = t14;
        ctaLabel = buttonTextOverride || settings.addToCartText || "Add To Cart";
        buyNowLabel = settings.buyNowText || "Buy now";
        if ($[31] !== editorInteractive || $[32] !== onEditorSelect || $[33] !== product) {
            t9 = ({
                "TopSellingCard[<div>.onClickCapture]": (e)=>{
                    if (!editorInteractive) {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    onEditorSelect?.(product);
                }
            })["TopSellingCard[<div>.onClickCapture]"];
            $[31] = editorInteractive;
            $[32] = onEditorSelect;
            $[33] = product;
            $[34] = t9;
        } else {
            t9 = $[34];
        }
        t10 = `gb-tp-card flex flex-col sm:flex-row items-stretch sm:items-center gap-0 sm:gap-6 group ${editorInteractive ? `cursor-pointer ${isEditorSelected ? "ring-2 ring-[#0d99ff] border-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80"}` : ""}`;
        if ($[35] !== editorInteractive || $[36] !== isEditorSelected) {
            t11 = editorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `absolute top-1.5 left-2 z-30 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isEditorSelected ? "bg-[#0d99ff] text-white opacity-100" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                        className: "w-2.5 h-2.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 101,
                        columnNumber: 311
                    }, this),
                    " ",
                    isEditorSelected ? "Editing Product" : "Click to Edit Product"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 101,
                columnNumber: 34
            }, this);
            $[35] = editorInteractive;
            $[36] = isEditorSelected;
            $[37] = t11;
        } else {
            t11 = $[37];
        }
        if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-[#1e1e1e] text-[#ff9149] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm tracking-wide",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                        className: "w-3.5 h-3.5 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 109,
                        columnNumber: 192
                    }, this),
                    "Signature Bestseller"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 109,
                columnNumber: 13
            }, this);
            $[38] = t12;
        } else {
            t12 = $[38];
        }
        const t15 = `/products/${product.slug}`;
        let t16;
        if ($[39] !== product.name || $[40] !== product.thumbnail) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: product.thumbnail,
                alt: product.name,
                loading: "lazy",
                className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 117,
                columnNumber: 13
            }, this);
            $[39] = product.name;
            $[40] = product.thumbnail;
            $[41] = t16;
        } else {
            t16 = $[41];
        }
        if ($[42] !== t15 || $[43] !== t16) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t15,
                className: "block w-full sm:w-[235px] xl:w-[270px] sm:min-w-[235px] xl:min-w-[270px] aspect-square bg-[#FDF6EE] overflow-hidden shrink-0",
                children: t16
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 125,
                columnNumber: 13
            }, this);
            $[42] = t15;
            $[43] = t16;
            $[44] = t13;
        } else {
            t13 = $[44];
        }
        t8 = "flex-1 p-4 sm:py-5 sm:pr-5 sm:pl-0 flex flex-col justify-between min-w-0";
        const t17 = `/products/${product.slug}`;
        if ($[45] !== product.name || $[46] !== t17) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t17,
                className: "block font-display text-[17px] sm:text-[20px] font-bold text-[#1e1e1e] leading-[1.3] line-clamp-2 hover:text-[#b84e0a] transition-colors pr-24 sm:pr-0 mt-1 sm:mt-4",
                children: product.name
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 135,
                columnNumber: 12
            }, this);
            $[45] = product.name;
            $[46] = t17;
            $[47] = t7;
        } else {
            t7 = $[47];
        }
        t3 = "mt-3 flex items-center gap-2.5 flex-wrap";
        let t18;
        if ($[48] !== product.price) {
            t18 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(product.price);
            $[48] = product.price;
            $[49] = t18;
        } else {
            t18 = $[49];
        }
        if ($[50] !== t18) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[19px] sm:text-[21px] font-extrabold text-[#1e1e1e]",
                children: t18
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 152,
                columnNumber: 12
            }, this);
            $[50] = t18;
            $[51] = t4;
        } else {
            t4 = $[51];
        }
        if ($[52] !== hasDiscount || $[53] !== product.regularPrice) {
            t5 = hasDiscount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[14px] sm:text-[15px] font-medium text-[#8c8279] line-through",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(product.regularPrice)
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 159,
                columnNumber: 26
            }, this) : null;
            $[52] = hasDiscount;
            $[53] = product.regularPrice;
            $[54] = t5;
        } else {
            t5 = $[54];
        }
        t6 = saveAmount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "bg-[#FFF4EB] text-[#b84e0a] border border-[#FFD9BD] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full",
            children: [
                "Save ",
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTaka"])(saveAmount)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 166,
            columnNumber: 27
        }, this) : null;
        $[1] = addToCart;
        $[2] = buttonTextOverride;
        $[3] = editorInteractive;
        $[4] = hasDiscount;
        $[5] = isEditorSelected;
        $[6] = onEditorSelect;
        $[7] = product;
        $[8] = qtyInCart;
        $[9] = router;
        $[10] = settings.addToCartText;
        $[11] = settings.buyNowText;
        $[12] = buyNowLabel;
        $[13] = ctaLabel;
        $[14] = handleBuyNow;
        $[15] = t10;
        $[16] = t11;
        $[17] = t12;
        $[18] = t13;
        $[19] = t3;
        $[20] = t4;
        $[21] = t5;
        $[22] = t6;
        $[23] = t7;
        $[24] = t8;
        $[25] = t9;
    } else {
        buyNowLabel = $[12];
        ctaLabel = $[13];
        handleBuyNow = $[14];
        t10 = $[15];
        t11 = $[16];
        t12 = $[17];
        t13 = $[18];
        t3 = $[19];
        t4 = $[20];
        t5 = $[21];
        t6 = $[22];
        t7 = $[23];
        t8 = $[24];
        t9 = $[25];
    }
    let t14;
    if ($[55] !== t3 || $[56] !== t4 || $[57] !== t5 || $[58] !== t6) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[55] = t3;
        $[56] = t4;
        $[57] = t5;
        $[58] = t6;
        $[59] = t14;
    } else {
        t14 = $[59];
    }
    let t15;
    if ($[60] !== t14 || $[61] !== t7) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t7,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[60] = t14;
        $[61] = t7;
        $[62] = t15;
    } else {
        t15 = $[62];
    }
    let t16;
    if ($[63] !== addToCart || $[64] !== cartKey || $[65] !== ctaLabel || $[66] !== product || $[67] !== qtyInCart || $[68] !== updateCartQty) {
        t16 = qtyInCart > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "TopSellingCard[<button>.onClick]": ()=>updateCartQty(cartKey, qtyInCart - 1)
                    }["TopSellingCard[<button>.onClick]"],
                    className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 232,
                        columnNumber: 201
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 230,
                    columnNumber: 165
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm font-extrabold text-[#1e1e1e]",
                    children: qtyInCart
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 232,
                    columnNumber: 239
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: {
                        "TopSellingCard[<button>.onClick]": ()=>updateCartQty(cartKey, qtyInCart + 1)
                    }["TopSellingCard[<button>.onClick]"],
                    className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                        className: "w-4 h-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 234,
                        columnNumber: 201
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 232,
                    columnNumber: 313
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 230,
            columnNumber: 27
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: {
                "TopSellingCard[<button>.onClick]": ()=>addToCart(product, 1, "0-0")
            }["TopSellingCard[<button>.onClick]"],
            disabled: product.stock <= 0,
            className: "h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold border border-[#e8ddd2] bg-[#FDF6EE] text-[#1e1e1e] hover:border-[#ff9149] hover:bg-[#FFF4EB] hover:text-[#b84e0a] transition-colors flex items-center justify-center gap-1.5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                    className: "w-4 h-4 hidden sm:inline"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 236,
                    columnNumber: 338
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: ctaLabel
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 236,
                    columnNumber: 391
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 234,
            columnNumber: 247
        }, this);
        $[63] = addToCart;
        $[64] = cartKey;
        $[65] = ctaLabel;
        $[66] = product;
        $[67] = qtyInCart;
        $[68] = updateCartQty;
        $[69] = t16;
    } else {
        t16 = $[69];
    }
    const t17 = product.stock <= 0;
    let t18;
    if ($[70] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
            className: "w-4 h-4 hidden sm:inline"
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 250,
            columnNumber: 11
        }, this);
        $[70] = t18;
    } else {
        t18 = $[70];
    }
    let t19;
    if ($[71] !== buyNowLabel) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: buyNowLabel
        }, void 0, false, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 257,
            columnNumber: 11
        }, this);
        $[71] = buyNowLabel;
        $[72] = t19;
    } else {
        t19 = $[72];
    }
    let t20;
    if ($[73] !== handleBuyNow || $[74] !== t17 || $[75] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: handleBuyNow,
            disabled: t17,
            className: "h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] hover:bg-[var(--primary-color)] text-white hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs",
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 265,
            columnNumber: 11
        }, this);
        $[73] = handleBuyNow;
        $[74] = t17;
        $[75] = t19;
        $[76] = t20;
    } else {
        t20 = $[76];
    }
    let t21;
    if ($[77] !== t16 || $[78] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-5 sm:mt-7 grid grid-cols-2 gap-2.5",
            children: [
                t16,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 275,
            columnNumber: 11
        }, this);
        $[77] = t16;
        $[78] = t20;
        $[79] = t21;
    } else {
        t21 = $[79];
    }
    let t22;
    if ($[80] !== t15 || $[81] !== t21 || $[82] !== t8) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t8,
            children: [
                t15,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 284,
            columnNumber: 11
        }, this);
        $[80] = t15;
        $[81] = t21;
        $[82] = t8;
        $[83] = t22;
    } else {
        t22 = $[83];
    }
    let t23;
    if ($[84] !== t10 || $[85] !== t11 || $[86] !== t12 || $[87] !== t13 || $[88] !== t22 || $[89] !== t9) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            onClickCapture: t9,
            className: t10,
            children: [
                t11,
                t12,
                t13,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
            lineNumber: 294,
            columnNumber: 11
        }, this);
        $[84] = t10;
        $[85] = t11;
        $[86] = t12;
        $[87] = t13;
        $[88] = t22;
        $[89] = t9;
        $[90] = t23;
    } else {
        t23 = $[90];
    }
    return t23;
}
_s(TopSellingCard, "U55RNdv7HYv3iqLp0B5rU7YN0iE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = TopSellingCard;
var _c;
__turbopack_context__.k.register(_c, "TopSellingCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/design.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FONT_STACKS",
    ()=>FONT_STACKS,
    "MOBILE_WIDTH",
    ()=>MOBILE_WIDTH,
    "SHADOWS",
    ()=>SHADOWS,
    "defaultElement",
    ()=>defaultElement,
    "frameSize",
    ()=>frameSize,
    "hasMobileLayout",
    ()=>hasMobileLayout,
    "isHiddenIn",
    ()=>isHiddenIn,
    "newElementId",
    ()=>newElementId,
    "resolveBox",
    ()=>resolveBox,
    "resolveFontSize",
    ()=>resolveFontSize
]);
const MOBILE_WIDTH = 390;
const FONT_STACKS = [
    {
        label: "Inter / System",
        value: "Inter, ui-sans-serif, system-ui, sans-serif"
    },
    {
        label: "Hind Siliguri (Bangla)",
        value: "'Hind Siliguri', 'Noto Sans Bengali', ui-sans-serif, sans-serif"
    },
    {
        label: "Poppins",
        value: "Poppins, ui-sans-serif, system-ui, sans-serif"
    },
    {
        label: "Serif Editorial",
        value: "Georgia, 'Times New Roman', serif"
    },
    {
        label: "Monospace",
        value: "ui-monospace, SFMono-Regular, Menlo, monospace"
    }
];
function frameSize(frame, mode) {
    return mode === "mobile" ? {
        w: MOBILE_WIDTH,
        h: frame.mobileHeight
    } : {
        w: frame.width,
        h: frame.height
    };
}
function hasMobileLayout(frame) {
    return frame.elements.some((e)=>e.mobile && typeof e.mobile.x === "number");
}
function resolveBox(el, frame, mode) {
    if (mode === "desktop") return {
        x: el.x,
        y: el.y,
        w: el.w,
        h: el.h,
        rotation: el.rotation || 0
    };
    const s = MOBILE_WIDTH / frame.width;
    const m = el.mobile || {};
    return {
        x: m.x ?? el.x * s,
        y: m.y ?? el.y * s,
        w: m.w ?? el.w * s,
        h: m.h ?? el.h * s,
        rotation: m.rotation ?? (el.rotation || 0)
    };
}
function resolveFontSize(el, frame, mode) {
    const base = el.fontSize || 16;
    if (mode === "desktop") return base;
    return el.mobile?.fontSize ?? base * (MOBILE_WIDTH / frame.width);
}
function isHiddenIn(el, mode) {
    if (el.visible === false) return true;
    return mode === "mobile" && Boolean(el.mobile?.hidden);
}
function newElementId() {
    return `el_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
const SHADOWS = {
    none: "none",
    sm: "0 1px 3px rgba(0,0,0,0.12)",
    md: "0 6px 18px rgba(0,0,0,0.14)",
    lg: "0 18px 45px rgba(0,0,0,0.22)"
};
function defaultElement(type, box) {
    const base = {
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
        stroke: "#1e1e1e",
        shadow: "none"
    };
    switch(type){
        case "text":
            return {
                ...base,
                name: "Text",
                text: "Type something",
                fontSize: 28,
                fontWeight: 700,
                color: "#1e1e1e",
                align: "left",
                lineHeight: 1.2,
                fill: "transparent",
                fontFamily: FONT_STACKS[0].value
            };
        case "button":
            return {
                ...base,
                name: "Button",
                text: "Shop now →",
                fontSize: 16,
                fontWeight: 800,
                color: "#ffffff",
                align: "center",
                fill: "#ff9149",
                radius: 10,
                href: "/shop",
                fontFamily: FONT_STACKS[0].value
            };
        case "badge":
            return {
                ...base,
                name: "Badge",
                text: "NEW",
                fontSize: 12,
                fontWeight: 800,
                color: "#ffffff",
                align: "center",
                fill: "#1e1e1e",
                radius: 999,
                uppercase: true,
                letterSpacing: 0.06,
                fontFamily: FONT_STACKS[0].value
            };
        case "ellipse":
            return {
                ...base,
                name: "Ellipse",
                fill: "#FFD9BD"
            };
        case "line":
            return {
                ...base,
                name: "Line",
                fill: "#1e1e1e",
                h: Math.max(2, Math.min(box.h, 4))
            };
        case "image":
            return {
                ...base,
                name: "Image",
                src: "/media/banners/IVSLi1794206372-500x410.jpg",
                fit: "cover",
                fill: "#f3f4f6",
                radius: 12
            };
        case "product":
            return {
                ...base,
                name: "Product card",
                fill: "#ffffff",
                radius: 16,
                shadow: "md",
                productId: undefined
            };
        default:
            return {
                ...base,
                name: "Rectangle",
                fill: "#ff9149",
                radius: 8
            };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1el0vqgtqqpj6._.js.map