"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/formatters";

export default function FloatingSupportDock() {
  const { settings } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-20 lg:bottom-6 z-30 flex flex-col items-end gap-2.5">
      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-full text-white shadow-lg flex items-center justify-center hover:opacity-90"
          style={{ backgroundColor: "var(--primary-color)" }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      ) : null}
      {settings.hotline ? (
        <a
          href={`tel:${settings.hotline}`}
          title={`Call ${settings.hotline}`}
          aria-label={`Call ${settings.hotline}`}
          className="w-11 h-11 rounded-full bg-[#03E78B] shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform"
        >
          <Phone className="w-5 h-5" />
        </a>
      ) : null}
      {settings.whatsapp ? (
        <a
          href={buildWhatsAppUrl(settings.whatsapp)}
          target="_blank"
          rel="noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#49E670] shadow-lg flex items-center justify-center hover:scale-105 transition-transform p-2.5"
        >
          <img src="/media/ui/whatsapp.svg" alt="WhatsApp" className="w-full h-full object-contain" />
        </a>
      ) : null}
    </div>
  );
}
