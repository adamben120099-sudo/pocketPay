import type { Transfer } from "@/types/remittance";

export const USD_TO_ETB_RATE = 125.0;

export const INITIAL_TRANSFERS: Transfer[] = [
  {
    id: "tr_01",
    date: "Nov 24, 2026",
    recipient: "Abebe Bikila",
    recipientPhone: "+251 91 123 4567",
    institution: "Commercial Bank of Ethiopia (CBE)",
    deliveryMethod: "bank_deposit",
    amountUsd: 200.0,
    feeUsd: 3.99,
    payoutEtb: 25000.0,
    status: "Delivered",
  },
  {
    id: "tr_02",
    date: "Nov 21, 2026",
    recipient: "Tigist Haile",
    recipientPhone: "+251 92 234 5678",
    institution: "Telebirr",
    deliveryMethod: "mobile_wallet",
    amountUsd: 450.0,
    feeUsd: 4.99,
    payoutEtb: 56250.0,
    status: "In Transit",
  },
  {
    id: "tr_03",
    date: "Nov 18, 2026",
    recipient: "Dawit Mekonnen",
    recipientPhone: "+251 93 345 6789",
    institution: "Dashen Bank",
    deliveryMethod: "cash_pickup",
    amountUsd: 120.0,
    feeUsd: 2.99,
    payoutEtb: 15000.0,
    status: "Processing",
  },
];
