"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { apiRequest } from "@/lib/api";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export default function FaqPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [openId, setOpenId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<{ success: boolean; faqs: FaqItem[] }>("/api/cms/faqs")
      .then((res) => {
        setFaqs(res.faqs || []);
        if (res.faqs?.[0]) setOpenId(res.faqs[0].id);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="gb-container py-8 max-w-3xl">
      <div className="text-center mb-8">
        <HelpCircle className="w-10 h-10 text-[var(--primary-color)] mx-auto mb-2" />
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222831]">Frequently Asked Questions</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Everything you need to know about GhorerBazar products, delivery &amp; returns.
        </p>
      </div>

      {loading ? (
        <div className="text-center text-sm text-gray-500">Loading FAQs...</div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => {
            const open = openId === faq.id;
            return (
              <div key={faq.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[var(--primary-color)] block">
                      {faq.category}
                    </span>
                    <span className="font-bold text-sm text-[#222831]">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {open ? (
                  <div className="px-5 pb-4 pt-1 text-sm text-gray-600 border-t border-gray-100 leading-relaxed">
                    {faq.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
