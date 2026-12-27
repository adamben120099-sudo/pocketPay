"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Transfer } from "@/types/remittance";
import { loadTransfers } from "@/lib/storage";
import { Card } from "./ui/Card";
import { StatusBadge } from "./StatusBadge";

interface HomeActivityProps {
  initialTransfers: Transfer[];
}

export function HomeActivity({ initialTransfers }: HomeActivityProps) {
  const [transfers, setTransfers] = useState<Transfer[]>(initialTransfers);

  useEffect(() => {
    setTransfers(loadTransfers());
  }, []);

  const totalUsd = transfers.reduce((sum, item) => sum + item.amountUsd, 0);

  return (
    <Card ariaLabelledBy="summary-heading">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h2 id="summary-heading" className="text-xl font-semibold text-slate-900">
            Recent Activity
          </h2>
          <p className="text-sm text-slate-600">
            {transfers.length} transfers &bull; Total Sent: ${totalUsd.toFixed(2)} USD
          </p>
        </div>

        <Link href="/transfers" className="text-sm font-medium text-teal-700 hover:underline">
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm" aria-label="Recent Transfers Summary">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Recipient</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Sent</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Payout</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Status</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {transfers.slice(0, 5).map((transfer) => (
              <tr key={transfer.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-900">
                  {transfer.recipient}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-700">
                  ${transfer.amountUsd.toFixed(2)} USD
                </td>
                <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-900">
                  {transfer.payoutEtb.toFixed(2)} ETB
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <StatusBadge status={transfer.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <Link
                    href={`/transfers/${transfer.id}`}
                    className="font-medium text-teal-700 hover:text-teal-900 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
