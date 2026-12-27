"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Transfer } from "@/types/remittance";
import { loadTransfers } from "@/lib/storage";
import { Card } from "./ui/Card";
import { StatusBadge } from "./StatusBadge";

interface TransferReceiptClientProps {
  id: string;
  initialTransfer: Transfer | null;
}

export function TransferReceiptClient({ id, initialTransfer }: TransferReceiptClientProps) {
  const [transfer, setTransfer] = useState<Transfer | null>(initialTransfer);
  const [checkedStorage, setCheckedStorage] = useState(Boolean(initialTransfer));

  useEffect(() => {
    const stored = loadTransfers().find((item) => item.id === id) ?? null;
    setTransfer(stored);
    setCheckedStorage(true);
  }, [id]);

  if (!checkedStorage) {
    return (
      <Card>
        <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-24 w-full animate-pulse rounded bg-slate-100" />
      </Card>
    );
  }

  if (!transfer) {
    return (
      <Card>
        <h2 className="text-xl font-semibold text-slate-900">Transfer Not Found</h2>
        <p className="mt-2 text-sm text-slate-600">
          We could not find a remittance receipt with ID <code>{id}</code>.
        </p>
        <p className="mt-4">
          <Link href="/transfers" className="text-sm font-medium text-teal-700 hover:underline">
            &larr; Back to All Transfers
          </Link>
        </p>
      </Card>
    );
  }

  return (
    <Card ariaLabelledBy="receipt-heading">
      <h2 id="receipt-heading" className="text-xl font-semibold text-slate-900">
        Transfer Receipt ({transfer.id})
      </h2>
      <p className="mt-1 mb-5 text-sm text-slate-600">Submitted on {transfer.date}</p>

      <div className="flex flex-col gap-2 rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm text-slate-800">
        <p>
          Recipient: <strong>{transfer.recipient}</strong> ({transfer.recipientPhone})
        </p>
        <p>
          Institution: <strong>{transfer.institution}</strong>
        </p>
        <p>
          Sent: <strong>${transfer.amountUsd.toFixed(2)} USD</strong> (Fee: ${transfer.feeUsd.toFixed(2)} USD)
        </p>
        <p>
          Recipient Payout: <strong className="text-teal-900">{transfer.payoutEtb.toFixed(2)} ETB</strong>
        </p>
        <div className="flex items-center gap-2 pt-1">
          <span>Status:</span>
          <StatusBadge status={transfer.status} />
        </div>
      </div>

      <p className="mt-5">
        <Link href="/transfers" className="text-sm font-medium text-teal-700 hover:text-teal-900 hover:underline">
          &larr; Back to All Transfers
        </Link>
      </p>
    </Card>
  );
}
