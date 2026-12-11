"use client";

import React, { useEffect, useState } from "react";

interface CountdownTimerProps {
  endsAt?: string | null;
  compact?: boolean;
}

export default function CountdownTimer({ endsAt, compact = false }: CountdownTimerProps) {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0, expired: false });

  useEffect(() => {
    const target = endsAt ? new Date(endsAt).getTime() : Date.now() + 3 * 24 * 3600 * 1000;
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      if (diff === 0) {
        setLeft({ d: 0, h: 0, m: 0, s: 0, expired: true });
        return;
      }
      const d = Math.floor(diff / (24 * 3600 * 1000));
      const h = Math.floor((diff % (24 * 3600 * 1000)) / (3600 * 1000));
      const m = Math.floor((diff % (3600 * 1000)) / (60 * 1000));
      const s = Math.floor((diff % (60 * 1000)) / 1000);
      setLeft({ d, h, m, s, expired: false });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  if (left.expired) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1 text-xs font-bold text-[#ff1818] bg-[#fff0f0] px-2 py-1 rounded">
        <span>{pad(left.d)}d</span>:<span>{pad(left.h)}h</span>:<span>{pad(left.m)}m</span>:<span>{pad(left.s)}s</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2">
      {[
        { label: "Days", val: pad(left.d) },
        { label: "Hrs", val: pad(left.h) },
        { label: "Min", val: pad(left.m) },
        { label: "Sec", val: pad(left.s) },
      ].map((b) => (
        <div
          key={b.label}
          className="bg-[#1e1e1e] text-white rounded-md px-2.5 py-1.5 min-w-[48px] text-center shadow-sm"
        >
          <div className="text-base font-extrabold leading-none text-[#ff9149]">{b.val}</div>
          <div className="text-[10px] uppercase tracking-wider text-gray-300 mt-0.5">{b.label}</div>
        </div>
      ))}
    </div>
  );
}
