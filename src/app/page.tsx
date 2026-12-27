import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { HomeActivity } from "@/components/HomeActivity";
import { INITIAL_TRANSFERS, USD_TO_ETB_RATE } from "@/data/transfers";

export default function HomePage() {
  return (
    <>
      <Card ariaLabelledBy="overview-heading">
        <h2 id="overview-heading" className="text-xl font-semibold text-slate-900">
          Send Money to Ethiopia
        </h2>
        <p className="mt-1 mb-5 text-sm text-slate-600">
          Today&apos;s Exchange Rate:{" "}
          <strong className="text-teal-800">1 USD = {USD_TO_ETB_RATE.toFixed(2)} ETB</strong>
        </p>

        <Link
          href="/send"
          className="block w-full rounded-lg bg-teal-700 px-5 py-3 text-center text-base font-semibold text-white transition hover:bg-teal-800"
        >
          Start a Remittance
        </Link>
      </Card>

      <HomeActivity initialTransfers={INITIAL_TRANSFERS} />
    </>
  );
}
