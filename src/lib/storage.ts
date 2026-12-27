import { INITIAL_TRANSFERS } from "@/data/transfers";
import type { Transfer } from "@/types/remittance";

const STORAGE_KEY = "pocketpay_transfers";

export function loadTransfers(): Transfer[] {
  if (typeof window === "undefined") {
    return INITIAL_TRANSFERS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_TRANSFERS;
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Transfer[]) : INITIAL_TRANSFERS;
  } catch {
    return INITIAL_TRANSFERS;
  }
}

export function saveTransfers(transfers: Transfer[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transfers));
  } catch {
    // Ignore storage quota or private browsing write errors gracefully
  }
}

export function addTransfer(newTransfer: Transfer): Transfer[] {
  const current = loadTransfers();
  const updated = [newTransfer, ...current];
  saveTransfers(updated);
  return updated;
}
