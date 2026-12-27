import type { TransferStatus } from "@/types/remittance";

interface StatusBadgeProps {
  status: TransferStatus;
}

const STATUS_CLASSES: Record<TransferStatus, string> = {
  Delivered: "bg-emerald-100 text-emerald-800",
  "In Transit": "bg-sky-100 text-sky-800",
  Processing: "bg-amber-100 text-amber-800",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_CLASSES[status]}`}
    >
      {status}
    </span>
  );
}
