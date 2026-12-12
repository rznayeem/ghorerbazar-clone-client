(()=>{"use strict";module.exports=["[project]/src/components/design/DesignFrameRenderer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DesignFrameRenderer",
    ()=>DesignFrameRenderer,
    "ResponsiveDesignFrame",
    ()=>ResponsiveDesignFrame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
/** Converts artboard pixels to container-query width units so the frame scales 1:1 at any width. */ const cq = (px, frameWidth)=>`${(px / frameWidth * 100).toFixed(4)}cqw`;
function ElementContent({ el, frameWidth, fontSize, product }) {
    const radius = el.type === "ellipse" ? "50%" : cq(el.radius || 0, frameWidth);
    const border = el.strokeWidth ? `${cq(el.strokeWidth, frameWidth)} solid ${el.stroke || "#000"}` : undefined;
    const typo = {
        fontSize: cq(fontSize, frameWidth),
        fontWeight: el.fontWeight || 400,
        fontFamily: el.fontFamily,
        color: el.color || "#1e1e1e",
        textAlign: el.align || "left",
        lineHeight: el.lineHeight || 1.25,
        letterSpacing: el.letterSpacing ? `${el.letterSpacing}em` : undefined,
        fontStyle: el.italic ? "italic" : undefined,
        textTransform: el.uppercase ? "uppercase" : undefined,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word"
    };
    const shell = {
        width: "100%",
        height: "100%",
        background: el.fill || "transparent",
        borderRadius: radius,
        border,
        boxShadow: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SHADOWS"][el.shadow || "none"],
        overflow: "hidden",
        boxSizing: "border-box"
    };
    switch(el.type){
        case "text":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    ...shell,
                    ...typo
                },
                children: el.text
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 61,
                columnNumber: 14
            }, this);
        case "button":
        case "badge":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    ...shell,
                    ...typo,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center",
                    padding: `0 ${cq(12, frameWidth)}`,
                    whiteSpace: "nowrap"
                },
                children: el.text
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 65,
                columnNumber: 9
            }, this);
        case "image":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: shell,
                children: el.src ? // eslint-disable-next-line @next/next/no-img-element
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(el.src),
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
                    lineNumber: 84,
                    columnNumber: 13
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 81,
                columnNumber: 9
            }, this);
        case "product":
            {
                const p = product;
                const save = p?.regularPrice && p.regularPrice > p.price ? Math.round((p.regularPrice - p.price) / p.regularPrice * 100) : 0;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        ...shell,
                        display: "flex",
                        flexDirection: "column",
                        containerType: "inline-size"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                position: "relative",
                                flex: "1 1 62%",
                                background: "#f6f6f6",
                                overflow: "hidden"
                            },
                            children: [
                                p ? // eslint-disable-next-line @next/next/no-img-element
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(p.thumbnail),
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
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, this),
                                save > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                    lineNumber: 115,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                padding: "5cqw",
                                display: "flex",
                                flexDirection: "column",
                                gap: "2cqw"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: "6cqw",
                                        fontWeight: 700,
                                        color: "#1e1e1e",
                                        lineHeight: 1.2,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap"
                                    },
                                    children: p?.name || "Product name"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                                    lineNumber: 123,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "baseline",
                                        gap: "3cqw"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: "7.5cqw",
                                                fontWeight: 800,
                                                color: "#ff9149"
                                            },
                                            children: p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(p.price) : "৳0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                                            lineNumber: 127,
                                            columnNumber: 15
                                        }, this),
                                        p?.regularPrice && p.regularPrice > p.price ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: "5cqw",
                                                color: "#9ca3af",
                                                textDecoration: "line-through"
                                            },
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(p.regularPrice)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                                    lineNumber: 126,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                            lineNumber: 122,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this);
            }
        default:
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: shell
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 137,
                columnNumber: 14
            }, this);
    }
}
function DesignFrameRenderer({ frame, mode = "desktop", products = [], interactive = true, showHidden = false, className = "" }) {
    const { w, h } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["frameSize"])(frame, mode);
    const productMap = new Map(products.map((p)=>[
            p.id,
            p
        ]));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        style: {
            position: "relative",
            width: "100%",
            aspectRatio: `${w} / ${h}`,
            containerType: "inline-size",
            background: frame.background || "#ffffff",
            backgroundImage: frame.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(frame.bgImage)})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden"
        },
        children: frame.elements.map((el)=>{
            if (!showHidden && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isHiddenIn"])(el, mode)) return null;
            const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(el, frame, mode);
            const style = {
                position: "absolute",
                left: `${box.x / w * 100}%`,
                top: `${box.y / h * 100}%`,
                width: `${box.w / w * 100}%`,
                height: `${box.h / h * 100}%`,
                transform: box.rotation ? `rotate(${box.rotation}deg)` : undefined,
                opacity: el.opacity ?? 1
            };
            const content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ElementContent, {
                el: el,
                frameWidth: w,
                fontSize: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveFontSize"])(el, frame, mode),
                product: el.productId ? productMap.get(el.productId) : undefined
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 187,
                columnNumber: 11
            }, this);
            const href = el.href || (el.type === "product" && el.productId ? `/products/${productMap.get(el.productId)?.slug || ""}` : "");
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: style,
                children: interactive && href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: href,
                    style: {
                        display: "block",
                        width: "100%",
                        height: "100%"
                    },
                    children: content
                }, void 0, false, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 198,
                    columnNumber: 15
                }, this) : content
            }, el.id, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 196,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
        lineNumber: 160,
        columnNumber: 5
    }, this);
}
function ResponsiveDesignFrame({ frame, products, className = "" }) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasMobileLayout"])(frame)) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
            frame: frame,
            products: products,
            className: className
        }, void 0, false, {
            fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
            lineNumber: 222,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `hidden md:block ${className}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
                    frame: frame,
                    products: products,
                    mode: "desktop"
                }, void 0, false, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 227,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `md:hidden ${className}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DesignFrameRenderer, {
                    frame: frame,
                    products: products,
                    mode: "mobile"
                }, void 0, false, {
                    fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                    lineNumber: 230,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/design/DesignFrameRenderer.tsx",
        lineNumber: 225,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/HomeClient.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HomeClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/StorefrontPageRenderer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$blockCatalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/blockCatalog.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$RecentPurchaseToast$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/RecentPurchaseToast.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function HomeClient({ initialHome, initialBootstrap }) {
    const { bootstrap: ctxBootstrap, settings: ctxSettings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const bootstrap = ctxBootstrap ?? initialBootstrap;
    const settings = ctxSettings ?? initialBootstrap.settings;
    const [justForYou, setJustForYou] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialHome.sections.justForYou);
    const [loadingMore, setLoadingMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasMore, setHasMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialHome.sections.justForYou.length < initialHome.sections.totalProductsCount);
    const handleLoadMore = async ()=>{
        setLoadingMore(true);
        try {
            const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["apiRequest"])(`/api/products?skip=${justForYou.length}&take=10`);
            const existingIds = new Set(justForYou.map((p)=>p.id));
            const appended = (res.products || []).filter((p)=>!existingIds.has(p.id));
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
    const sectionOrder = settings.homepageSections?.length ? settings.homepageSections : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$blockCatalog$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_HOMEPAGE_VISUAL_SECTIONS"];
    const catalogSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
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
            heroMain: bootstrap.banners.heroMain?.length ? bootstrap.banners.heroMain : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FALLBACK_HERO_MAIN"],
            heroSide: bootstrap.banners.heroSide?.[0] || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FALLBACK_HERO_SIDE"],
            midBanner: bootstrap.banners.midFull?.[0] || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FALLBACK_MID_BANNER"],
            designFrames: initialHome.designFrames,
            designProducts: initialHome.designProducts
        }), [
        bootstrap,
        initialHome,
        justForYou
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pb-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$StorefrontPageRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                sections: sectionOrder,
                catalog: catalogSnapshot,
                hasMoreJustForYou: hasMore,
                loadingMoreJustForYou: loadingMore,
                onLoadMoreJustForYou: handleLoadMore
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeClient.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$RecentPurchaseToast$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                enabled: Boolean(settings.showRecentPurchaseToast),
                purchases: initialHome.recentPurchases
            }, void 0, false, {
                fileName: "[project]/src/components/home/HomeClient.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/HomeClient.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/RecentPurchaseToast.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RecentPurchaseToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function RecentPurchaseToast({ enabled, purchases }) {
    const [idx, setIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dismissed, setDismissed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!enabled || dismissed || purchases.length === 0) return;
        let revealTimer = null;
        const showTimer = setTimeout(()=>setVisible(true), 6000);
        const cycle = setInterval(()=>{
            setVisible(false);
            revealTimer = setTimeout(()=>{
                setIdx((i)=>(i + 1) % purchases.length);
                setVisible(true);
            }, 2500);
        }, 14000);
        return ()=>{
            clearTimeout(showTimer);
            clearInterval(cycle);
            if (revealTimer) clearTimeout(revealTimer);
        };
    }, [
        enabled,
        dismissed,
        purchases.length
    ]);
    const current = purchases[idx];
    if (!visible || dismissed || !current) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-20 lg:bottom-5 left-4 z-40 max-w-[320px] bg-white border border-[#ede2d6] rounded-xl shadow-xl p-3 flex items-center gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/products/${current.productSlug}`,
                className: "w-12 h-12 rounded-lg overflow-hidden border border-[#ede2d6] shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    src: current.productImage,
                    alt: current.productName,
                    className: "w-full h-full object-cover"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1 text-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 text-[#168755] font-bold text-[10px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                className: "w-3 h-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            " Verified Order"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[#1e1e1e] font-semibold truncate",
                        children: [
                            current.customerName,
                            " (",
                            current.city,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/products/${current.productSlug}`,
                        className: "text-[#b84e0a] font-medium truncate block hover:underline",
                        children: [
                            "bought ",
                            current.productName
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setDismissed(true),
                "aria-label": "Dismiss notification",
                className: "text-[#8c8279] hover:text-[#1e1e1e] self-start",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/home/RecentPurchaseToast.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/page-builder/CustomColumnsSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CustomColumnsSection,
    "layoutColumnWidths",
    ()=>layoutColumnWidths,
    "makeDefaultWidget",
    ()=>makeDefaultWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-ssr] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-ssr] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/code-xml.js [app-ssr] (ecmascript) <export default as Code2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heading-2.js [app-ssr] (ecmascript) <export default as Heading2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/image.js [app-ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/send.js [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/type.js [app-ssr] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/ProductCard.tsx [app-ssr] (ecmascript)");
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
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heading$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heading2$3e$__["Heading2"]
    },
    {
        type: "text",
        label: "Rich Text",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"]
    },
    {
        type: "image",
        label: "Photo",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"]
    },
    {
        type: "button",
        label: "Button",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"]
    },
    {
        type: "product",
        label: "Live Product",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"]
    },
    {
        type: "icon_box",
        label: "Icon Feature",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"]
    },
    {
        type: "video",
        label: "YouTube Video",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"]
    },
    {
        type: "countdown",
        label: "Countdown",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"]
    },
    {
        type: "divider",
        label: "Divider / Space",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"]
    },
    {
        type: "html",
        label: "Custom HTML",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__["Code2"]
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
function CustomColumnsSection({ sec, editable, products, primaryColor, selectedWidgetRef, onSelectWidget, onSelectProduct, onUpdateSection }) {
    const [openAddMenuCol, setOpenAddMenuCol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const widths = layoutColumnWidths(sec.columnLayout);
    // Ensure columnSlots matches width count
    const slots = widths.map((w, idx)=>{
        const existing = sec.columnSlots?.[idx];
        return existing ? {
            ...existing,
            widthPct: w
        } : {
            id: `col-${idx + 1}`,
            widthPct: w,
            widgets: []
        };
    });
    const commitSlots = (nextSlots)=>{
        onUpdateSection?.({
            columnSlots: nextSlots
        });
    };
    const patchWidget = (colIdx, wIdx, patch)=>{
        const next = slots.map((c, ci)=>ci !== colIdx ? c : {
                ...c,
                widgets: c.widgets.map((w, wi)=>wi === wIdx ? {
                        ...w,
                        ...patch
                    } : w)
            });
        commitSlots(next);
    };
    const moveWidget = (colIdx, wIdx, dir)=>{
        const target = wIdx + dir;
        const list = slots[colIdx]?.widgets || [];
        if (target < 0 || target >= list.length) return;
        const copy = [
            ...list
        ];
        const [m] = copy.splice(wIdx, 1);
        copy.splice(target, 0, m);
        commitSlots(slots.map((c, ci)=>ci === colIdx ? {
                ...c,
                widgets: copy
            } : c));
    };
    const duplicateWidget = (colIdx, wIdx)=>{
        const list = slots[colIdx]?.widgets || [];
        const src = list[wIdx];
        if (!src) return;
        const clone = {
            ...JSON.parse(JSON.stringify(src)),
            id: `w-${Date.now().toString(36)}`
        };
        const nextList = [
            ...list.slice(0, wIdx + 1),
            clone,
            ...list.slice(wIdx + 1)
        ];
        commitSlots(slots.map((c, ci)=>ci === colIdx ? {
                ...c,
                widgets: nextList
            } : c));
        onSelectWidget?.({
            colId: slots[colIdx].id,
            widgetId: clone.id
        });
    };
    const removeWidget = (colIdx, wIdx)=>{
        const nextList = (slots[colIdx]?.widgets || []).filter((_, i)=>i !== wIdx);
        commitSlots(slots.map((c, ci)=>ci === colIdx ? {
                ...c,
                widgets: nextList
            } : c));
        onSelectWidget?.(null);
    };
    const addWidgetToColumn = (colIdx, type)=>{
        const nw = makeDefaultWidget(type, products[0]?.id);
        const next = slots.map((c, ci)=>ci === colIdx ? {
                ...c,
                widgets: [
                    ...c.widgets,
                    nw
                ]
            } : c);
        commitSlots(next);
        setOpenAddMenuCol(null);
        onSelectWidget?.({
            colId: slots[colIdx].id,
            widgetId: nw.id
        });
    };
    const gap = sec.columnGap ?? 20;
    const prodMap = new Map(products.map((p)=>[
            p.id,
            p
        ]));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            backgroundColor: sec.bgColor || "transparent",
            backgroundImage: sec.bgGradient || undefined,
            borderRadius: sec.borderRadius !== undefined ? `${sec.borderRadius}px` : undefined,
            padding: sec.innerPadding !== undefined ? `${sec.innerPadding}px` : undefined
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col lg:flex-row",
            style: {
                gap: `${gap}px`
            },
            children: slots.map((col, colIdx)=>{
                const vAlign = col.verticalAlign === "center" ? "justify-center" : col.verticalAlign === "bottom" ? "justify-end" : "justify-start";
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        flexBasis: `${col.widthPct || 50}%`,
                        backgroundColor: col.bgColor || "transparent",
                        padding: col.padding !== undefined ? `${col.padding}px` : undefined,
                        borderRadius: col.borderRadius !== undefined ? `${col.borderRadius}px` : "14px"
                    },
                    className: `flex-1 min-w-0 flex flex-col gap-3.5 ${vAlign} ${editable ? "border border-dashed border-gray-300/90 p-3 bg-white/40 hover:border-[#ff9149]" : ""}`,
                    children: [
                        col.widgets.map((w, wIdx)=>{
                            const isWidgetSel = editable && selectedWidgetRef?.colId === col.id && selectedWidgetRef?.widgetId === w.id;
                            const alignCls = w.align === "center" ? "text-center" : w.align === "right" ? "text-right" : "text-left";
                            const boundProduct = w.productId ? prodMap.get(w.productId) || products[0] : products[0];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: (e)=>{
                                    if (!editable) return;
                                    e.stopPropagation();
                                    onSelectWidget?.({
                                        colId: col.id,
                                        widgetId: w.id
                                    });
                                },
                                className: `relative group/wdg rounded-xl transition ${editable ? isWidgetSel ? "ring-2 ring-[#0d99ff] bg-blue-50/20" : "hover:ring-1 hover:ring-[#ff9149]/70" : ""}`,
                                children: [
                                    editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: (e)=>e.stopPropagation(),
                                        className: `absolute -top-3 right-2 z-30 flex items-center gap-0.5 bg-[#0f172a] text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow transition ${isWidgetSel ? "opacity-100" : "opacity-0 group-hover/wdg:opacity-100"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#ff9149] uppercase mr-1",
                                                children: w.type
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 271,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>moveWidget(colIdx, wIdx, -1),
                                                className: "p-0.5 hover:text-[#ff9149]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 273,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 272,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>moveWidget(colIdx, wIdx, 1),
                                                className: "p-0.5 hover:text-[#ff9149]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 276,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 275,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>duplicateWidget(colIdx, wIdx),
                                                className: "p-0.5 hover:text-[#ff9149]",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 279,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 278,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>removeWidget(colIdx, wIdx),
                                                className: "p-0.5 text-rose-300 hover:text-rose-400",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 282,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 281,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 265,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "heading" && (editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        contentEditable: true,
                                        suppressContentEditableWarning: true,
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            onSelectWidget?.({
                                                colId: col.id,
                                                widgetId: w.id
                                            });
                                        },
                                        onBlur: (e)=>patchWidget(colIdx, wIdx, {
                                                title: e.currentTarget.innerHTML
                                            }),
                                        dangerouslySetInnerHTML: {
                                            __html: w.title || "Heading"
                                        },
                                        style: {
                                            fontSize: w.fontSize ? `${w.fontSize}px` : "24px",
                                            fontWeight: w.fontWeight || 800,
                                            color: w.color || "#1e1e1e"
                                        },
                                        className: `${alignCls} leading-tight outline-none cursor-text`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 290,
                                        columnNumber: 25
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        dangerouslySetInnerHTML: {
                                            __html: w.title || ""
                                        },
                                        style: {
                                            fontSize: w.fontSize ? `${w.fontSize}px` : "24px",
                                            fontWeight: w.fontWeight || 800,
                                            color: w.color || "#1e1e1e"
                                        },
                                        className: `${alignCls} leading-tight`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 307,
                                        columnNumber: 25
                                    }, this)),
                                    w.type === "text" && (editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        contentEditable: true,
                                        suppressContentEditableWarning: true,
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            onSelectWidget?.({
                                                colId: col.id,
                                                widgetId: w.id
                                            });
                                        },
                                        onBlur: (e)=>patchWidget(colIdx, wIdx, {
                                                content: e.currentTarget.innerHTML
                                            }),
                                        dangerouslySetInnerHTML: {
                                            __html: w.content || "<p>Write text...</p>"
                                        },
                                        style: {
                                            fontSize: w.fontSize ? `${w.fontSize}px` : "14px",
                                            color: w.color || "#4b5563"
                                        },
                                        className: `gb-rich-html ${alignCls} leading-relaxed outline-none cursor-text`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 320,
                                        columnNumber: 25
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        dangerouslySetInnerHTML: {
                                            __html: w.content || ""
                                        },
                                        style: {
                                            fontSize: w.fontSize ? `${w.fontSize}px` : "14px",
                                            color: w.color || "#4b5563"
                                        },
                                        className: `gb-rich-html ${alignCls} leading-relaxed`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 333,
                                        columnNumber: 25
                                    }, this)),
                                    w.type === "image" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            height: w.height ? `${w.height}px` : "220px",
                                            borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px"
                                        },
                                        className: "relative overflow-hidden bg-gray-100 group/wimg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: w.imageUrl,
                                                alt: w.title || "",
                                                className: "w-full h-full object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 348,
                                                columnNumber: 25
                                            }, this),
                                            editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                onClick: (e)=>e.stopPropagation(),
                                                className: "absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer opacity-0 group-hover/wimg:opacity-100 transition shadow",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                        className: "w-3.5 h-3.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 354,
                                                        columnNumber: 29
                                                    }, this),
                                                    " Change Photo",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "file",
                                                        accept: "image/*",
                                                        className: "hidden",
                                                        onChange: async (ev)=>{
                                                            const f = ev.target.files?.[0];
                                                            if (!f) return;
                                                            const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(f, "banners");
                                                            patchWidget(colIdx, wIdx, {
                                                                imageUrl: url
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                        lineNumber: 355,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 350,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 341,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "button" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: alignCls,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: editable ? "#" : w.href || "/shop",
                                            onClick: (e)=>editable && e.preventDefault(),
                                            style: {
                                                borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "10px",
                                                backgroundColor: w.buttonVariant === "dark" ? "#1e1e1e" : w.buttonVariant === "outline" ? "transparent" : w.bgColor || primaryColor,
                                                color: w.buttonVariant === "outline" ? w.color || primaryColor : w.color || "#ffffff",
                                                border: w.buttonVariant === "outline" ? `2px solid ${w.color || primaryColor}` : undefined
                                            },
                                            className: `${w.fullWidth ? "w-full justify-center" : "inline-flex"} items-center px-5 py-2.5 text-xs sm:text-sm font-extrabold shadow-xs hover:opacity-95 transition`,
                                            children: editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                contentEditable: true,
                                                suppressContentEditableWarning: true,
                                                onClick: (e)=>e.stopPropagation(),
                                                onBlur: (e)=>patchWidget(colIdx, wIdx, {
                                                        title: e.currentTarget.innerText.trim()
                                                    }),
                                                className: "outline-none cursor-text",
                                                children: w.title || "Button"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 390,
                                                columnNumber: 29
                                            }, this) : w.title || "Button"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 373,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 372,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "product" && boundProduct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        product: boundProduct,
                                        editorInteractive: editable,
                                        onEditorSelect: (prod)=>{
                                            onSelectWidget?.({
                                                colId: col.id,
                                                widgetId: w.id
                                            });
                                            onSelectProduct?.(prod);
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 407,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "icon_box" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            backgroundColor: w.bgColor || "#FFF4EB",
                                            borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px"
                                        },
                                        className: "p-4 flex items-start gap-3 border border-gray-200/60",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                    className: "w-5 h-5",
                                                    style: {
                                                        color: primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 426,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 425,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1 min-w-0 flex-1",
                                                children: editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            contentEditable: true,
                                                            suppressContentEditableWarning: true,
                                                            onClick: (e)=>e.stopPropagation(),
                                                            onBlur: (e)=>patchWidget(colIdx, wIdx, {
                                                                    title: e.currentTarget.innerText.trim()
                                                                }),
                                                            className: "font-extrabold text-sm text-[#1e1e1e] outline-none cursor-text",
                                                            children: w.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 431,
                                                            columnNumber: 31
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            contentEditable: true,
                                                            suppressContentEditableWarning: true,
                                                            onClick: (e)=>e.stopPropagation(),
                                                            onBlur: (e)=>patchWidget(colIdx, wIdx, {
                                                                    content: e.currentTarget.innerText.trim()
                                                                }),
                                                            className: "text-xs text-gray-600 outline-none cursor-text",
                                                            children: w.content
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 440,
                                                            columnNumber: 31
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 430,
                                                    columnNumber: 29
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-extrabold text-sm text-[#1e1e1e]",
                                                            children: w.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 452,
                                                            columnNumber: 31
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-600",
                                                            children: w.content
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                            lineNumber: 453,
                                                            columnNumber: 31
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 451,
                                                    columnNumber: 29
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 428,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 418,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "video" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            height: w.height ? `${w.height}px` : "240px",
                                            borderRadius: w.borderRadius !== undefined ? `${w.borderRadius}px` : "14px"
                                        },
                                        className: "overflow-hidden bg-black",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                            src: w.href,
                                            title: w.title || "Video",
                                            className: "w-full h-full",
                                            allowFullScreen: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 468,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 461,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "countdown" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 rounded-xl bg-[#1e1e1e] text-white flex items-center justify-between gap-2 text-xs font-bold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: w.title || "Offer Ends Soon"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 474,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[#f8b400]",
                                                children: w.countdownEndsAt ? new Date(w.countdownEndsAt).toLocaleDateString() : "24h Left"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                lineNumber: 475,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 473,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "divider" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            height: w.height || 24
                                        },
                                        className: "flex items-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full border-t border-gray-200"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 483,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 482,
                                        columnNumber: 23
                                    }, this),
                                    w.type === "html" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        dangerouslySetInnerHTML: {
                                            __html: w.content || ""
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                        lineNumber: 488,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, w.id, true, {
                                fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                lineNumber: 248,
                                columnNumber: 19
                            }, this);
                        }),
                        editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: (e)=>{
                                        e.stopPropagation();
                                        setOpenAddMenuCol(openAddMenuCol === col.id ? null : col.id);
                                    },
                                    className: "w-full py-2 rounded-xl border border-dashed border-gray-300 hover:border-[#ff9149] hover:bg-[#FFF4EB]/60 text-[11px] font-extrabold text-gray-600 hover:text-[#ff9149] inline-flex items-center justify-center gap-1 transition",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 505,
                                            columnNumber: 21
                                        }, this),
                                        " Add Widget to Column ",
                                        colIdx + 1
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                    lineNumber: 497,
                                    columnNumber: 19
                                }, this),
                                openAddMenuCol === col.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: (e)=>e.stopPropagation(),
                                    className: "mt-1.5 p-2 rounded-xl bg-white border border-gray-200 shadow-xl grid grid-cols-2 gap-1.5 z-40 relative",
                                    children: WIDGET_PALETTE.map((wp)=>{
                                        const Icon = wp.icon;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>addWidgetToColumn(colIdx, wp.type),
                                            className: "px-2.5 py-1.5 rounded-lg border border-gray-100 hover:border-[#ff9149] hover:bg-[#FFF4EB] text-[11px] font-bold text-[#1e1e1e] inline-flex items-center gap-1.5 text-left",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "w-3.5 h-3.5 text-[#ff9149] shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 522,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "truncate",
                                                    children: wp.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                                    lineNumber: 523,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, wp.type, true, {
                                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                            lineNumber: 516,
                                            columnNumber: 27
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                                    lineNumber: 509,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                            lineNumber: 496,
                            columnNumber: 17
                        }, this)
                    ]
                }, col.id, true, {
                    fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
                    lineNumber: 228,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
            lineNumber: 219,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/page-builder/CustomColumnsSection.tsx",
        lineNumber: 211,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/page-builder/FloatingFormatToolbar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FloatingFormatToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/bold.js [app-ssr] (ecmascript) <export default as Bold>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eraser.js [app-ssr] (ecmascript) <export default as Eraser>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/highlighter.js [app-ssr] (ecmascript) <export default as Highlighter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/italic.js [app-ssr] (ecmascript) <export default as Italic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/link-2.js [app-ssr] (ecmascript) <export default as Link2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/strikethrough.js [app-ssr] (ecmascript) <export default as Strikethrough>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/underline.js [app-ssr] (ecmascript) <export default as Underline>");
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
function FloatingFormatToolbar({ active }) {
    const [pos, setPos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showColorMenu, setShowColorMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showHighlightMenu, setShowHighlightMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!active) {
            setPos(null);
            return;
        }
        const updateSelection = ()=>{
            const sel = window.getSelection();
            if (!sel || sel.isCollapsed || sel.rangeCount === 0 || !sel.toString().trim()) {
                setPos(null);
                setShowColorMenu(false);
                setShowHighlightMenu(false);
                return;
            }
            const anchorEl = sel.anchorNode instanceof HTMLElement ? sel.anchorNode : sel.anchorNode?.parentElement || null;
            const editableHost = anchorEl?.closest?.('[contenteditable="true"]');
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
        };
        document.addEventListener("selectionchange", updateSelection);
        window.addEventListener("scroll", updateSelection, true);
        return ()=>{
            document.removeEventListener("selectionchange", updateSelection);
            window.removeEventListener("scroll", updateSelection, true);
        };
    }, [
        active
    ]);
    if (!active || !pos) return null;
    const exec = (cmd, value)=>{
        document.execCommand(cmd, false, value);
        // Notify active contentEditable host so React state captures formatted HTML
        const sel = window.getSelection();
        const anchorEl = sel?.anchorNode instanceof HTMLElement ? sel.anchorNode : sel?.anchorNode?.parentElement || null;
        const host = anchorEl?.closest?.('[contenteditable="true"]');
        if (host) {
            host.dispatchEvent(new Event("input", {
                bubbles: true
            }));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            top: pos.top,
            left: pos.left
        },
        onMouseDown: (e)=>{
            // Keep text selection alive inside contentEditable
            e.preventDefault();
            e.stopPropagation();
        },
        className: "fixed -translate-x-1/2 z-[120] bg-[#0f172a] text-white rounded-xl px-2 py-1.5 shadow-2xl border border-white/15 flex items-center gap-1 text-xs",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Bold (Ctrl+B)",
                onClick: ()=>exec("bold"),
                className: "p-1.5 rounded-lg hover:bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bold$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bold$3e$__["Bold"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Italic (Ctrl+I)",
                onClick: ()=>exec("italic"),
                className: "p-1.5 rounded-lg hover:bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$italic$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Italic$3e$__["Italic"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Underline (Ctrl+U)",
                onClick: ()=>exec("underline"),
                className: "p-1.5 rounded-lg hover:bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$underline$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Underline$3e$__["Underline"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Strikethrough",
                onClick: ()=>exec("strikeThrough"),
                className: "p-1.5 rounded-lg hover:bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$strikethrough$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Strikethrough$3e$__["Strikethrough"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-px h-4 bg-white/20 mx-0.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        title: "Text Color",
                        onClick: ()=>{
                            setShowColorMenu((v)=>!v);
                            setShowHighlightMenu(false);
                        },
                        className: "px-2 py-1 rounded-lg hover:bg-white/15 font-extrabold inline-flex items-center gap-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "underline decoration-[#ff9149] decoration-2",
                            children: "A"
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                            lineNumber: 128,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    showColorMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5",
                        children: TEXT_COLORS.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>{
                                    exec("foreColor", c);
                                    setShowColorMenu(false);
                                },
                                style: {
                                    backgroundColor: c
                                },
                                className: "w-5 h-5 rounded-full border border-white/40 hover:scale-110 transition"
                            }, c, false, {
                                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                                lineNumber: 133,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 131,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        title: "Highlight Background",
                        onClick: ()=>{
                            setShowHighlightMenu((v)=>!v);
                            setShowColorMenu(false);
                        },
                        className: "p-1.5 rounded-lg hover:bg-white/15 text-amber-300",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$highlighter$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Highlighter$3e$__["Highlighter"], {
                            className: "w-3.5 h-3.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    showHighlightMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-full left-1/2 -translate-x-1/2 mt-1.5 p-2 rounded-xl bg-[#0f172a] border border-white/15 shadow-xl flex items-center gap-1.5",
                        children: BG_HIGHLIGHTS.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>{
                                    exec("hiliteColor", c);
                                    setShowHighlightMenu(false);
                                },
                                style: {
                                    backgroundColor: c === "transparent" ? "#334155" : c
                                },
                                className: "w-5 h-5 rounded border border-white/40 hover:scale-110 transition text-[9px] font-bold text-white",
                                children: c === "transparent" ? "×" : ""
                            }, c, false, {
                                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                                lineNumber: 164,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Insert Link",
                onClick: ()=>{
                    const url = window.prompt("Enter link URL (e.g. /shop or https://...):", "/shop");
                    if (url) exec("createLink", url);
                },
                className: "p-1.5 rounded-lg hover:bg-white/15",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$link$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Link2$3e$__["Link2"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 191,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 182,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                title: "Clear Formatting",
                onClick: ()=>exec("removeFormat"),
                className: "p-1.5 rounded-lg hover:bg-white/15 text-gray-300",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__["Eraser"], {
                    className: "w-3.5 h-3.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                    lineNumber: 201,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/FloatingFormatToolbar.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/page-builder/InlineFreeformCanvas.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>InlineFreeformCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/rotate-cw.js [app-ssr] (ecmascript) <export default as RotateCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/design/DesignFrameRenderer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function InlineFreeformCanvas({ sec, editable, viewportMode = "desktop", products, selectedElementId, onSelectElement, onUpdateSection }) {
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [guides, setGuides] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: [],
        y: []
    });
    const [editingTextId, setEditingTextId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const elements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>Array.isArray(sec.freeformElements) ? sec.freeformElements : [], [
        sec.freeformElements
    ]);
    const syntheticFrame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            id: 0,
            name: sec.title || "Custom Canvas",
            slug: sec.id,
            width: 1200,
            height: sec.canvasHeight || 440,
            mobileHeight: sec.mobileCanvasHeight || 580,
            background: sec.bgGradient || sec.bgColor || "#FFF4EB",
            bgImage: sec.bgImage || null,
            elements,
            isPublished: true
        }), [
        elements,
        sec.bgColor,
        sec.bgGradient,
        sec.bgImage,
        sec.canvasHeight,
        sec.id,
        sec.mobileCanvasHeight,
        sec.title
    ]);
    const designProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>products.map((p)=>({
                id: p.id,
                name: p.name,
                slug: p.slug,
                price: p.price,
                regularPrice: p.regularPrice,
                thumbnail: p.thumbnail,
                stock: p.stock
            })), [
        products
    ]);
    const mode = viewportMode === "mobile" ? "mobile" : "desktop";
    const frameW = mode === "mobile" ? 390 : 1200;
    const frameH = mode === "mobile" ? syntheticFrame.mobileHeight : syntheticFrame.height;
    // Keyboard shortcuts for Figma-level precision: Arrows, Shift+Arrows, Delete, Ctrl+D
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!editable || !selectedElementId || !onUpdateSection || editingTextId) return;
        const onKey = (e)=>{
            const t = e.target;
            if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) {
                return;
            }
            const target = elements.find((el)=>el.id === selectedElementId);
            if (!target) return;
            if (e.key === "Delete" || e.key === "Backspace") {
                e.preventDefault();
                if (target.locked) return;
                onUpdateSection({
                    freeformElements: elements.filter((el)=>el.id !== selectedElementId)
                });
                onSelectElement?.(null);
                return;
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
                e.preventDefault();
                const clone = {
                    ...JSON.parse(JSON.stringify(target)),
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                if (target.locked) return;
                e.preventDefault();
                const step = e.shiftKey ? 10 : 1;
                const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
                const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
                const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(target, syntheticFrame, mode);
                const nx = box.x + dx;
                const ny = box.y + dy;
                onUpdateSection({
                    freeformElements: elements.map((item)=>{
                        if (item.id !== target.id) return item;
                        if (mode === "mobile") return {
                            ...item,
                            mobile: {
                                ...item.mobile,
                                ...box,
                                x: nx,
                                y: ny
                            }
                        };
                        return {
                            ...item,
                            x: nx,
                            y: ny
                        };
                    })
                });
            }
        };
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        editable,
        editingTextId,
        elements,
        mode,
        onSelectElement,
        onUpdateSection,
        selectedElementId,
        syntheticFrame
    ]);
    if (!editable || !onUpdateSection) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                borderRadius: sec.borderRadius ?? 20
            },
            className: "overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveDesignFrame"], {
                frame: syntheticFrame,
                products: designProducts
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                lineNumber: 155,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
            lineNumber: 154,
            columnNumber: 7
        }, this);
    }
    const prodMap = new Map(designProducts.map((p)=>[
            p.id,
            p
        ]));
    const commitEls = (next)=>{
        onUpdateSection({
            freeformElements: next
        });
    };
    const startDrag = (e, el)=>{
        e.stopPropagation();
        onSelectElement?.(el.id);
        if (el.locked || editingTextId === el.id || !stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        const scale = rect.width / frameW;
        const startX = e.clientX;
        const startY = e.clientY;
        const startBox = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(el, syntheticFrame, mode);
        // Build snap targets from artboard center + sibling element edges/centers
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
            if (sib.id === el.id || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isHiddenIn"])(sib, mode)) continue;
            const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(sib, syntheticFrame, mode);
            xTargets.push(b.x, b.x + b.w / 2, b.x + b.w);
            yTargets.push(b.y, b.y + b.h / 2, b.y + b.h);
        }
        const onMove = (ev)=>{
            const dx = (ev.clientX - startX) / scale;
            const dy = (ev.clientY - startY) / scale;
            let nx = Math.round(startBox.x + dx);
            let ny = Math.round(startBox.y + dy);
            const gx = [];
            const gy = [];
            const SNAP = 6;
            // Snap left, center, right
            for (const tx of xTargets){
                if (Math.abs(nx - tx) <= SNAP) {
                    nx = Math.round(tx);
                    gx.push(tx);
                    break;
                }
                if (Math.abs(nx + startBox.w / 2 - tx) <= SNAP) {
                    nx = Math.round(tx - startBox.w / 2);
                    gx.push(tx);
                    break;
                }
                if (Math.abs(nx + startBox.w - tx) <= SNAP) {
                    nx = Math.round(tx - startBox.w);
                    gx.push(tx);
                    break;
                }
            }
            // Snap top, middle, bottom
            for (const ty of yTargets){
                if (Math.abs(ny - ty) <= SNAP) {
                    ny = Math.round(ty);
                    gy.push(ty);
                    break;
                }
                if (Math.abs(ny + startBox.h / 2 - ty) <= SNAP) {
                    ny = Math.round(ty - startBox.h / 2);
                    gy.push(ty);
                    break;
                }
                if (Math.abs(ny + startBox.h - ty) <= SNAP) {
                    ny = Math.round(ty - startBox.h);
                    gy.push(ty);
                    break;
                }
            }
            setGuides({
                x: gx,
                y: gy,
                hud: `X: ${nx}  Y: ${ny}`
            });
            commitEls(elements.map((item)=>{
                if (item.id !== el.id) return item;
                if (mode === "mobile") return {
                    ...item,
                    mobile: {
                        ...item.mobile,
                        ...startBox,
                        x: nx,
                        y: ny
                    }
                };
                return {
                    ...item,
                    x: nx,
                    y: ny
                };
            }));
        };
        const onUp = ()=>{
            setGuides({
                x: [],
                y: []
            });
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    };
    const startResize = (e, el, dir)=>{
        e.stopPropagation();
        e.preventDefault();
        if (el.locked || !stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        const scale = rect.width / frameW;
        const startX = e.clientX;
        const startY = e.clientY;
        const sb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(el, syntheticFrame, mode);
        const onMove = (ev)=>{
            const dx = (ev.clientX - startX) / scale;
            const dy = (ev.clientY - startY) / scale;
            let { x, y, w, h } = sb;
            if (dir.includes("e")) w = Math.max(20, Math.round(sb.w + dx));
            if (dir.includes("s")) h = Math.max(16, Math.round(sb.h + dy));
            if (dir.includes("w")) {
                const nw = Math.max(20, Math.round(sb.w - dx));
                x = Math.round(sb.x + (sb.w - nw));
                w = nw;
            }
            if (dir.includes("n")) {
                const nh = Math.max(16, Math.round(sb.h - dy));
                y = Math.round(sb.y + (sb.h - nh));
                h = nh;
            }
            setGuides({
                x: [],
                y: [],
                hud: `${w} × ${h} px`
            });
            commitEls(elements.map((item)=>{
                if (item.id !== el.id) return item;
                if (mode === "mobile") return {
                    ...item,
                    mobile: {
                        ...item.mobile,
                        x,
                        y,
                        w,
                        h
                    }
                };
                return {
                    ...item,
                    x,
                    y,
                    w,
                    h
                };
            }));
        };
        const onUp = ()=>{
            setGuides({
                x: [],
                y: []
            });
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    };
    const startRotate = (e, el)=>{
        e.stopPropagation();
        e.preventDefault();
        if (el.locked || !stageRef.current) return;
        const stageRect = stageRef.current.getBoundingClientRect();
        const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(el, syntheticFrame, mode);
        const cx = stageRect.left + (box.x + box.w / 2) / frameW * stageRect.width;
        const cy = stageRect.top + (box.y + box.h / 2) / frameH * stageRect.height;
        const onMove = (ev)=>{
            let deg = Math.round(Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90);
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
                if (Math.abs(deg - snapDeg) <= 4) deg = snapDeg;
            }
            setGuides({
                x: [],
                y: [],
                hud: `${deg}°`
            });
            commitEls(elements.map((item)=>{
                if (item.id !== el.id) return item;
                if (mode === "mobile") return {
                    ...item,
                    mobile: {
                        ...item.mobile,
                        ...box,
                        rotation: deg
                    }
                };
                return {
                    ...item,
                    rotation: deg
                };
            }));
        };
        const onUp = ()=>{
            setGuides({
                x: [],
                y: []
            });
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    };
    const cq = (px)=>`${(px / frameW * 100).toFixed(3)}cqw`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: stageRef,
        onClick: ()=>{
            onSelectElement?.(null);
            setEditingTextId(null);
        },
        style: {
            position: "relative",
            width: "100%",
            aspectRatio: `${frameW} / ${frameH}`,
            containerType: "inline-size",
            background: syntheticFrame.background,
            backgroundImage: syntheticFrame.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(syntheticFrame.bgImage)})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: sec.borderRadius ?? 20
        },
        className: "overflow-hidden select-none",
        children: [
            guides.x.map((gx, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        left: `${gx / frameW * 100}%`
                    },
                    className: "pointer-events-none absolute top-0 bottom-0 w-px bg-[#f43f5e] z-40"
                }, `gx-${i}`, false, {
                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                    lineNumber: 353,
                    columnNumber: 9
                }, this)),
            guides.y.map((gy, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        top: `${gy / frameH * 100}%`
                    },
                    className: "pointer-events-none absolute left-0 right-0 h-px bg-[#f43f5e] z-40"
                }, `gy-${i}`, false, {
                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                    lineNumber: 360,
                    columnNumber: 9
                }, this)),
            guides.hud && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute top-3 right-3 z-50 px-2.5 py-1 rounded-md bg-[#0f172a]/90 text-white font-mono text-[11px] font-bold shadow",
                children: guides.hud
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                lineNumber: 367,
                columnNumber: 9
            }, this),
            elements.map((el)=>{
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isHiddenIn"])(el, mode)) return null;
                const box = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveBox"])(el, syntheticFrame, mode);
                const fSize = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resolveFontSize"])(el, syntheticFrame, mode);
                const isSel = selectedElementId === el.id;
                const isTyping = editingTextId === el.id;
                const p = el.productId ? prodMap.get(el.productId) : undefined;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onMouseDown: (e)=>startDrag(e, el),
                    onClick: (e)=>{
                        e.stopPropagation();
                        onSelectElement?.(el.id);
                    },
                    onDoubleClick: (e)=>{
                        e.stopPropagation();
                        if (el.type === "text" || el.type === "button" || el.type === "badge") {
                            setEditingTextId(el.id);
                        }
                    },
                    style: {
                        position: "absolute",
                        left: `${box.x / frameW * 100}%`,
                        top: `${box.y / frameH * 100}%`,
                        width: `${box.w / frameW * 100}%`,
                        height: `${box.h / frameH * 100}%`,
                        transform: box.rotation ? `rotate(${box.rotation}deg)` : undefined,
                        opacity: el.opacity ?? 1
                    },
                    className: `group/el ${el.locked ? "cursor-not-allowed" : isTyping ? "cursor-text" : "cursor-move"} ${isSel ? "ring-2 ring-[#0d99ff] z-20" : "hover:ring-1 hover:ring-[#0d99ff]/70"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                width: "100%",
                                height: "100%",
                                background: el.fill || "transparent",
                                borderRadius: el.type === "ellipse" ? "50%" : cq(el.radius || 0),
                                border: el.strokeWidth ? `${cq(el.strokeWidth)} solid ${el.stroke || "#000"}` : undefined,
                                boxShadow: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SHADOWS"][el.shadow || "none"],
                                overflow: "hidden"
                            },
                            children: [
                                (el.type === "text" || el.type === "button" || el.type === "badge") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    contentEditable: isSel,
                                    suppressContentEditableWarning: true,
                                    onMouseDown: (e)=>{
                                        if (isTyping) e.stopPropagation();
                                    },
                                    onBlur: (e)=>{
                                        const txt = e.currentTarget.innerText;
                                        commitEls(elements.map((it)=>it.id === el.id ? {
                                                ...it,
                                                text: txt
                                            } : it));
                                        setEditingTextId(null);
                                    },
                                    style: {
                                        width: "100%",
                                        height: "100%",
                                        fontSize: cq(fSize),
                                        fontWeight: el.fontWeight || 700,
                                        fontFamily: el.fontFamily,
                                        fontStyle: el.italic ? "italic" : undefined,
                                        textTransform: el.uppercase ? "uppercase" : undefined,
                                        letterSpacing: el.letterSpacing ? `${el.letterSpacing}em` : undefined,
                                        color: el.color || "#1e1e1e",
                                        textAlign: el.align || "left",
                                        lineHeight: el.lineHeight || 1.2,
                                        whiteSpace: el.type === "text" ? "pre-wrap" : "nowrap",
                                        display: el.type === "text" ? "block" : "flex",
                                        alignItems: "center",
                                        justifyContent: el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center",
                                        padding: el.type === "text" ? 0 : `0 ${cq(12)}`,
                                        outline: "none"
                                    },
                                    children: el.text
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 419,
                                    columnNumber: 17
                                }, this),
                                el.type === "image" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative w-full h-full",
                                    children: [
                                        el.src ? // eslint-disable-next-line @next/next/no-img-element
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(el.src),
                                            alt: el.name,
                                            draggable: false,
                                            style: {
                                                width: "100%",
                                                height: "100%",
                                                objectFit: el.fit || "cover"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 459,
                                            columnNumber: 21
                                        }, this) : null,
                                        isSel && !el.locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            onMouseDown: (e)=>e.stopPropagation(),
                                            onClick: (e)=>e.stopPropagation(),
                                            className: "absolute bottom-2 right-2 px-2 py-1 rounded bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer shadow",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 472,
                                                    columnNumber: 23
                                                }, this),
                                                " Upload",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "file",
                                                    accept: "image/*",
                                                    className: "hidden",
                                                    onChange: async (ev)=>{
                                                        const f = ev.target.files?.[0];
                                                        if (!f) return;
                                                        const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(f, "banners");
                                                        commitEls(elements.map((it)=>it.id === el.id ? {
                                                                ...it,
                                                                src: url
                                                            } : it));
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 473,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 467,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 456,
                                    columnNumber: 17
                                }, this),
                                el.type === "product" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full h-full flex flex-col bg-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 bg-gray-100 overflow-hidden",
                                            children: p ? // eslint-disable-next-line @next/next/no-img-element
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(p.thumbnail),
                                                alt: p.name,
                                                draggable: false,
                                                className: "w-full h-full object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                lineNumber: 494,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold",
                                                children: "Select Product in Sidebar →"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                lineNumber: 501,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 491,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-2.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs font-bold text-[#1e1e1e] truncate",
                                                    children: p?.name || "Product Card"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 507,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-sm font-extrabold text-[#ff9149]",
                                                    children: p ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(p.price) : "৳0"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                                    lineNumber: 508,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                            lineNumber: 506,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 490,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                            lineNumber: 407,
                            columnNumber: 13
                        }, this),
                        isSel && !el.locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    title: "Drag to rotate",
                                    onMouseDown: (e)=>startRotate(e, el),
                                    className: "absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border border-[#0d99ff] text-[#0d99ff] flex items-center justify-center shadow cursor-grab",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCw$3e$__["RotateCw"], {
                                        className: "w-3 h-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                        lineNumber: 523,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                    lineNumber: 517,
                                    columnNumber: 17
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
                                ].map(([dir, posCls])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onMouseDown: (e)=>startResize(e, el, dir),
                                        className: `absolute w-2.5 h-2.5 bg-white border-2 border-[#0d99ff] rounded-xs shadow ${posCls}`
                                    }, dir, false, {
                                        fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                                        lineNumber: 537,
                                        columnNumber: 19
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                            lineNumber: 516,
                            columnNumber: 15
                        }, this)
                    ]
                }, el.id, true, {
                    fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
                    lineNumber: 381,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/InlineFreeformCanvas.tsx",
        lineNumber: 332,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/page-builder/StorefrontPageRenderer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-down.js [app-ssr] (ecmascript) <export default as ArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-ssr] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eye-off.js [app-ssr] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.js [app-ssr] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/phone.js [app-ssr] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/send.js [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/truck.js [app-ssr] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/type.js [app-ssr] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/ProductCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$TopSellingCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/TopSellingCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/design/DesignFrameRenderer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$FloatingFormatToolbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/FloatingFormatToolbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$InlineFreeformCanvas$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/InlineFreeformCanvas.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$CustomColumnsSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/page-builder/CustomColumnsSection.tsx [app-ssr] (ecmascript)");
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
 */ function InlineText({ value, editable, onChange, as: Tag = "span", className = "", style, placeholder = "Click to type..." }) {
    const str = value ?? "";
    const isRich = RICH_TAG_RE.test(str);
    if (!editable || !onChange) {
        if (isRich) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
                className: className,
                style: style,
                dangerouslySetInnerHTML: {
                    __html: str
                }
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 167,
                columnNumber: 14
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
            className: className,
            style: style,
            children: str
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 170,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        contentEditable: true,
        suppressContentEditableWarning: true,
        onClick: (e)=>e.stopPropagation(),
        onBlur: (e)=>{
            const html = e.currentTarget.innerHTML.trim();
            const next = RICH_TAG_RE.test(html) ? html : e.currentTarget.innerText.trim();
            if (next !== str) onChange(next);
        },
        dangerouslySetInnerHTML: {
            __html: str || placeholder
        },
        className: `${className} outline-none rounded px-0.5 -mx-0.5 hover:ring-1 hover:ring-[#ff9149]/70 focus:ring-2 focus:ring-[#ff9149] focus:bg-white/10 cursor-text transition`,
        style: style
    }, void 0, false, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 177,
        columnNumber: 5
    }, this);
}
/** Smart Link wrapper: navigates on live storefront, prevents navigation inside visual editor. */ function SmartLink({ href, editable, className = "", style, children }) {
    if (editable || !href) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            onClick: (e)=>{
                if (editable) e.preventDefault();
            },
            className: className,
            style: style,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 209,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: className,
        style: style,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 221,
        columnNumber: 5
    }, this);
}
/** Hover overlay button to replace any photo directly on the page in editor mode. */ function ImageUploadOverlay({ editable, folder = "banners", label = "Change Photo", compact = false, onUploaded }) {
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!editable || !onUploaded) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        onClick: (e)=>e.stopPropagation(),
        className: `absolute ${compact ? "bottom-1.5 right-1.5 px-2 py-1 text-[10px]" : "bottom-2.5 right-2.5 px-2.5 py-1.5 text-[11px]"} z-20 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer shadow-lg opacity-0 group-hover/img:opacity-100 transition`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                className: compact ? "w-3 h-3" : "w-3.5 h-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            busy ? "Uploading..." : label,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: async (e)=>{
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setBusy(true);
                    try {
                        const url = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["uploadAdminImage"])(file, folder);
                        onUploaded(url);
                    } finally{
                        setBusy(false);
                    }
                }
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
/** Live Countdown Pill for PROMO_BANNER */ function CountdownBadge({ endsAt }) {
    const [left, setLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!endsAt) return;
        const tick = ()=>{
            const diff = new Date(endsAt).getTime() - Date.now();
            if (!Number.isFinite(diff) || diff <= 0) {
                setLeft("Offer Ending Soon");
                return;
            }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor(diff % 86400000 / 3600000);
            const m = Math.floor(diff % 3600000 / 60000);
            setLeft(`${d}d : ${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m`);
        };
        tick();
        const id = setInterval(tick, 30000);
        return ()=>clearInterval(id);
    }, [
        endsAt
    ]);
    if (!endsAt || !left) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 text-white text-xs font-mono font-extrabold",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                className: "w-3.5 h-3.5 text-[#f8b400]"
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 294,
                columnNumber: 7
            }, this),
            " ",
            left
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 293,
        columnNumber: 5
    }, this);
}
/** Horizontal Product Carousel shared by Storefront & Visual Editor */ function ProductCarouselBlock({ sec, products, editable, selectedProductId, onSelectProduct, onSelectSection, onUpdate }) {
    const scrollerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    if (!products.length && !editable) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "gb-section-bar flex items-end justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                as: "h2",
                                value: sec.title,
                                editable: editable,
                                onChange: (v)=>onUpdate?.({
                                        title: v
                                    }),
                                style: sec.headingSize ? {
                                    fontSize: `${sec.headingSize}px`
                                } : undefined,
                                className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 324,
                                columnNumber: 11
                            }, this),
                            sec.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                as: "p",
                                value: sec.subtitle,
                                editable: editable,
                                onChange: (v)=>onUpdate?.({
                                        subtitle: v
                                    }),
                                style: sec.subtitleSize ? {
                                    fontSize: `${sec.subtitleSize}px`
                                } : undefined,
                                className: "text-xs text-gray-500 mt-1 pb-1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 333,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 323,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 pb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    scrollerRef.current?.scrollBy({
                                        left: -280,
                                        behavior: "smooth"
                                    });
                                },
                                className: "hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 352,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 344,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    scrollerRef.current?.scrollBy({
                                        left: 280,
                                        behavior: "smooth"
                                    });
                                },
                                className: "hidden sm:flex w-7 h-7 rounded-full border border-gray-300 bg-white items-center justify-center hover:border-[var(--primary-color)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 362,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 354,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                href: sec.viewAllHref || "/shop",
                                editable: editable,
                                className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline ml-1 whitespace-nowrap",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    value: sec.viewAllText || "View all items →",
                                    editable: editable,
                                    onChange: (v)=>onUpdate?.({
                                            viewAllText: v
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 369,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 364,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 343,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 322,
                columnNumber: 7
            }, this),
            products.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-8 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white",
                children: "No products matched this filter yet — choose a Category, Badge, or Handpick Products in the right sidebar."
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 379,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scrollerRef,
                className: "flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth no-scrollbar",
                children: products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[172px] sm:w-[225px] lg:w-[244px] shrink-0 snap-start",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            product: p,
                            buttonTextOverride: sec.cardButtonText,
                            editorInteractive: editable,
                            isEditorSelected: selectedProductId === p.id,
                            onEditorSelect: (prod)=>{
                                onSelectSection?.();
                                onSelectProduct?.(prod);
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 386,
                            columnNumber: 15
                        }, this)
                    }, p.id, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 385,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 383,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 321,
        columnNumber: 5
    }, this);
}
function StorefrontPageRenderer({ sections, catalog, settingsOverride, editable = false, previewOnly = false, viewportMode = "desktop", selectedSectionId = null, selectedElementId = null, selectedProductId = null, selectedCategoryId = null, selectedBrandId = null, selectedTestimonialId = null, selectedWidgetRef = null, onSelectSection, onSelectElement, onSelectProduct, onSelectCategory, onSelectBrand, onSelectTestimonial, onSelectWidget, onQuickUpdateCategory, onQuickUpdateBrand, onQuickUpdateTestimonial, onQuickUpdateProduct, onUpdateSection, onMoveSection, onDuplicateSection, onDeleteSection, onOpenAddModal, hasMoreJustForYou = false, loadingMoreJustForYou = false, onLoadMoreJustForYou }) {
    const { settings: ctxSettings, addToCart, showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const settings = settingsOverride || ctxSettings;
    const [heroIndex, setHeroIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [openFaqKey, setOpenFaqKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [newsletterValue, setNewsletterValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const catScrollerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isEditorInteractive = editable && !previewOnly;
    const resolveFilteredProducts = (sec, fallbackPool)=>{
        const lim = sec.limit || 10;
        const pool = catalog.allProducts.length ? catalog.allProducts : fallbackPool || catalog.justForYou;
        // Preserve exact handpicked order when productIds are specified!
        if (sec.productIds && sec.productIds.length > 0) {
            const pMap = new Map(pool.map((p)=>[
                    p.id,
                    p
                ]));
            return sec.productIds.map((id)=>pMap.get(id)).filter((p)=>Boolean(p)).slice(0, lim);
        }
        if (sec.categorySlug) {
            return pool.filter((p)=>p.category?.slug === sec.categorySlug || p.subcategory?.slug === sec.categorySlug).slice(0, lim);
        }
        if (sec.brandSlug) {
            return pool.filter((p)=>p.brand?.slug === sec.brandSlug).slice(0, lim);
        }
        if (sec.flag) {
            if (sec.flag === "flash-sale") return pool.filter((p)=>p.isFlashSale).slice(0, lim);
            if (sec.flag === "best-selling") return pool.filter((p)=>p.isBestSelling).slice(0, lim);
            if (sec.flag === "new-arrival") return pool.filter((p)=>p.isNewArrival).slice(0, lim);
            if (sec.flag === "offered") return pool.filter((p)=>p.isOffered).slice(0, lim);
            if (sec.flag === "organic") return pool.filter((p)=>p.isOrganicCertified).slice(0, lim);
            if (sec.flag === "combo") return pool.filter((p)=>p.isCombo).slice(0, lim);
        }
        if (sec.sectionKey === "all-natural-honey") return catalog.allNaturalHoney.slice(0, lim);
        if (sec.sectionKey === "premium-dates") return catalog.premiumDates.slice(0, lim);
        if (sec.sectionKey === "cooking-essentials") return catalog.cookingEssentials.slice(0, lim);
        if (sec.sectionKey === "organic-certified") return catalog.organicCertified.slice(0, lim);
        return (fallbackPool || pool).slice(0, lim);
    };
    const renderSectionContent = (sec)=>{
        const patchSection = isEditorInteractive && onUpdateSection ? (p)=>onUpdateSection(sec.id, p) : undefined;
        const alignClass = sec.alignment === "center" ? "text-center items-center" : sec.alignment === "right" ? "text-right items-end" : "text-left items-start";
        const radius = sec.borderRadius !== undefined ? `${sec.borderRadius}px` : undefined;
        const elev = ELEVATION[sec.shadow || "none"];
        const hStyle = sec.headingSize ? {
            fontSize: `${sec.headingSize}px`
        } : undefined;
        const subStyle = sec.subtitleSize ? {
            fontSize: `${sec.subtitleSize}px`
        } : undefined;
        switch(sec.type){
            case "ANNOUNCEMENT_BAR":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#1e1e1e",
                        backgroundImage: sec.bgGradient || undefined,
                        color: sec.textColor || "#ffffff",
                        borderRadius: radius || "12px"
                    },
                    className: `px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-center gap-2.5 text-center ${elev}`,
                    children: [
                        sec.badgeText || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                            value: sec.badgeText || "NEW",
                            editable: isEditorInteractive,
                            onChange: (v)=>patchSection?.({
                                    badgeText: v
                                }),
                            className: "px-2 py-0.5 rounded text-[10px] font-extrabold uppercase text-white",
                            style: {
                                backgroundColor: sec.accentColor || settings.primaryColor
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 544,
                            columnNumber: 15
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                            value: sec.title,
                            editable: isEditorInteractive,
                            onChange: (v)=>patchSection?.({
                                    title: v
                                })
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 552,
                            columnNumber: 13
                        }, this),
                        sec.ctaText || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                            href: sec.ctaHref || "/shop",
                            editable: isEditorInteractive,
                            className: "underline font-extrabold",
                            style: {
                                color: sec.accentColor || settings.primaryColor
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    value: sec.ctaText || "Shop Now",
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            ctaText: v
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 560,
                                    columnNumber: 17
                                }, this),
                                " ",
                                "→"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 554,
                            columnNumber: 15
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 534,
                    columnNumber: 11
                }, this);
            case "HERO":
                {
                    const baseSlides = sec.heroSlides && sec.heroSlides.length > 0 ? sec.heroSlides : (catalog.heroMain.length ? catalog.heroMain : FALLBACK_HERO_MAIN).map((s)=>({
                            id: String(s.id),
                            title: s.title,
                            desktopImage: s.desktopImage,
                            mobileImage: s.mobileImage || undefined,
                            linkUrl: s.linkUrl || "/shop"
                        }));
                    const side = sec.sideBanner || {
                        title: (catalog.heroSide || FALLBACK_HERO_SIDE).title,
                        imageUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).desktopImage,
                        linkUrl: (catalog.heroSide || FALLBACK_HERO_SIDE).linkUrl || "/offered/product"
                    };
                    const activeIdx = heroIndex % baseSlides.length;
                    const activeSlide = baseSlides[activeIdx];
                    const isFullHero = sec.heroLayout === "full";
                    const desktopHeroH = sec.heroHeight || 355;
                    const hasOverlayContent = Boolean(activeSlide.subtitle || activeSlide.badgeText || activeSlide.ctaText);
                    const updateActiveSlide = (patch)=>{
                        const copy = baseSlides.map((s)=>({
                                ...s
                            }));
                        copy[activeIdx] = {
                            ...copy[activeIdx],
                            ...patch
                        };
                        patchSection?.({
                            heroSlides: copy
                        });
                    };
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `${isFullHero ? "lg:col-span-12" : "lg:col-span-8"} relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: activeSlide.linkUrl || "/shop",
                                        editable: isEditorInteractive,
                                        className: "block w-full h-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(activeSlide.desktopImage),
                                            alt: activeSlide.title,
                                            style: {
                                                height: viewportMode === "mobile" ? 215 : desktopHeroH
                                            },
                                            className: "w-full object-cover"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 607,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 605,
                                        columnNumber: 15
                                    }, this),
                                    hasOverlayContent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            backgroundColor: `rgba(30, 30, 30, ${(activeSlide.overlayOpacity ?? 45) / 100})`,
                                            color: activeSlide.textColor || "#ffffff"
                                        },
                                        className: `absolute inset-0 p-6 sm:p-10 flex flex-col justify-center ${activeSlide.textAlign === "center" ? "items-center text-center" : activeSlide.textAlign === "right" ? "items-end text-right" : "items-start text-left"}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "max-w-xl space-y-2.5",
                                            children: [
                                                activeSlide.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: activeSlide.badgeText,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>updateActiveSlide({
                                                            badgeText: v
                                                        }),
                                                    className: "inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase text-white",
                                                    style: {
                                                        backgroundColor: sec.accentColor || settings.primaryColor
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 632,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "h2",
                                                    value: activeSlide.title,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>updateActiveSlide({
                                                            title: v
                                                        }),
                                                    className: "text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 640,
                                                    columnNumber: 21
                                                }, this),
                                                (activeSlide.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "p",
                                                    value: activeSlide.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>updateActiveSlide({
                                                            subtitle: v
                                                        }),
                                                    placeholder: "Add slide subtitle...",
                                                    className: "text-xs sm:text-sm opacity-90"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 648,
                                                    columnNumber: 23
                                                }, this),
                                                activeSlide.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                    href: activeSlide.linkUrl || "/shop",
                                                    editable: isEditorInteractive,
                                                    className: "inline-block mt-1 px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-extrabold shadow-lg",
                                                    style: {
                                                        backgroundColor: sec.accentColor || settings.primaryColor
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: activeSlide.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: (v)=>updateActiveSlide({
                                                                    ctaText: v
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 664,
                                                            columnNumber: 25
                                                        }, this),
                                                        " ",
                                                        "→"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 658,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 630,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 617,
                                        columnNumber: 17
                                    }, this),
                                    isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: (e)=>{
                                            e.stopPropagation();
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
                                                    subtitle: "Direct from rural farms across Bangladesh — Cash on Delivery.",
                                                    ctaText: "Shop Now",
                                                    overlayOpacity: 45
                                                });
                                            }
                                        },
                                        className: "absolute bottom-2.5 left-2.5 z-20 px-2.5 py-1.5 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg opacity-0 group-hover/img:opacity-100 transition",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 696,
                                                columnNumber: 19
                                            }, this),
                                            " ",
                                            hasOverlayContent ? "Hide Slide Text" : "+ Add Text & Button on Slide"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 678,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                        editable: isEditorInteractive,
                                        folder: "banners",
                                        label: `Slide ${activeIdx + 1} Photo`,
                                        onUploaded: (url)=>updateActiveSlide({
                                                desktopImage: url
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 700,
                                        columnNumber: 15
                                    }, this),
                                    baseSlides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    setHeroIndex((i)=>(i - 1 + baseSlides.length) % baseSlides.length);
                                                },
                                                className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                    className: "w-5 h-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 717,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 709,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: (e)=>{
                                                    e.stopPropagation();
                                                    setHeroIndex((i)=>(i + 1) % baseSlides.length);
                                                },
                                                className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white shadow flex items-center justify-center text-[#1e1e1e] z-20",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                    className: "w-5 h-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 727,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 719,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20",
                                                children: baseSlides.map((b, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: (e)=>{
                                                            e.stopPropagation();
                                                            setHeroIndex(idx);
                                                        },
                                                        className: `h-2 rounded-full transition-all ${idx === activeIdx ? "w-7 bg-[var(--primary-color)]" : "w-2 bg-white/80"}`
                                                    }, b.id, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 731,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 729,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 708,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 602,
                                columnNumber: 13
                            }, this),
                            !isFullHero && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden lg:block lg:col-span-4 relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e1e] shadow-md border border-[#e8ddd2] group/img",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: side.linkUrl || "/offered/product",
                                        editable: isEditorInteractive,
                                        className: "block w-full h-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(side.imageUrl),
                                            alt: side.title,
                                            style: {
                                                height: desktopHeroH
                                            },
                                            className: "w-full object-cover transition-transform duration-300 group-hover/img:scale-[1.02]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 752,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 750,
                                        columnNumber: 17
                                    }, this),
                                    (side.badgeText || side.subtitle || side.ctaText) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 flex flex-col justify-end text-white",
                                        children: [
                                            side.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                value: side.badgeText,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        sideBanner: {
                                                            ...side,
                                                            badgeText: v
                                                        }
                                                    }),
                                                className: "inline-block self-start px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase mb-1.5",
                                                style: {
                                                    backgroundColor: sec.accentColor || settings.primaryColor
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 763,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                as: "h3",
                                                value: side.title,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        sideBanner: {
                                                            ...side,
                                                            title: v
                                                        }
                                                    }),
                                                className: "text-lg font-extrabold leading-snug"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 771,
                                                columnNumber: 21
                                            }, this),
                                            side.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                value: side.ctaText,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        sideBanner: {
                                                            ...side,
                                                            ctaText: v
                                                        }
                                                    }),
                                                className: "text-xs font-extrabold underline text-[#f8b400] mt-1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 779,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 761,
                                        columnNumber: 19
                                    }, this),
                                    isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: (e)=>{
                                            e.stopPropagation();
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
                                                        ctaText: "Grab Deal →"
                                                    }
                                                });
                                            }
                                        },
                                        className: "absolute bottom-2.5 left-2.5 z-20 px-2 py-1 rounded-lg bg-black/80 hover:bg-[#ff9149] text-white text-[10px] font-extrabold opacity-0 group-hover/img:opacity-100 transition",
                                        children: side.ctaText || side.badgeText ? "Hide Text" : "+ Text"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 790,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                        editable: isEditorInteractive,
                                        folder: "banners",
                                        label: "Side Photo",
                                        compact: true,
                                        onUploaded: (url)=>patchSection?.({
                                                sideBanner: {
                                                    ...side,
                                                    imageUrl: url
                                                }
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 813,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 749,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 601,
                        columnNumber: 11
                    }, this);
                }
            case "HERO_BANNER":
                {
                    const overlayAlpha = (sec.overlayOpacity ?? 60) / 100;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            minHeight: sec.minHeight || 360,
                            backgroundColor: sec.bgColor || "#1e1e1e",
                            backgroundImage: sec.bgImage ? `url(${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(sec.bgImage)})` : sec.bgGradient || undefined,
                            color: sec.textColor || "#ffffff",
                            borderRadius: radius || "20px",
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        },
                        className: `relative overflow-hidden flex items-center p-6 sm:p-12 group/img ${elev}`,
                        children: [
                            sec.bgImage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 pointer-events-none",
                                style: {
                                    backgroundColor: `rgba(4, 31, 30, ${overlayAlpha})`
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 842,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                editable: isEditorInteractive,
                                folder: "banners",
                                onUploaded: (url)=>patchSection?.({
                                        bgImage: url
                                    })
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 844,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `relative z-10 max-w-2xl flex flex-col gap-3.5 ${sec.alignment === "center" ? "mx-auto text-center items-center" : sec.alignment === "right" ? "ml-auto text-right items-end" : ""}`,
                                children: [
                                    sec.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        value: sec.badgeText,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                badgeText: v
                                            }),
                                        className: "px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white",
                                        style: {
                                            backgroundColor: sec.accentColor || settings.primaryColor
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 851,
                                        columnNumber: 17
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h1",
                                        value: sec.title,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 859,
                                        columnNumber: 15
                                    }, this),
                                    (sec.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "p",
                                        value: sec.subtitle,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                subtitle: v
                                            }),
                                        placeholder: "Add optional subtitle...",
                                        style: subStyle,
                                        className: "text-sm sm:text-base opacity-90 leading-relaxed"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 868,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-3 pt-2",
                                        children: [
                                            sec.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                href: sec.ctaHref || "/shop",
                                                editable: isEditorInteractive,
                                                className: "px-6 py-3 rounded-xl text-white font-extrabold text-sm shadow-lg hover:opacity-95 transition",
                                                style: {
                                                    backgroundColor: sec.accentColor || settings.primaryColor
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec.ctaText,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>patchSection?.({
                                                                ctaText: v
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 886,
                                                        columnNumber: 21
                                                    }, this),
                                                    " →"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 880,
                                                columnNumber: 19
                                            }, this) : null,
                                            sec.secondaryCtaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                href: sec.secondaryCtaHref || "/offered/product",
                                                editable: isEditorInteractive,
                                                className: "px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/30 text-white font-extrabold text-sm transition",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    value: sec.secondaryCtaText,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>patchSection?.({
                                                            secondaryCtaText: v
                                                        })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 895,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 890,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 878,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 845,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 829,
                        columnNumber: 11
                    }, this);
                }
            case "TRUST_BAR":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#ffffff",
                        backgroundImage: sec.bgGradient || undefined,
                        borderRadius: radius || "24px"
                    },
                    className: `border border-[#ede2d6] p-5 sm:p-8 space-y-5 ${elev || "shadow-xs"}`,
                    children: [
                        (sec.title || sec.subtitle) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#f3ece4]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        sec.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            as: "h2",
                                            value: sec.title,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    title: v
                                                }),
                                            style: hStyle,
                                            className: "gb-section-head text-lg sm:text-2xl font-bold text-[var(--title-color)]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 922,
                                            columnNumber: 21
                                        }, this),
                                        sec.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            as: "p",
                                            value: sec.subtitle,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    subtitle: v
                                                }),
                                            className: "text-xs sm:text-sm text-[#6b6560] mt-1.5 pl-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 932,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 920,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                    href: "/all-brands",
                                    editable: isEditorInteractive,
                                    className: "self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors",
                                    children: "Our Purity Story →"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 941,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 919,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5",
                            children: (sec.items || []).map((it, idx)=>{
                                const Icon = it.icon === "leaf" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"] : it.icon === "truck" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"] : it.icon === "award" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"] : it.icon === "rotate" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3.5 p-4 rounded-2xl bg-[#FDF6EE] border border-[#efe4d8] hover:border-[#ff9149]/60 transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-11 h-11 rounded-2xl bg-[#1e1e1e] flex items-center justify-center shrink-0 shadow-xs",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                className: "w-5 h-5",
                                                style: {
                                                    color: sec.accentColor || settings.primaryColor
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 968,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 967,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "div",
                                                    value: it.title,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>{
                                                        const next = [
                                                            ...sec.items || []
                                                        ];
                                                        next[idx] = {
                                                            ...it,
                                                            title: v
                                                        };
                                                        patchSection?.({
                                                            items: next
                                                        });
                                                    },
                                                    className: "text-xs sm:text-sm font-extrabold text-[#1e1e1e]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 971,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "div",
                                                    value: it.subtitle,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>{
                                                        const next = [
                                                            ...sec.items || []
                                                        ];
                                                        next[idx] = {
                                                            ...it,
                                                            subtitle: v
                                                        };
                                                        patchSection?.({
                                                            items: next
                                                        });
                                                    },
                                                    className: "text-[11.5px] text-[#5a5550] mt-1 leading-relaxed"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 982,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 970,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, it.id || idx, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 963,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 950,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 910,
                    columnNumber: 11
                }, this);
            case "CATEGORIES":
                {
                    const allCats = catalog.featuredCategories;
                    const displayCats = sec.categoryIds && sec.categoryIds.length > 0 ? sec.categoryIds.map((id)=>allCats.find((c)=>c.id === id)).filter((c)=>Boolean(c)) : allCats;
                    if (!displayCats.length && !editable) return null;
                    const shape = sec.categoryShape || "rounded";
                    const isGrid = sec.categoryLayout === "grid";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title || "Shop by Category",
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "gb-section-head text-[19px] sm:text-[24px] font-bold text-[var(--title-color)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1017,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: "/shop",
                                        editable: isEditorInteractive,
                                        className: "px-3.5 py-1.5 rounded-full bg-[#FFF4EB] border border-[#FFD9BD] text-[#b84e0a] hover:bg-[#ff9149] hover:text-[#1e1e1e] text-xs font-extrabold transition-colors shrink-0",
                                        children: "All Products →"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1025,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1016,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    !isGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            catScrollerRef.current?.scrollBy({
                                                left: -260,
                                                behavior: "smooth"
                                            });
                                        },
                                        className: "hidden md:flex absolute -left-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1043,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1035,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: catScrollerRef,
                                        className: isGrid ? "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4" : "flex gap-4 sm:gap-5 overflow-x-auto pb-2 no-scrollbar scroll-smooth",
                                        children: displayCats.map((cat)=>{
                                            const isCatSel = isEditorInteractive && selectedCategoryId === cat.id;
                                            const imgShapeCls = shape === "circle" ? "rounded-full ring-2 ring-[#ff9149]/20" : shape === "pill" ? "rounded-2xl h-[84px] sm:h-[96px]" : "rounded-[20px]";
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: (e)=>{
                                                    if (!isEditorInteractive) return;
                                                    e.stopPropagation();
                                                    onSelectSection?.(sec.id);
                                                    onSelectCategory?.(cat);
                                                },
                                                className: `${isGrid ? "" : "shrink-0 w-[104px] sm:w-[146px]"} flex flex-col items-center group relative rounded-2xl p-1 transition ${isEditorInteractive ? isCatSel ? "ring-2 ring-[#0d99ff] bg-blue-50/40" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `relative w-[100px] h-[100px] sm:w-[138px] sm:h-[138px] ${imgShapeCls} overflow-hidden bg-white border border-[#ede2d6] group-hover:border-[#ff9149] shadow-xs group-hover:shadow-md transition-all group/img`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                href: `/collections/${cat.slug}`,
                                                                editable: isEditorInteractive,
                                                                className: "block w-full h-full",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    src: cat.image,
                                                                    alt: cat.name,
                                                                    className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1084,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1083,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "categories",
                                                                label: "Photo",
                                                                compact: true,
                                                                onUploaded: (url)=>onQuickUpdateCategory?.(cat.id, {
                                                                        image: url
                                                                    })
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1090,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1080,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        as: "p",
                                                        value: cat.name,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>onQuickUpdateCategory?.(cat.id, {
                                                                name: v
                                                            }),
                                                        className: "mt-2.5 text-[13px] sm:text-[15px] font-medium text-[var(--title-color)] text-center line-clamp-1 group-hover:text-[var(--primary-color)]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1098,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, cat.id, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1064,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1047,
                                        columnNumber: 15
                                    }, this),
                                    !isGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            catScrollerRef.current?.scrollBy({
                                                left: 260,
                                                behavior: "smooth"
                                            });
                                        },
                                        className: "hidden md:flex absolute -right-3 top-[58px] z-10 w-9 h-9 rounded-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] items-center justify-center shadow-md transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1119,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1111,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1033,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1015,
                        columnNumber: 11
                    }, this);
                }
            case "TOP_SELLING":
                {
                    const items = sec.productIds && sec.productIds.length > 0 ? resolveFilteredProducts({
                        ...sec,
                        limit: sec.limit || 4
                    }, catalog.topSelling) : catalog.topSelling.slice(0, sec.limit || 4);
                    if (!items.length && !editable) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title || "Top Selling Products",
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1136,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.viewAllHref || "/shop?flag=best-selling",
                                        editable: isEditorInteractive,
                                        className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.viewAllText || "View all →",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    viewAllText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1149,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1144,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1135,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 xl:grid-cols-2 gap-6",
                                children: items.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$TopSellingCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        product: p,
                                        buttonTextOverride: sec.cardButtonText,
                                        editorInteractive: isEditorInteractive,
                                        isEditorSelected: selectedProductId === p.id,
                                        onEditorSelect: (prod)=>{
                                            onSelectSection?.(sec.id);
                                            onSelectProduct?.(prod);
                                        }
                                    }, p.id, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1158,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1156,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1134,
                        columnNumber: 11
                    }, this);
                }
            case "BRANDS":
                {
                    // Adi Swad is a single heritage brand (zero sub-brands) — skip legacy multi-brand grids on live storefront
                    if (!editable) return null;
                    const displayBrands = sec.brandIds && sec.brandIds.length > 0 ? sec.brandIds.map((id)=>catalog.brands.find((b)=>b.id === id)).filter((b)=>Boolean(b)) : catalog.brands;
                    if (!displayBrands.length && !editable) return null;
                    const cols = sec.columns || 5;
                    const brandGridCls = cols === 3 ? "grid-cols-2 sm:grid-cols-3" : cols === 4 ? "grid-cols-2 sm:grid-cols-4" : cols === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title || "Our Brands",
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1198,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.viewAllHref || "/all-brands",
                                        editable: isEditorInteractive,
                                        className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.viewAllText || "See all →",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    viewAllText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1211,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1206,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1197,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `grid ${brandGridCls} gap-4`,
                                children: displayBrands.map((brand)=>{
                                    const isBrandSel = isEditorInteractive && selectedBrandId === brand.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: (e)=>{
                                            if (!isEditorInteractive) return;
                                            e.stopPropagation();
                                            onSelectSection?.(sec.id);
                                            onSelectBrand?.(brand);
                                        },
                                        className: `relative bg-white border border-[#eeeeee] rounded-lg p-5 flex flex-col items-center justify-center gap-2 hover:border-[var(--primary-color)] hover:shadow-md transition-all group group/img ${isEditorInteractive ? isBrandSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                href: `/brand/${brand.slug}`,
                                                editable: isEditorInteractive,
                                                className: "flex flex-col items-center gap-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(brand.logo),
                                                    alt: brand.name,
                                                    className: "h-[64px] w-auto max-w-[124px] object-contain transition-transform group-hover:scale-105"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1240,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1238,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                value: brand.name,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>onQuickUpdateBrand?.(brand.id, {
                                                        name: v
                                                    }),
                                                className: "text-xs font-semibold text-gray-700 group-hover:text-[var(--primary-color)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1246,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                editable: isEditorInteractive,
                                                folder: "logos",
                                                label: "Logo",
                                                compact: true,
                                                onUploaded: (url)=>onQuickUpdateBrand?.(brand.id, {
                                                        logo: url
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1252,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, brand.id, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1222,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1218,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1196,
                        columnNumber: 11
                    }, this);
                }
            case "PRODUCT_SLIDER":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductCarouselBlock, {
                    sec: sec,
                    products: resolveFilteredProducts(sec),
                    editable: isEditorInteractive,
                    selectedProductId: selectedProductId,
                    onSelectProduct: onSelectProduct,
                    onSelectSection: ()=>onSelectSection?.(sec.id),
                    onUpdate: patchSection
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1269,
                    columnNumber: 11
                }, this);
            case "PRODUCT_GRID":
                {
                    const items = resolveFilteredProducts(sec);
                    const cols = sec.columns || 4;
                    const gridCols = cols === 2 ? "grid-cols-2" : cols === 3 ? "grid-cols-2 lg:grid-cols-3" : cols === 5 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : cols === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                as: "h2",
                                                value: sec.title,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        title: v
                                                    }),
                                                style: hStyle,
                                                className: "gb-section-head text-[18px] sm:text-[22px] font-bold text-[var(--title-color)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1297,
                                                columnNumber: 17
                                            }, this),
                                            sec.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                as: "p",
                                                value: sec.subtitle,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        subtitle: v
                                                    }),
                                                style: subStyle,
                                                className: "text-xs text-gray-500 mt-1 pb-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1306,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1296,
                                        columnNumber: 15
                                    }, this),
                                    sec.viewAllHref || isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.viewAllHref || "/shop",
                                        editable: isEditorInteractive,
                                        className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.viewAllText || "View all →",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    viewAllText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1322,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1317,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1295,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `grid ${gridCols} gap-4`,
                                children: items.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        product: p,
                                        buttonTextOverride: sec.cardButtonText,
                                        editorInteractive: isEditorInteractive,
                                        isEditorSelected: selectedProductId === p.id,
                                        onEditorSelect: (prod)=>{
                                            onSelectSection?.(sec.id);
                                            onSelectProduct?.(prod);
                                        }
                                    }, p.id, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1332,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1330,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1294,
                        columnNumber: 11
                    }, this);
                }
            case "MID_BANNER":
                {
                    const imgUrl = sec.imageUrl || catalog.midBanner?.desktopImage || FALLBACK_MID_BANNER.desktopImage;
                    const dest = sec.ctaHref || catalog.midBanner?.linkUrl || FALLBACK_MID_BANNER.linkUrl || "/shop";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative group/img",
                        style: {
                            borderRadius: radius || "24px",
                            overflow: "hidden"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                href: dest,
                                editable: isEditorInteractive,
                                className: `block border border-[#e8ddd2] ${elev || "shadow-md"}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(imgUrl),
                                    alt: sec.title,
                                    style: sec.minHeight ? {
                                        height: `${sec.minHeight}px`
                                    } : undefined,
                                    className: "w-full h-auto max-h-[420px] object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1356,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1354,
                                columnNumber: 13
                            }, this),
                            (sec.subtitle || sec.ctaText) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-black/40 p-6 flex flex-col justify-center items-start text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h3",
                                        value: sec.title,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        className: "text-xl sm:text-3xl font-extrabold"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1365,
                                        columnNumber: 17
                                    }, this),
                                    sec.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "p",
                                        value: sec.subtitle,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                subtitle: v
                                            }),
                                        className: "text-xs sm:text-sm opacity-90 mt-1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1373,
                                        columnNumber: 19
                                    }, this),
                                    sec.ctaText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: dest,
                                        editable: isEditorInteractive,
                                        className: "mt-3 px-5 py-2 rounded-xl text-white text-xs font-extrabold",
                                        style: {
                                            backgroundColor: sec.accentColor || settings.primaryColor
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.ctaText,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    ctaText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1388,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1382,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1364,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                editable: isEditorInteractive,
                                folder: "banners",
                                onUploaded: (url)=>patchSection?.({
                                        imageUrl: url
                                    })
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1393,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1353,
                        columnNumber: 11
                    }, this);
                }
            case "IMAGE_GALLERY":
                {
                    const cards = sec.items || [];
                    const cols = sec.columns || 2;
                    const colCls = cols === 1 ? "grid-cols-1" : cols === 3 ? "grid-cols-1 md:grid-cols-3" : cols === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-2";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            sec.title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                as: "h2",
                                value: sec.title,
                                editable: isEditorInteractive,
                                onChange: (v)=>patchSection?.({
                                        title: v
                                    }),
                                style: hStyle,
                                className: "text-lg sm:text-xl font-extrabold text-[var(--title-color)]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1412,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `grid ${colCls} gap-4`,
                                children: cards.map((it, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            borderRadius: radius || "16px",
                                            minHeight: sec.minHeight || 210
                                        },
                                        className: `relative overflow-hidden border border-gray-200 bg-gray-900 group/img flex items-end ${elev || "shadow-xs"}`,
                                        children: [
                                            it.imageUrl && // eslint-disable-next-line @next/next/no-img-element
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["resolveImageUrl"])(it.imageUrl),
                                                alt: it.title,
                                                className: "absolute inset-0 w-full h-full object-cover opacity-85 group-hover/img:scale-[1.02] transition-transform duration-300"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1430,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1436,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                editable: isEditorInteractive,
                                                folder: "banners",
                                                onUploaded: (url)=>{
                                                    const next = [
                                                        ...cards
                                                    ];
                                                    next[idx] = {
                                                        ...it,
                                                        imageUrl: url
                                                    };
                                                    patchSection?.({
                                                        items: next
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1437,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative z-10 p-5 text-white space-y-1 w-full",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        as: "h3",
                                                        value: it.title,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>{
                                                            const next = [
                                                                ...cards
                                                            ];
                                                            next[idx] = {
                                                                ...it,
                                                                title: v
                                                            };
                                                            patchSection?.({
                                                                items: next
                                                            });
                                                        },
                                                        className: "text-lg font-extrabold"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1447,
                                                        columnNumber: 21
                                                    }, this),
                                                    (it.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        as: "p",
                                                        value: it.subtitle,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>{
                                                            const next = [
                                                                ...cards
                                                            ];
                                                            next[idx] = {
                                                                ...it,
                                                                subtitle: v
                                                            };
                                                            patchSection?.({
                                                                items: next
                                                            });
                                                        },
                                                        placeholder: "Add caption...",
                                                        className: "text-xs text-gray-200"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1459,
                                                        columnNumber: 23
                                                    }, this),
                                                    it.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                        href: it.ctaHref || "/shop",
                                                        editable: isEditorInteractive,
                                                        className: "inline-block pt-1 text-xs font-extrabold underline text-[#f8b400]",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                            value: it.ctaText,
                                                            editable: isEditorInteractive,
                                                            onChange: (v)=>{
                                                                const next = [
                                                                    ...cards
                                                                ];
                                                                next[idx] = {
                                                                    ...it,
                                                                    ctaText: v
                                                                };
                                                                patchSection?.({
                                                                    items: next
                                                                });
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                            lineNumber: 1478,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1473,
                                                        columnNumber: 23
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1446,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, it.id || idx, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1423,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1421,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1410,
                        columnNumber: 11
                    }, this);
                }
            case "PROMO_BANNER":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#1e1e1e",
                        backgroundImage: sec.bgGradient || undefined,
                        color: sec.textColor || "#ffffff",
                        borderRadius: radius || "20px"
                    },
                    className: `p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden ${elev || "shadow-md"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-8 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center gap-2",
                                    children: [
                                        sec.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.badgeText,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    badgeText: v
                                                }),
                                            className: "inline-block px-3 py-1 rounded-full text-white text-[11px] font-extrabold uppercase",
                                            style: {
                                                backgroundColor: sec.accentColor || settings.primaryColor
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1511,
                                            columnNumber: 19
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CountdownBadge, {
                                            endsAt: sec.countdownEndsAt
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1519,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1509,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "text-xl sm:text-3xl font-extrabold leading-tight"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1521,
                                    columnNumber: 15
                                }, this),
                                (sec.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "p",
                                    value: sec.subtitle,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            subtitle: v
                                        }),
                                    style: subStyle,
                                    className: "text-xs sm:text-sm opacity-90 max-w-2xl"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1530,
                                    columnNumber: 17
                                }, this),
                                sec.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                    href: sec.ctaHref || "/offered/product",
                                    editable: isEditorInteractive,
                                    className: "inline-block mt-1 px-6 py-2.5 rounded-xl text-white font-extrabold text-sm shadow hover:opacity-95",
                                    style: {
                                        backgroundColor: sec.accentColor || settings.primaryColor
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.ctaText,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    ctaText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1546,
                                            columnNumber: 19
                                        }, this),
                                        " →"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1540,
                                    columnNumber: 17
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1508,
                            columnNumber: 13
                        }, this),
                        sec.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-4 relative rounded-xl overflow-hidden shadow-lg group/img",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    src: sec.imageUrl,
                                    alt: sec.title,
                                    className: "w-full h-48 object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1552,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                    editable: isEditorInteractive,
                                    folder: "banners",
                                    onUploaded: (url)=>patchSection?.({
                                            imageUrl: url
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1553,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1551,
                            columnNumber: 15
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1499,
                    columnNumber: 11
                }, this);
            case "SPLIT_STORY":
                {
                    const imgRight = sec.imagePosition === "right";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            backgroundColor: sec.bgColor || "#FFF4EB",
                            backgroundImage: sec.bgGradient || undefined,
                            color: sec.textColor || "#1e1e1e",
                            borderRadius: radius || "20px"
                        },
                        className: `border border-gray-200/80 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                        children: [
                            sec.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `lg:col-span-5 relative rounded-xl overflow-hidden shadow-sm group/img ${imgRight ? "lg:order-2" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        src: sec.imageUrl,
                                        alt: sec.title,
                                        className: "w-full h-64 object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1573,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                        editable: isEditorInteractive,
                                        folder: "banners",
                                        onUploaded: (url)=>patchSection?.({
                                                imageUrl: url
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1574,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1572,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `lg:col-span-7 space-y-3 ${imgRight ? "lg:order-1" : ""}`,
                                children: [
                                    sec.badgeText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "div",
                                        value: sec.badgeText,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                badgeText: v
                                            }),
                                        className: "text-xs font-extrabold uppercase tracking-wider",
                                        style: {
                                            color: sec.accentColor || settings.primaryColor
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1579,
                                        columnNumber: 17
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "text-xl sm:text-2xl font-extrabold leading-snug"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1588,
                                        columnNumber: 15
                                    }, this),
                                    (sec.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "p",
                                        value: sec.subtitle,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                subtitle: v
                                            }),
                                        style: subStyle,
                                        className: "text-xs sm:text-sm opacity-85 leading-relaxed"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1597,
                                        columnNumber: 17
                                    }, this),
                                    sec.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.ctaHref || "/shop",
                                        editable: isEditorInteractive,
                                        className: "inline-block px-5 py-2.5 rounded-xl text-white text-xs font-extrabold hover:opacity-95",
                                        style: {
                                            backgroundColor: sec.accentColor || "#1e1e1e"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                value: sec.ctaText,
                                                editable: isEditorInteractive,
                                                onChange: (v)=>patchSection?.({
                                                        ctaText: v
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1613,
                                                columnNumber: 19
                                            }, this),
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1607,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1577,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1562,
                        columnNumber: 11
                    }, this);
                }
            case "MULTI_COLUMN":
                {
                    const cards = sec.items || [];
                    const cols = sec.columns || 3;
                    const colCls = cols === 2 ? "grid-cols-1 md:grid-cols-2" : cols === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-3";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            backgroundColor: sec.bgColor || "transparent",
                            backgroundImage: sec.bgGradient || undefined,
                            color: sec.textColor || "#1e1e1e",
                            borderRadius: radius
                        },
                        className: sec.bgColor && sec.bgColor !== "transparent" ? `p-6 sm:p-8 border border-gray-200/80 ${elev}` : "",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex flex-col ${alignClass} mb-6`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "text-xl sm:text-2xl font-extrabold"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1641,
                                        columnNumber: 15
                                    }, this),
                                    sec.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "p",
                                        value: sec.subtitle,
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                subtitle: v
                                            }),
                                        style: subStyle,
                                        className: "text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1650,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1640,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `grid ${colCls} gap-5`,
                                children: cards.map((it, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#ff9149]/60 transition",
                                        children: [
                                            it.imageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative h-44 bg-gray-100 overflow-hidden group/img",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        src: it.imageUrl,
                                                        alt: it.title,
                                                        className: "w-full h-full object-cover"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1668,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                        editable: isEditorInteractive,
                                                        folder: "banners",
                                                        onUploaded: (url)=>{
                                                            const next = [
                                                                ...cards
                                                            ];
                                                            next[idx] = {
                                                                ...it,
                                                                imageUrl: url
                                                            };
                                                            patchSection?.({
                                                                items: next
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1669,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1667,
                                                columnNumber: 21
                                            }, this) : null,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-5 space-y-2 flex-1 flex flex-col justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1.5",
                                                        children: [
                                                            it.badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                value: it.badge,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...cards
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        badge: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: "inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4EB] text-[#ff9149] text-[10px] font-extrabold uppercase"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1683,
                                                                columnNumber: 25
                                                            }, this) : null,
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "h3",
                                                                value: it.title,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...cards
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        title: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: "text-base font-extrabold text-[#1e1e1e]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1694,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "p",
                                                                value: it.subtitle,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...cards
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        subtitle: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: "text-xs text-gray-600 leading-relaxed"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1705,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1681,
                                                        columnNumber: 21
                                                    }, this),
                                                    it.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                        href: it.ctaHref || "/shop",
                                                        editable: isEditorInteractive,
                                                        className: "inline-block pt-2 text-xs font-extrabold text-[#ff9149] hover:underline",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                value: it.ctaText,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...cards
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        ctaText: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1723,
                                                                columnNumber: 25
                                                            }, this),
                                                            " ",
                                                            "→"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1718,
                                                        columnNumber: 23
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1680,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, it.id || idx, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1662,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1660,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1631,
                        columnNumber: 11
                    }, this);
                }
            case "CUSTOM_COLUMNS":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$CustomColumnsSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    sec: sec,
                    editable: isEditorInteractive,
                    products: catalog.allProducts.length ? catalog.allProducts : catalog.justForYou,
                    primaryColor: sec.accentColor || settings.primaryColor,
                    selectedWidgetRef: selectedSectionId === sec.id ? selectedWidgetRef : null,
                    onSelectWidget: (ref)=>{
                        onSelectSection?.(sec.id);
                        onSelectWidget?.(ref);
                    },
                    onSelectProduct: onSelectProduct,
                    onUpdateSection: patchSection
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1745,
                    columnNumber: 11
                }, this);
            case "RICH_TEXT":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#ffffff",
                        backgroundImage: sec.bgGradient || undefined,
                        color: sec.textColor || "#1e1e1e",
                        borderRadius: radius || "16px"
                    },
                    className: `border border-gray-200 p-6 sm:p-10 ${elev || "shadow-xs"}`,
                    children: [
                        sec.title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                            as: "h2",
                            value: sec.title,
                            editable: isEditorInteractive,
                            onChange: (v)=>patchSection?.({
                                    title: v
                                }),
                            style: hStyle,
                            className: "gb-section-head text-xl sm:text-2xl font-extrabold mb-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1772,
                            columnNumber: 15
                        }, this) : null,
                        isEditorInteractive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            contentEditable: true,
                            suppressContentEditableWarning: true,
                            onClick: (e)=>e.stopPropagation(),
                            onBlur: (e)=>patchSection?.({
                                    htmlContent: e.currentTarget.innerHTML
                                }),
                            dangerouslySetInnerHTML: {
                                __html: sec.htmlContent || "<p>Click here to write your page content...</p>"
                            },
                            className: "gb-rich-html text-sm leading-relaxed outline-none rounded-lg p-2 -m-2 focus:ring-2 focus:ring-[#ff9149]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1782,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "gb-rich-html text-sm leading-relaxed",
                            dangerouslySetInnerHTML: {
                                __html: sec.htmlContent || ""
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1793,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1762,
                    columnNumber: 11
                }, this);
            case "FAQ_ACCORDION":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#ffffff",
                        borderRadius: radius || "18px"
                    },
                    className: `border border-gray-200 p-6 sm:p-8 space-y-4 ${elev || "shadow-xs"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title || "Frequently Asked Questions",
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "text-xl sm:text-2xl font-extrabold text-[#1e1e1e]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1808,
                                    columnNumber: 15
                                }, this),
                                sec.subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "p",
                                    value: sec.subtitle,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            subtitle: v
                                        }),
                                    style: subStyle,
                                    className: "text-xs text-gray-500 mt-1"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1817,
                                    columnNumber: 17
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1807,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "divide-y border rounded-xl overflow-hidden bg-[#FDF6EE]/50",
                            children: (sec.items || []).map((q, idx)=>{
                                const key = `${sec.id}-${idx}`;
                                const open = isEditorInteractive || openFaqKey === key || openFaqKey === null && idx === 0;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: (e)=>{
                                                e.stopPropagation();
                                                setOpenFaqKey(open && openFaqKey === key ? "" : key);
                                            },
                                            className: "w-full flex items-center justify-between gap-3 text-left",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                    as: "span",
                                                    value: q.title,
                                                    editable: isEditorInteractive,
                                                    onChange: (v)=>{
                                                        const next = [
                                                            ...sec.items || []
                                                        ];
                                                        next[idx] = {
                                                            ...q,
                                                            title: v
                                                        };
                                                        patchSection?.({
                                                            items: next
                                                        });
                                                    },
                                                    className: "text-sm font-extrabold text-[#1e1e1e]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1841,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                    className: `w-4 h-4 text-[#ff9149] shrink-0 transition-transform ${open ? "rotate-180" : ""}`
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 1852,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1833,
                                            columnNumber: 21
                                        }, this),
                                        open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            as: "p",
                                            value: q.subtitle,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>{
                                                const next = [
                                                    ...sec.items || []
                                                ];
                                                next[idx] = {
                                                    ...q,
                                                    subtitle: v
                                                };
                                                patchSection?.({
                                                    items: next
                                                });
                                            },
                                            className: "text-xs text-gray-600 leading-relaxed mt-2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1855,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, q.id || idx, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1832,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1827,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1803,
                    columnNumber: 11
                }, this);
            case "VIDEO_SPOTLIGHT":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#ffffff",
                        borderRadius: radius || "20px"
                    },
                    className: `border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-7 aspect-video rounded-xl overflow-hidden bg-black",
                            children: sec.videoUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                src: sec.videoUrl,
                                title: sec.title,
                                className: "w-full h-full",
                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                allowFullScreen: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1882,
                                columnNumber: 17
                            }, this) : null
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1880,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "text-xl font-extrabold text-[var(--title-color)]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1892,
                                    columnNumber: 15
                                }, this),
                                (sec.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "p",
                                    value: sec.subtitle,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            subtitle: v
                                        }),
                                    style: subStyle,
                                    className: "text-sm text-gray-600 leading-relaxed"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1901,
                                    columnNumber: 17
                                }, this),
                                sec.ctaText ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                    href: sec.ctaHref || "/shop",
                                    editable: isEditorInteractive,
                                    className: "inline-block px-5 py-2.5 rounded-xl text-white font-extrabold text-xs",
                                    style: {
                                        backgroundColor: sec.accentColor || settings.primaryColor
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.ctaText,
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    ctaText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1917,
                                            columnNumber: 19
                                        }, this),
                                        " →"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 1911,
                                    columnNumber: 17
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 1891,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 1876,
                    columnNumber: 11
                }, this);
            case "COMBO_DEALS":
                {
                    const combos = sec.productIds && sec.productIds.length > 0 ? resolveFilteredProducts({
                        ...sec,
                        limit: sec.limit || 6
                    }, catalog.comboDeals) : catalog.comboDeals.slice(0, sec.limit || 6);
                    if (!combos.length && !editable) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title || "Special Combo & Bundle Packs",
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1933,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.viewAllHref || "/shop?flag=combo",
                                        editable: isEditorInteractive,
                                        className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.viewAllText || "View all combos →",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    viewAllText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 1946,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1941,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1932,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
                                children: combos.map((combo)=>{
                                    const save = combo.regularPrice && combo.regularPrice > combo.price ? combo.regularPrice - combo.price : 0;
                                    const isComboSel = isEditorInteractive && selectedProductId === combo.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: (e)=>{
                                            if (!isEditorInteractive) return;
                                            e.stopPropagation();
                                            onSelectSection?.(sec.id);
                                            onSelectProduct?.(combo);
                                        },
                                        className: `bg-white border border-[#cccccc] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-[var(--primary-color)] transition-all relative group ${isEditorInteractive ? isComboSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80" : ""}`,
                                        children: [
                                            isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `absolute top-1.5 right-2 z-20 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isComboSel ? "bg-[#0d99ff] text-white" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                                        className: "w-2.5 h-2.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1976,
                                                        columnNumber: 25
                                                    }, this),
                                                    " Edit Combo"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1971,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 flex gap-4 items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative w-28 h-28 rounded-lg overflow-hidden border shrink-0 group/img",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                                                href: `/products/${combo.slug}`,
                                                                editable: isEditorInteractive,
                                                                className: "block w-full h-full",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    src: combo.thumbnail,
                                                                    alt: combo.name,
                                                                    className: "w-full h-full object-cover"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 1982,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1981,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "products",
                                                                label: "Photo",
                                                                compact: true,
                                                                onUploaded: (url)=>onQuickUpdateProduct?.(combo.id, {
                                                                        thumbnail: url
                                                                    })
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1984,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1980,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "min-w-0 flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-[#168755] mb-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 1994,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " Bundle Pack"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1993,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "div",
                                                                value: combo.name,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>onQuickUpdateProduct?.(combo.id, {
                                                                        name: v
                                                                    }),
                                                                className: "font-bold text-sm text-[var(--title-color)] line-clamp-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 1996,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-2 flex items-center gap-2 flex-wrap",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-lg font-extrabold text-[var(--primary-color)]",
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(combo.price)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 2004,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    save > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs bg-[#bfdb38] text-[#111827] font-bold px-2 py-0.5 rounded-full",
                                                                        children: [
                                                                            "Save ",
                                                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(save)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                        lineNumber: 2006,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2003,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 1992,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 1979,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-3 border-t flex gap-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: (e)=>{
                                                        if (editable) {
                                                            e.stopPropagation();
                                                            return;
                                                        }
                                                        addToCart(combo, 1, "0-0");
                                                    },
                                                    className: "flex-1 py-2 rounded-lg text-white text-xs font-bold hover:opacity-95",
                                                    style: {
                                                        backgroundColor: settings.primaryColor
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        value: sec.cardButtonText || "Add Combo to Cart",
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>patchSection?.({
                                                                cardButtonText: v
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2026,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 2014,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2013,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, combo.id, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 1958,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 1953,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 1931,
                        columnNumber: 11
                    }, this);
                }
            case "JUST_FOR_YOU":
                {
                    const jfyItems = sec.productIds && sec.productIds.length > 0 ? resolveFilteredProducts(sec, catalog.justForYou) : catalog.justForYou;
                    if (!jfyItems.length && !editable) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                        as: "h2",
                                        value: sec.title || "Just For You",
                                        editable: isEditorInteractive,
                                        onChange: (v)=>patchSection?.({
                                                title: v
                                            }),
                                        style: hStyle,
                                        className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2050,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SmartLink, {
                                        href: sec.viewAllHref || "/shop",
                                        editable: isEditorInteractive,
                                        className: "text-xs sm:text-sm font-semibold text-[var(--primary-color)] hover:underline pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.viewAllText || "View All Products →",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    viewAllText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2063,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2058,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2049,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4",
                                children: jfyItems.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$ProductCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        product: p,
                                        buttonTextOverride: sec.cardButtonText,
                                        editorInteractive: isEditorInteractive,
                                        isEditorSelected: selectedProductId === p.id,
                                        onEditorSelect: (prod)=>{
                                            onSelectSection?.(sec.id);
                                            onSelectProduct?.(prod);
                                        }
                                    }, p.id, false, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2072,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2070,
                                columnNumber: 13
                            }, this),
                            hasMoreJustForYou && onLoadMoreJustForYou && !editable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-7 text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                    lineNumber: 2087,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2086,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2048,
                        columnNumber: 11
                    }, this);
                }
            case "TESTIMONIALS":
                {
                    const useCustomItems = Array.isArray(sec.items) && sec.items.length > 0;
                    if (!useCustomItems && !catalog.testimonials.length && !editable) return null;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "gb-section-bar flex items-end justify-between",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title || "Customer Testimonials",
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "gb-section-head text-[18px] sm:text-[20px] font-bold text-[var(--title-color)]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2109,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2108,
                                columnNumber: 13
                            }, this),
                            useCustomItems ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-5",
                                children: sec.items.map((it, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-0.5 text-[#f8b400] mb-3",
                                                        children: [
                                                            1,
                                                            2,
                                                            3,
                                                            4,
                                                            5
                                                        ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e)=>{
                                                                    if (!isEditorInteractive) return;
                                                                    e.stopPropagation();
                                                                    const next = [
                                                                        ...sec.items
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        rating: star
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                    className: `w-4 h-4 ${star <= (it.rating || 5) ? "fill-current" : "text-gray-300"}`
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 2141,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, star, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2129,
                                                                columnNumber: 27
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2127,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        as: "p",
                                                        value: it.subtitle,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>{
                                                            const next = [
                                                                ...sec.items
                                                            ];
                                                            next[idx] = {
                                                                ...it,
                                                                subtitle: v
                                                            };
                                                            patchSection?.({
                                                                items: next
                                                            });
                                                        },
                                                        className: "text-[14px] text-[#2a2725] leading-relaxed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2145,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2126,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 mt-4 pt-3 border-t border-gray-100",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                src: it.imageUrl,
                                                                alt: it.title,
                                                                className: "w-full h-full object-cover"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2159,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "avatars",
                                                                label: "",
                                                                compact: true,
                                                                onUploaded: (url)=>{
                                                                    const next = [
                                                                        ...sec.items
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        imageUrl: url
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2160,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2158,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "div",
                                                                value: it.title,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...sec.items
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        title: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: "font-bold text-sm text-[#1e1e1e]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2173,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "div",
                                                                value: it.authorRole || "Verified Buyer",
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>{
                                                                    const next = [
                                                                        ...sec.items
                                                                    ];
                                                                    next[idx] = {
                                                                        ...it,
                                                                        authorRole: v
                                                                    };
                                                                    patchSection?.({
                                                                        items: next
                                                                    });
                                                                },
                                                                className: "text-xs text-gray-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2184,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2172,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2157,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, it.id || idx, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2122,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2120,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-5",
                                children: catalog.testimonials.slice(0, sec.limit || 3).map((t)=>{
                                    const isTestiSel = isEditorInteractive && selectedTestimonialId === t.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: (e)=>{
                                            if (!isEditorInteractive) return;
                                            e.stopPropagation();
                                            onSelectSection?.(sec.id);
                                            onSelectTestimonial?.(t);
                                        },
                                        className: `bg-white border border-[#cccccc] rounded-[16px] p-6 min-h-[210px] flex flex-col justify-between transition ${isEditorInteractive ? isTestiSel ? "ring-2 ring-[#0d99ff]" : "hover:ring-1 hover:ring-[#ff9149]" : ""}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-0.5 text-[#f8b400] mb-3",
                                                        children: [
                                                            1,
                                                            2,
                                                            3,
                                                            4,
                                                            5
                                                        ].map((star)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: (e)=>{
                                                                    if (!isEditorInteractive) return;
                                                                    e.stopPropagation();
                                                                    onQuickUpdateTestimonial?.(t.id, {
                                                                        rating: star
                                                                    });
                                                                },
                                                                className: isEditorInteractive ? "cursor-pointer hover:scale-110" : "cursor-default",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                    className: `w-4 h-4 ${star <= (t.rating || 5) ? "fill-current" : "text-gray-300"}`
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                    lineNumber: 2234,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, star, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2224,
                                                                columnNumber: 29
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2222,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                        as: "p",
                                                        value: t.quote,
                                                        editable: isEditorInteractive,
                                                        onChange: (v)=>onQuickUpdateTestimonial?.(t.id, {
                                                                quote: v
                                                            }),
                                                        className: "text-[14px] text-[#2a2725] leading-relaxed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2238,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2221,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 mt-4 pt-3 border-t border-gray-100",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative w-12 h-12 rounded-full overflow-hidden border shrink-0 group/img",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                src: t.avatar,
                                                                alt: t.authorName,
                                                                className: "w-12 h-12 object-cover"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2248,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ImageUploadOverlay, {
                                                                editable: isEditorInteractive,
                                                                folder: "avatars",
                                                                label: "",
                                                                compact: true,
                                                                onUploaded: (url)=>onQuickUpdateTestimonial?.(t.id, {
                                                                        avatar: url
                                                                    })
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2249,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2247,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "div",
                                                                value: t.authorName,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>onQuickUpdateTestimonial?.(t.id, {
                                                                        authorName: v
                                                                    }),
                                                                className: "font-bold text-sm text-[#1e1e1e]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2258,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                                                as: "div",
                                                                value: t.designation,
                                                                editable: isEditorInteractive,
                                                                onChange: (v)=>onQuickUpdateTestimonial?.(t.id, {
                                                                        designation: v
                                                                    }),
                                                                className: "text-xs text-gray-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                                lineNumber: 2265,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                        lineNumber: 2257,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2246,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, t.id, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2205,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2201,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2107,
                        columnNumber: 11
                    }, this);
                }
            case "CONTACT_CTA":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#1e1e1e",
                        backgroundImage: sec.bgGradient || undefined,
                        color: sec.textColor || "#ffffff",
                        borderRadius: radius || "20px"
                    },
                    className: `p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev || "shadow-md"}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-7 space-y-2.5",
                            children: [
                                sec.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    value: sec.badgeText,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            badgeText: v
                                        }),
                                    className: "inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase text-white",
                                    style: {
                                        backgroundColor: sec.accentColor || settings.primaryColor
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2296,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "text-xl sm:text-3xl font-extrabold"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2304,
                                    columnNumber: 15
                                }, this),
                                sec.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "p",
                                    value: sec.subtitle,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            subtitle: v
                                        }),
                                    style: subStyle,
                                    className: "text-xs sm:text-sm opacity-85"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2313,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-4 pt-2 text-xs opacity-90",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                    className: "w-4 h-4 text-[#ff9149]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 2324,
                                                    columnNumber: 19
                                                }, this),
                                                " ",
                                                settings.address
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2323,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                                    className: "w-4 h-4 text-[#ff9149]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                    lineNumber: 2327,
                                                    columnNumber: 19
                                                }, this),
                                                " ",
                                                settings.hotline
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2326,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2322,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2294,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5 flex flex-wrap lg:justify-end gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: editable ? undefined : `tel:${settings.hotline}`,
                                    onClick: (e)=>editable && e.preventDefault(),
                                    className: "px-5 py-3 rounded-xl bg-white text-[#1e1e1e] font-extrabold text-xs inline-flex items-center gap-2 shadow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"], {
                                            className: "w-4 h-4 text-[#ff9149]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2337,
                                            columnNumber: 17
                                        }, this),
                                        " Call ",
                                        settings.hotline
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2332,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: editable ? undefined : `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    onClick: (e)=>editable && e.preventDefault(),
                                    className: "px-5 py-3 rounded-xl bg-[#25D366] text-white font-extrabold text-xs inline-flex items-center gap-2 shadow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2346,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.ctaText || "WhatsApp Order Desk",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    ctaText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2347,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2339,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2331,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 2285,
                    columnNumber: 11
                }, this);
            case "NEWSLETTER_BANNER":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        backgroundColor: sec.bgColor || "#FFF4EB",
                        backgroundImage: sec.bgGradient || undefined,
                        color: sec.textColor || "#1e1e1e",
                        borderRadius: radius || "20px"
                    },
                    className: `border border-[#ff9149]/25 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${elev}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-7 space-y-2",
                            children: [
                                sec.badgeText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    value: sec.badgeText,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            badgeText: v
                                        }),
                                    className: "inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase text-white",
                                    style: {
                                        backgroundColor: sec.accentColor || settings.primaryColor
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2370,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "h2",
                                    value: sec.title,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            title: v
                                        }),
                                    style: hStyle,
                                    className: "text-xl sm:text-2xl font-extrabold"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2378,
                                    columnNumber: 15
                                }, this),
                                (sec.subtitle || isEditorInteractive) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                    as: "p",
                                    value: sec.subtitle,
                                    editable: isEditorInteractive,
                                    onChange: (v)=>patchSection?.({
                                            subtitle: v
                                        }),
                                    style: subStyle,
                                    className: "text-xs sm:text-sm opacity-80"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2387,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2368,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: (e)=>{
                                e.preventDefault();
                                if (editable) return;
                                if (newsletterValue.trim()) {
                                    showToast("Subscribed to Fresh Harvest VIP Alerts!", "success");
                                    setNewsletterValue("");
                                }
                            },
                            className: "lg:col-span-5 flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: newsletterValue,
                                    onChange: (e)=>setNewsletterValue(e.target.value),
                                    placeholder: "Enter Mobile Number or Email...",
                                    className: "flex-1 px-4 py-3 rounded-xl bg-white border border-gray-300 text-xs focus:outline-none focus:border-[#ff9149]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2408,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    style: {
                                        backgroundColor: sec.accentColor || settings.primaryColor
                                    },
                                    className: "px-5 py-3 rounded-xl text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                            className: "w-3.5 h-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2420,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(InlineText, {
                                            value: sec.ctaText || "Join Free",
                                            editable: isEditorInteractive,
                                            onChange: (v)=>patchSection?.({
                                                    ctaText: v
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2421,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2415,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2397,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 2359,
                    columnNumber: 11
                }, this);
            case "SPACER_DIVIDER":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        height: sec.minHeight || 36
                    },
                    className: "flex items-center",
                    children: (sec.borderWidth ?? 1) > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderTopWidth: `${sec.borderWidth ?? 1}px`,
                            borderColor: sec.borderColor || "#e5e7eb"
                        },
                        className: "w-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2431,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 2429,
                    columnNumber: 11
                }, this);
            case "FREEFORM_CANVAS":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$InlineFreeformCanvas$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    sec: sec,
                    editable: isEditorInteractive && selectedSectionId === sec.id,
                    viewportMode: viewportMode,
                    products: catalog.allProducts.length ? catalog.allProducts : catalog.justForYou,
                    selectedElementId: selectedSectionId === sec.id ? selectedElementId : null,
                    onSelectElement: onSelectElement,
                    onUpdateSection: patchSection
                }, void 0, false, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 2444,
                    columnNumber: 11
                }, this);
            case "DESIGN_FRAME":
                {
                    const frames = catalog.designFrames || [];
                    const matched = sec.frameSlug ? frames.find((f)=>f.slug === sec.frameSlug) : frames[0];
                    if (!matched) {
                        return editable ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 rounded-xl border border-dashed text-center text-xs text-gray-500 bg-white",
                            children: "Select a saved Design Artboard in the right sidebar."
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2460,
                            columnNumber: 13
                        }, this) : null;
                    }
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            borderRadius: radius || "16px"
                        },
                        className: "overflow-hidden shadow-xs",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$design$2f$DesignFrameRenderer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveDesignFrame"], {
                            frame: matched,
                            products: catalog.designProducts || catalog.allProducts
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2467,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2466,
                        columnNumber: 11
                    }, this);
                }
            default:
                return null;
        }
    };
    if (sections.length === 0 && isEditorInteractive) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "gb-container py-16",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-2 border-dashed border-[#ff9149]/60 bg-white rounded-2xl p-12 text-center space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-base font-extrabold text-[#1e1e1e]",
                        children: "This Page Has No Sections Yet"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2481,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-gray-500 max-w-md mx-auto",
                        children: "Click below to add a Hero Banner, Custom Columns Row, Product Grid, Story Section, FAQ, or Freeform Figma Canvas!"
                    }, void 0, false, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2482,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onOpenAddModal?.(0),
                        className: "px-5 py-2.5 rounded-xl bg-[#ff9149] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                lineNumber: 2490,
                                columnNumber: 13
                            }, this),
                            " Add First Section"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                        lineNumber: 2485,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 2480,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
            lineNumber: 2479,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$page$2d$builder$2f$FloatingFormatToolbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                active: isEditorInteractive
            }, void 0, false, {
                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                lineNumber: 2500,
                columnNumber: 7
            }, this),
            sections.map((sec, idx)=>{
                if (!sec.enabled && !isEditorInteractive) return null;
                const responsiveHideClass = !editable ? `${sec.hideOnMobile ? "hidden md:block" : ""} ${sec.hideOnTablet ? "md:hidden lg:block" : ""} ${sec.hideOnDesktop ? "lg:hidden" : ""}` : "";
                const padTop = sec.paddingTop ?? sec.paddingY ?? 16;
                const padBottom = sec.paddingBottom ?? sec.paddingY ?? 16;
                const widthCls = sec.containerWidth === "full" ? "w-full px-2 sm:px-4" : sec.containerWidth === "narrow" ? "gb-container max-w-4xl" : "gb-container";
                const isSelected = isEditorInteractive && selectedSectionId === sec.id;
                const body = renderSectionContent(sec);
                if (!body && !isEditorInteractive) return null;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    id: sec.anchorId || undefined,
                    style: {
                        paddingTop: padTop,
                        paddingBottom: padBottom,
                        marginTop: sec.marginTop || undefined,
                        marginBottom: sec.marginBottom || undefined,
                        fontFamily: sec.fontFamily || undefined,
                        borderTop: sec.borderWidth && sec.type !== "SPACER_DIVIDER" ? `${sec.borderWidth}px solid ${sec.borderColor || "#e5e7eb"}` : undefined
                    },
                    onClick: (e)=>{
                        if (!isEditorInteractive) return;
                        e.stopPropagation();
                        onSelectSection?.(sec.id);
                        onSelectProduct?.(null);
                        onSelectCategory?.(null);
                        onSelectBrand?.(null);
                        onSelectTestimonial?.(null);
                    },
                    className: `${responsiveHideClass} ${sec.customClass || ""} relative transition group/sec ${isEditorInteractive ? "cursor-pointer" : ""} ${!sec.enabled && isEditorInteractive ? "opacity-45 grayscale" : ""}`,
                    children: [
                        isEditorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `pointer-events-none absolute inset-x-2 inset-y-1 rounded-2xl border-2 transition z-20 ${isSelected ? "border-[#0d99ff] ring-2 ring-[#0d99ff]/20" : "border-transparent group-hover/sec:border-[#ff9149]/75"}`
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2550,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: (e)=>e.stopPropagation(),
                                    className: `absolute top-2 left-6 z-30 flex items-center gap-1 bg-[#1e1e1e] text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow-lg transition ${isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#ff9149] font-extrabold mr-1",
                                            children: sec.title || sec.type
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2565,
                                            columnNumber: 19
                                        }, this),
                                        !sec.enabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-200 text-[9px]",
                                            children: "HIDDEN"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2566,
                                            columnNumber: 36
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: "Move Section Up",
                                            onClick: ()=>onMoveSection?.(idx, -1),
                                            className: "p-1 rounded hover:bg-white/15",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2573,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2567,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: "Move Section Down",
                                            onClick: ()=>onMoveSection?.(idx, 1),
                                            className: "p-1 rounded hover:bg-white/15",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDown$3e$__["ArrowDown"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2581,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2575,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: "Duplicate Section",
                                            onClick: ()=>onDuplicateSection?.(idx),
                                            className: "p-1 rounded hover:bg-white/15",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2589,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2583,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: sec.enabled ? "Hide Section" : "Show Section",
                                            onClick: ()=>onUpdateSection?.(sec.id, {
                                                    enabled: !sec.enabled
                                                }),
                                            className: "p-1 rounded hover:bg-white/15",
                                            children: sec.enabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2597,
                                                columnNumber: 36
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                                className: "w-3.5 h-3.5 text-amber-300"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2597,
                                                columnNumber: 70
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2591,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            title: "Remove Section",
                                            onClick: ()=>onDeleteSection?.(idx),
                                            className: "p-1 rounded hover:bg-rose-500/30 text-rose-300",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2605,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                            lineNumber: 2599,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2559,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: (e)=>e.stopPropagation(),
                                    className: `absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 transition ${isSelected ? "opacity-100" : "opacity-0 group-hover/sec:opacity-100"}`,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>onOpenAddModal?.(idx + 1),
                                        className: "px-3 py-1 rounded-full bg-[#ff9149] hover:bg-[#e6762e] text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "w-3.5 h-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                                lineNumber: 2621,
                                                columnNumber: 21
                                            }, this),
                                            " Add Section Here"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                        lineNumber: 2616,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                                    lineNumber: 2610,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2549,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: widthCls,
                            children: body
                        }, void 0, false, {
                            fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                            lineNumber: 2627,
                            columnNumber: 13
                        }, this)
                    ]
                }, sec.id, true, {
                    fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
                    lineNumber: 2523,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/page-builder/StorefrontPageRenderer.tsx",
        lineNumber: 2498,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/page-builder/blockCatalog.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/design.ts [app-ssr] (ecmascript)");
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
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
                        fontFamily: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FONT_STACKS"][0].value,
                        visible: true
                    },
                    {
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$design$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["newElementId"])(),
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
}),"[project]/src/components/storefront/CountdownTimer.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CountdownTimer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function CountdownTimer({ endsAt, compact = false }) {
    const [left, setLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        d: 0,
        h: 0,
        m: 0,
        s: 0,
        expired: false
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const target = endsAt ? new Date(endsAt).getTime() : Date.now() + 3 * 24 * 3600 * 1000;
        const tick = ()=>{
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
            const d = Math.floor(diff / (24 * 3600 * 1000));
            const h = Math.floor(diff % (24 * 3600 * 1000) / (3600 * 1000));
            const m = Math.floor(diff % (3600 * 1000) / (60 * 1000));
            const s = Math.floor(diff % (60 * 1000) / 1000);
            setLeft({
                d,
                h,
                m,
                s,
                expired: false
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return ()=>clearInterval(id);
    }, [
        endsAt
    ]);
    if (left.expired) return null;
    const pad = (n)=>String(n).padStart(2, "0");
    if (compact) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-flex items-center gap-1 text-xs font-bold text-[#ff1818] bg-[#fff0f0] px-2 py-1 rounded",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        pad(left.d),
                        "d"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                ":",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        pad(left.h),
                        "h"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                    lineNumber: 39,
                    columnNumber: 37
                }, this),
                ":",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        pad(left.m),
                        "m"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                    lineNumber: 39,
                    columnNumber: 65
                }, this),
                ":",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: [
                        pad(left.s),
                        "s"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                    lineNumber: 39,
                    columnNumber: 93
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "inline-flex items-center gap-2",
        children: [
            {
                label: "Days",
                val: pad(left.d)
            },
            {
                label: "Hrs",
                val: pad(left.h)
            },
            {
                label: "Min",
                val: pad(left.m)
            },
            {
                label: "Sec",
                val: pad(left.s)
            }
        ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#1e1e1e] text-white rounded-md px-2.5 py-1.5 min-w-[48px] text-center shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-base font-extrabold leading-none text-[#ff9149]",
                        children: b.val
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] uppercase tracking-wider text-gray-300 mt-0.5",
                        children: b.label
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                ]
            }, b.label, true, {
                fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
                lineNumber: 52,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/storefront/CountdownTimer.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/storefront/ProductCard.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-ssr] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/CountdownTimer.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
function ProductCard({ product, buttonTextOverride, cardStyleOverride, editorInteractive = false, isEditorSelected = false, onEditorSelect }) {
    const { settings, addToCart, updateCartQty, getCartQtyForProduct, wishlistIds, toggleWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const [selectedColorIdx, setSelectedColorIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showDiscountBadge, setShowDiscountBadge] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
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
    let flagLabel = "";
    if (product.isPreOrder) flagLabel = "Pre-Order";
    else if (product.isCombo) flagLabel = "Combo Deal";
    else if (product.isFlashSale) flagLabel = "Flash Sale";
    else if (product.isBestSelling) flagLabel = "Best Selling";
    else if (product.isNewArrival) flagLabel = "New Arrival";
    else if (product.isOffered) flagLabel = "Offered Items";
    // Alternating discount/flag badge (2500ms interval)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!flagLabel || discountPct <= 0) return;
        const t = setInterval(()=>setShowDiscountBadge((v)=>!v), 2500);
        return ()=>clearInterval(t);
    }, [
        flagLabel,
        discountPct
    ]);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClickCapture: (e)=>{
            if (!editorInteractive) return;
            e.preventDefault();
            e.stopPropagation();
            onEditorSelect?.(product);
        },
        className: `${cardVariantClass} flex flex-col justify-between h-full group relative ${editorInteractive ? `cursor-pointer ${isEditorSelected ? "ring-2 ring-[#0d99ff] border-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80"}` : ""}`,
        children: [
            editorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isEditorSelected ? "bg-[#0d99ff] text-white opacity-100" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                        className: "w-2.5 h-2.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this),
                    " ",
                    isEditorSelected ? "Editing Product" : "Edit Product"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 103,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative aspect-square bg-[#FDF6EE] overflow-hidden rounded-xl border border-[#f2e8dc]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/products/${product.slug}`,
                        className: "block w-full h-full",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: displayImage,
                            alt: product.name,
                            loading: "lazy",
                            className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    flagLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `absolute top-2 left-2 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full transition-colors shadow-xs tracking-wide ${discountPct > 0 && showDiscountBadge ? "gb-flag-discount" : "gb-flag-label"}`,
                        children: discountPct > 0 && showDiscountBadge ? `${discountPct}% OFF` : flagLabel
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this) : null,
                    discountPct > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute top-2 right-2 text-[10px] font-extrabold bg-white/95 text-[#b84e0a] border border-[#FFD9BD] px-2 py-0.5 rounded-full shadow-xs",
                        children: [
                            "-",
                            discountPct,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>toggleWishlist(product.id),
                        "aria-label": "Toggle wishlist",
                        className: `absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${isWishlisted ? "bg-[#ff3f33] text-white scale-105" : "bg-white/95 text-[#5a5550] hover:bg-[#1e1e1e] hover:text-[#ff9149]"}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                            className: "w-3.5 h-3.5",
                            fill: isWishlisted ? "currentColor" : "none"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    product.isFlashSale && product.flashSaleEndsAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "gb-card-countdown absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full shadow-xs",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$CountdownTimer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            endsAt: product.flashSaleEndsAt,
                            compact: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 159,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 158,
                        columnNumber: 11
                    }, this) : null,
                    displayStock <= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-[#1e1e1e]/55 backdrop-blur-[1px] flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "bg-white text-[#1e1e1e] font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wide shadow",
                            children: "Out of Stock"
                        }, void 0, false, {
                            fileName: "[project]/src/components/storefront/ProductCard.tsx",
                            lineNumber: 165,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 164,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-3.5 flex flex-col flex-1 justify-between gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/products/${product.slug}`,
                                className: "block text-[14px] sm:text-[15px] font-bold text-[#1e1e1e] leading-[1.35] line-clamp-2 min-h-[40px] hover:text-[#b84e0a] transition-colors",
                                children: product.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this),
                            variants.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 flex items-center gap-1.5 flex-wrap",
                                children: variants.slice(0, 4).map((v, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        title: [
                                            v.colorName,
                                            v.sizeName
                                        ].filter(Boolean).join(" - "),
                                        onClick: ()=>setSelectedColorIdx(idx),
                                        className: `text-[10.5px] px-2 py-0.5 rounded-full border font-bold transition-all inline-flex items-center gap-1 ${idx === selectedColorIdx ? "border-[#ff9149] bg-[#FFF4EB] text-[#b84e0a]" : "border-[#e8ddd2] text-[#5a5550] hover:border-[#ff9149]"}`,
                                        children: [
                                            v.colorHex ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2.5 h-2.5 rounded-full border border-black/15 inline-block shrink-0",
                                                style: {
                                                    backgroundColor: v.colorHex
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                                lineNumber: 198,
                                                columnNumber: 21
                                            }, this) : null,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: v.sizeName || v.colorName || `#${idx + 1}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                                lineNumber: 203,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, v.id, true, {
                                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                        lineNumber: 186,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 flex items-baseline gap-2 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[17px] font-extrabold text-[#1e1e1e]",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(displayPrice)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                        lineNumber: 210,
                                        columnNumber: 13
                                    }, this),
                                    hasDiscount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[12.5px] text-[#8c8279] line-through",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(displayRegular)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                        lineNumber: 214,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 209,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    displayStock <= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: true,
                        className: "w-full h-[38px] sm:h-[42px] text-xs font-bold rounded-xl border border-[#e8ddd2] bg-[#f7efe6] text-[#8c8279] cursor-not-allowed",
                        children: "Currently Sold Out"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this) : qtyInCart > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>updateCartQty(cartKey, qtyInCart - 1),
                                className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                                "aria-label": "Decrease quantity",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                    lineNumber: 238,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 232,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[14px] font-extrabold text-[#1e1e1e] select-none",
                                children: qtyInCart
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 240,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>updateCartQty(cartKey, qtyInCart + 1),
                                className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                                "aria-label": "Increase quantity",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                    lineNumber: 247,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 241,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>addToCart(productToCart, 1, variantKey, variantLabel),
                        className: "w-full h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] text-white hover:bg-[var(--primary-color)] hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                className: "w-3.5 h-3.5 hidden sm:inline"
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 256,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: ctaLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                                lineNumber: 257,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/ProductCard.tsx",
                        lineNumber: 251,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/ProductCard.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/storefront/ProductCard.tsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/storefront/TopSellingCard.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TopSellingCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.1_@types+node@22._e65421afdea17881d84d3e4f0b8db435/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/pencil.js [app-ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@0.511.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-ssr] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/api.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/formatters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/storefront/SafeImage.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function TopSellingCard({ product, buttonTextOverride, editorInteractive = false, isEditorSelected = false, onEditorSelect }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { settings, addToCart, updateCartQty, getCartQtyForProduct } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"])();
    const qtyInCart = getCartQtyForProduct(product.id, "0-0");
    const cartKey = `${product.id}-0-0`;
    const hasDiscount = Boolean(product.regularPrice && product.regularPrice > product.price);
    const saveAmount = hasDiscount ? Math.round(product.regularPrice - product.price) : 0;
    const handleBuyNow = ()=>{
        if (qtyInCart === 0) {
            const ok = addToCart(product, 1, "0-0");
            if (!ok) return;
        }
        router.push("/checkout");
    };
    const ctaLabel = buttonTextOverride || settings.addToCartText || "Add To Cart";
    const buyNowLabel = settings.buyNowText || "Buy now";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClickCapture: (e)=>{
            if (!editorInteractive) return;
            e.preventDefault();
            e.stopPropagation();
            onEditorSelect?.(product);
        },
        className: `gb-tp-card flex flex-col sm:flex-row items-stretch sm:items-center gap-0 sm:gap-6 group ${editorInteractive ? `cursor-pointer ${isEditorSelected ? "ring-2 ring-[#0d99ff] border-[#0d99ff]" : "hover:ring-2 hover:ring-[#ff9149]/80"}` : ""}`,
        children: [
            editorInteractive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `absolute top-1.5 left-2 z-30 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1 shadow transition ${isEditorSelected ? "bg-[#0d99ff] text-white opacity-100" : "bg-[#1e1e1e]/90 text-white opacity-0 group-hover:opacity-100"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                        className: "w-2.5 h-2.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    " ",
                    isEditorSelected ? "Editing Product" : "Click to Edit Product"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 64,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-[#1e1e1e] text-[#ff9149] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm tracking-wide",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                        className: "w-3.5 h-3.5 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    "Signature Bestseller"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/products/${product.slug}`,
                className: "block w-full sm:w-[235px] xl:w-[270px] sm:min-w-[235px] xl:min-w-[270px] aspect-square bg-[#FDF6EE] overflow-hidden shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$storefront$2f$SafeImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    src: product.thumbnail,
                    alt: product.name,
                    loading: "lazy",
                    className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                }, void 0, false, {
                    fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 p-4 sm:py-5 sm:pr-5 sm:pl-0 flex flex-col justify-between min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/products/${product.slug}`,
                                className: "block font-display text-[17px] sm:text-[20px] font-bold text-[#1e1e1e] leading-[1.3] line-clamp-2 hover:text-[#b84e0a] transition-colors pr-24 sm:pr-0 mt-1 sm:mt-4",
                                children: product.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex items-center gap-2.5 flex-wrap",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[19px] sm:text-[21px] font-extrabold text-[#1e1e1e]",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(product.price)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 104,
                                        columnNumber: 13
                                    }, this),
                                    hasDiscount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[14px] sm:text-[15px] font-medium text-[#8c8279] line-through",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(product.regularPrice)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this) : null,
                                    saveAmount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bg-[#FFF4EB] text-[#b84e0a] border border-[#FFD9BD] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full",
                                        children: [
                                            "Save ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$formatters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatTaka"])(saveAmount)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 sm:mt-7 grid grid-cols-2 gap-2.5",
                        children: [
                            qtyInCart > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[38px] sm:h-[42px] flex items-center justify-between rounded-xl overflow-hidden border-2 border-[#ff9149] bg-[#FFF4EB]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>updateCartQty(cartKey, qtyInCart - 1),
                                        className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                            lineNumber: 129,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 124,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-extrabold text-[#1e1e1e]",
                                        children: qtyInCart
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>updateCartQty(cartKey, qtyInCart + 1),
                                        className: "w-[38px] sm:w-[42px] h-full bg-[#1e1e1e] hover:bg-[#ff9149] text-white hover:text-[#1e1e1e] flex items-center justify-center transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                            lineNumber: 137,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                lineNumber: 123,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>addToCart(product, 1, "0-0"),
                                disabled: product.stock <= 0,
                                className: "h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold border border-[#e8ddd2] bg-[#FDF6EE] text-[#1e1e1e] hover:border-[#ff9149] hover:bg-[#FFF4EB] hover:text-[#b84e0a] transition-colors flex items-center justify-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                        className: "w-4 h-4 hidden sm:inline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: ctaLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                lineNumber: 141,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleBuyNow,
                                disabled: product.stock <= 0,
                                className: "h-[38px] sm:h-[42px] px-3 rounded-xl text-[12.5px] sm:text-[13.5px] font-bold bg-[#1e1e1e] hover:bg-[var(--primary-color)] text-white hover:text-[#1e1e1e] transition-all flex items-center justify-center gap-1.5 shadow-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$511$2e$0_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                        className: "w-4 h-4 hidden sm:inline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$1_$40$types$2b$node$40$22$2e$_e65421afdea17881d84d3e4f0b8db435$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: buyNowLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/storefront/TopSellingCard.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/design.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
})];})()

//# sourceMappingURL=src_1lmpi6c5noyrb._.js.map