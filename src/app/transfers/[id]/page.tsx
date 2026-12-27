import { notFound } from "next/navigation";
import { TransferReceiptClient } from "@/components/TransferReceiptClient";
import { INITIAL_TRANSFERS } from "@/data/transfers";

interface TransferDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TransferDetailPage({ params }: TransferDetailPageProps) {
  const { id } = await params;
  const seeded = INITIAL_TRANSFERS.find((item) => item.id === id) ?? null;

  // Allow seeded IDs or client-generated `tr_<timestamp>` IDs to resolve via localStorage
  if (!seeded && !id.startsWith("tr_")) {
    notFound();
  }

  return <TransferReceiptClient id={id} initialTransfer={seeded} />;
}
