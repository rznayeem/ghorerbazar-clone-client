import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="text-6xl font-extrabold text-[#f48721]">404</div>
      <h1 className="text-2xl font-extrabold text-[#222831] mt-3">Page Not Found</h1>
      <p className="text-sm text-gray-500 max-w-md mt-2">
        The product, collection, or page you are looking for could not be found on GhorerBazar.
      </p>
      <div className="flex items-center gap-3 mt-6">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-lg bg-[#f48721] text-white text-sm font-extrabold hover:opacity-95"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="px-6 py-2.5 rounded-lg border border-gray-300 bg-white text-[#222831] text-sm font-bold hover:bg-gray-50"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
