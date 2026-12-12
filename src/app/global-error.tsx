"use client";

import React, { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("[Adi Swad Global Error]", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Adi Swad (আদি স্বাদ) — Temporary Error</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fdf6ee",
          color: "#1e1e1e",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "420px",
            width: "100%",
            backgroundColor: "#ffffff",
            border: "1px solid #e8ddd2",
            borderRadius: "16px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#ff9149",
            }}
          >
            Adi Swad • আদি স্বাদ
          </p>
          <h1 style={{ margin: "0 0 12px", fontSize: "22px" }}>Something went wrong</h1>
          <p style={{ margin: "0 0 24px", fontSize: "14px", color: "#5a5550" }}>
            An unexpected error occurred. Click below to reload safely.
          </p>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                backgroundColor: "#1e1e1e",
                color: "#ffffff",
                border: "none",
                borderRadius: "10px",
                padding: "10px 20px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
            <a
              href="/"
              style={{
                backgroundColor: "#fff4eb",
                color: "#b84e0a",
                border: "1px solid #ffd9bd",
                borderRadius: "10px",
                padding: "10px 20px",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Go Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
