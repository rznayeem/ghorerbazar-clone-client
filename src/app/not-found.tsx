import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="text-6xl font-extrabold text-[#ff9149]">404</div>
      <h1 className="text-2xl font-extrabold text-[#1e1e1e] mt-3">Page Not Found</h1>
      <p className="text-sm text-[#5a5550] max-w-md mt-2">
        The product, collection, or page you are looking for could not be found on Adi Swad.
      </p>
      <div className="flex items-center gap-3 mt-6">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-lg bg-[#ff9149] text-white text-sm font-extrabold hover:bg-[#e6762e] transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="px-6 py-2.5 rounded-lg border border-[#e8ddd2] bg-white text-[#1e1e1e] text-sm font-bold hover:border-[#ff9149] transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
