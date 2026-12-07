"use client";

import React, { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

interface BarcodeSvgProps {
  value: string;
  format?: "CODE128" | "EAN13" | "CODE39" | string;
  height?: number;
  width?: number;
  fontSize?: number;
  displayValue?: boolean;
  lineColor?: string;
  background?: string;
  className?: string;
}

export default function BarcodeSvg({
  value,
  format = "CODE128",
  height = 36,
  width = 1.4,
  fontSize = 10,
  displayValue = true,
  lineColor = "#000000",
  background = "transparent",
  className = "",
}: BarcodeSvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || !value) return;
    const clean = value.trim();
    const useFormat =
      format === "EAN13" && /^\d{12,13}$/.test(clean)
        ? "EAN13"
        : format === "CODE39"
          ? "CODE39"
          : "CODE128";
    try {
      JsBarcode(svgRef.current, clean, {
        format: useFormat,
        height,
        width,
        fontSize,
        displayValue,
        margin: 2,
        lineColor,
        background,
      });
    } catch {
      try {
        JsBarcode(svgRef.current, clean, {
          format: "CODE128",
          height,
          width,
          fontSize,
          displayValue,
          margin: 2,
          lineColor,
          background,
        });
      } catch {
        // ignore unrenderable value
      }
    }
  }, [value, format, height, width, fontSize, displayValue, lineColor, background]);

  return <svg ref={svgRef} className={className} />;
}
