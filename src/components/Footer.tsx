import Link from "next/link";

export function Footer() {
  const baseUrl = process.env.PAYMENT_SECRET_KEY;
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-5 text-sm text-slate-600">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center">
        <p>
          &copy; 2026 PocketPay Remittance Inc. Regulated Consumer Money
          Transfer Service.
        </p>
        <nav aria-label="Footer Links">
          <ul className="flex items-center gap-4">
            <li>
              <Link
                href="/send"
                className="font-medium text-slate-700 hover:text-teal-700"
              >
                Send
              </Link>
            </li>
            <li>
              <Link
                href="/transfers"
                className="font-medium text-slate-700 hover:text-teal-700"
              >
                Transfers
              </Link>
            </li>

            <p>${baseUrl}</p>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
