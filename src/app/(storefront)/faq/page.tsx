import React from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getFaqs } from "@/lib/data/storefront";
import { CACHE_TAGS } from "@/lib/cache-tags";
import FaqClient from "@/components/faq/FaqClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Adi Swad organic food purity, lab testing, Cash on Delivery, shipping times & 7-Day Happy Return.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  "use cache";
  cacheLife("staticContent");
  cacheTag(CACHE_TAGS.faqs);

  const faqs = await getFaqs();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqClient faqs={faqs} />
    </>
  );
}
