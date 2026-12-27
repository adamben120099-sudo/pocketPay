export default function Loading() {
  return (
    <section
      aria-label="Loading content"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
      <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-100" />
      <div className="mt-6 h-32 w-full animate-pulse rounded-lg bg-slate-100" />
    </section>
  );
}
