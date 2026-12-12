import { CollectionGridSkeleton } from "@/components/storefront/StorefrontSkeletons";

/**
 * Right-column-only skeleton so the persistent Collection Sidebar & Sort Toolbar
 * in `collections/layout.tsx` remain rock-solid during cold dynamic streaming.
 */
export default function CollectionDataLoading() {
  return <CollectionGridSkeleton />;
}
