import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Page or Transfer Not Found</h2>
      <p className="mt-2 text-sm text-slate-600">
        The page or remittance receipt you requested could not be found.
      </p>
      <p className="mt-4">
        <Link href="/transfers" className="text-sm font-medium text-teal-700 hover:underline">
          &larr; Back to All Transfers
        </Link>
      </p>
    </section>
  );
}
