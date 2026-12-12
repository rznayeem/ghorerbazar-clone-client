"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import type { FallbackFaqItem } from "@/data/fallback-storefront";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqClientProps {
  faqs: FallbackFaqItem[];
}

export default function FaqClient({ faqs }: FaqClientProps) {
  const defaultOpen = faqs[0] ? String(faqs[0].id) : undefined;

  return (
    <div className="gb-container py-10 max-w-3xl">
      <div className="text-center mb-8">
        <HelpCircle className="w-10 h-10 text-[var(--primary-color)] mx-auto mb-2" />
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1e1e1e]">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-[#5a5550] mt-1">
          Everything you need to know about Adi Swad products, lab-tested purity, delivery &amp; returns.
        </p>
      </div>

      <Accordion type="single" collapsible defaultValue={defaultOpen} className="space-y-3">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={String(faq.id)}>
            <AccordionTrigger>
              <div className="text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#b84e0a] block mb-0.5">
                  {faq.category}
                </span>
                <span>{faq.question}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
