import { Suspense } from "react";
import { redirect } from "next/navigation";
import { sanitizeLegacyUrl } from "@/lib/brand";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return [{ slug: "adi-swad" }];
}

async function BrandRedirector({ params }: PageProps): Promise<React.ReactNode> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug || "").toLowerCase();
  const target = sanitizeLegacyUrl(`/brand/${slug}`);

  if (target !== `/brand/${slug}`) {
    redirect(target);
  }
  redirect("/collections/all");
  return null;
}

/**
 * Adi Swad is a single heritage brand with zero sub-brands.
 * Any legacy `/brand/*` links redirect cleanly to the corresponding Adi Swad collection.
 */
export default function BrandPage({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <BrandRedirector params={params} />
    </Suspense>
  );
}
