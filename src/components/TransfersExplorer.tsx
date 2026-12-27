"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DeliveryMethod, FilterOption, Transfer } from "@/types/remittance";
import { loadTransfers } from "@/lib/storage";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { StatusBadge } from "./StatusBadge";

interface TransfersExplorerProps {
  initialTransfers: Transfer[];
}

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  bank_deposit: "Bank Deposit",
  mobile_wallet: "Mobile Wallet",
  cash_pickup: "Cash Pickup",
};

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All" },
  { value: "bank_deposit", label: "Bank Deposit" },
  { value: "mobile_wallet", label: "Mobile Wallet" },
  { value: "cash_pickup", label: "Cash Pickup" },
];

export function TransfersExplorer({ initialTransfers }: TransfersExplorerProps) {
  const [transfers, setTransfers] = useState<Transfer[]>(initialTransfers);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  useEffect(() => {
    setTransfers(loadTransfers());
  }, []);

  const visibleTransfers =
    activeFilter === "all"
      ? transfers
      : transfers.filter((item) => item.deliveryMethod === activeFilter);

  const totalUsd = visibleTransfers.reduce((sum, item) => sum + item.amountUsd, 0);

  return (
    <Card id="recent-transfers" ariaLabelledBy="transfers-heading">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="transfers-heading" className="text-xl font-semibold text-slate-900">
            Recent Transfers
          </h2>
          <p className="text-sm text-slate-600">Total Sent: ${totalUsd.toFixed(2)} USD</p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter transfers by delivery method">
          {FILTER_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant="filter"
              active={activeFilter === option.value}
              onClick={() => setActiveFilter(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {visibleTransfers.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="font-medium text-slate-900">No transfers match this filter</p>
          <p className="mt-1 text-sm text-slate-600">
            Try viewing all transfers or start a new USD to ETB remittance.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Button variant="filter" onClick={() => setActiveFilter("all")}>
              Show All Transfers
            </Button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm" aria-label="Recent Remittance Transfers">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Date</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Recipient</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Delivery</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Sent</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Payout</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Status</th>
                <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {visibleTransfers.map((transfer) => (
                <tr key={transfer.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-3 py-3 text-slate-700">{transfer.date}</td>
                  <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-900">{transfer.recipient}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-slate-700">
                    {DELIVERY_LABELS[transfer.deliveryMethod]}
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
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
