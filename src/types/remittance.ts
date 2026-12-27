export type DeliveryMethod = "bank_deposit" | "mobile_wallet" | "cash_pickup";
export type FilterOption = "all" | DeliveryMethod;
export type TransferStatus = "Processing" | "In Transit" | "Delivered";

export interface Transfer {
  id: string;
  date: string;
  recipient: string;
  recipientPhone: string;
  institution: string;
  deliveryMethod: DeliveryMethod;
  amountUsd: number;
  feeUsd: number;
  payoutEtb: number;
  status: TransferStatus;
}
