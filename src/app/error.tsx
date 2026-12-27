"use client";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="rounded-xl border border-red-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-red-700">Something went wrong</h2>
      <p className="mt-2 text-sm text-slate-600">
        {error.message || "An unexpected error occurred while loading PocketPay."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
      >
        Try Again
      </button>
    </section>
  );
}
