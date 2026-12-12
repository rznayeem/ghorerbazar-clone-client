import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS, inferTagsFromApiPath } from "@/lib/cache-tags";

/**
 * On-demand webhook revalidation endpoint for external systems / backend hooks.
 * Uses Next.js 16 two-argument `revalidateTag(tag, profile)` signature.
 *
 * POST /api/revalidate
 * Headers: { "x-revalidate-secret": process.env.REVALIDATE_SECRET }
 * Body: { tags?: string[], paths?: string[], apiPath?: string, all?: boolean, immediate?: boolean }
 */
export async function POST(request: NextRequest) {
  const configuredSecret = process.env.REVALIDATE_SECRET;
  const providedSecret =
    request.headers.get("x-revalidate-secret") ||
    request.nextUrl.searchParams.get("secret");

  if (configuredSecret && providedSecret !== configuredSecret) {
    return NextResponse.json({ success: false, message: "Invalid revalidation secret" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    tags?: string[];
    paths?: string[];
    apiPath?: string;
    all?: boolean;
    immediate?: boolean;
  };

  const tagSet = new Set<string>(Array.isArray(body.tags) ? body.tags : []);
  if (body.apiPath) {
    for (const t of inferTagsFromApiPath(body.apiPath)) tagSet.add(t);
  }
  if (body.all) {
    tagSet.add(CACHE_TAGS.bootstrap);
    tagSet.add(CACHE_TAGS.settings);
    tagSet.add(CACHE_TAGS.home);
    tagSet.add(CACHE_TAGS.products);
    tagSet.add(CACHE_TAGS.categories);
    tagSet.add(CACHE_TAGS.brands);
    tagSet.add(CACHE_TAGS.banners);
    tagSet.add(CACHE_TAGS.cms);
    tagSet.add(CACHE_TAGS.faqs);
    tagSet.add(CACHE_TAGS.campaigns);
    tagSet.add(CACHE_TAGS.designFrames);
    tagSet.add(CACHE_TAGS.sitemap);
  }

  const profile = body.immediate ? { expire: 0 } : "max";
  const tags = Array.from(tagSet);
  for (const tag of tags) {
    revalidateTag(tag, profile);
  }

  const paths = Array.isArray(body.paths) ? body.paths : [];
  for (const p of paths) {
    revalidatePath(p);
  }

  return NextResponse.json({
    success: true,
    revalidated: true,
    mode: body.immediate ? "immediate" : "stale-while-revalidate",
    tags,
    paths,
  });
}
