"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import type { DeliveryMethod, Transfer } from "@/types/remittance";
import { addTransfer } from "@/lib/storage";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";

interface SendRemittanceFormProps {
  rate: number;
}

interface FeedbackState {
  message: string;
  isError: boolean;
  createdId?: string;
}

const INSTITUTION_LABELS: Record<string, string> = {
  cbe: "Commercial Bank of Ethiopia (CBE)",
  telebirr: "Telebirr",
  awash: "Awash Bank",
  dashen: "Dashen Bank",
  abyssinia: "Bank of Abyssinia",
  cbebirr: "CBE Birr",
  mpesa: "M-Pesa Ethiopia",
};

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20";

function calculateFee(usdAmount: number): number {
  if (Number.isNaN(usdAmount) || usdAmount <= 0) return 0;
  return usdAmount >= 500 ? 4.99 : 2.99;
}

export function SendRemittanceForm({ rate }: SendRemittanceFormProps) {
  const [sendAmount, setSendAmount] = useState<string>("");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("bank_deposit");
  const [payoutInstitution, setPayoutInstitution] = useState<string>("cbe");
  const [recipientName, setRecipientName] = useState<string>("");
  const [recipientPhone, setRecipientPhone] = useState<string>("");
  const [accountNumber, setAccountNumber] = useState<string>("");
  const [paymentSource, setPaymentSource] = useState<string>("debit_4412");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const numericAmount = Number(sendAmount);
  const validAmount = !Number.isNaN(numericAmount) && numericAmount > 0 ? numericAmount : 0;
  const feeUsd = calculateFee(validAmount);
  const payoutEtb = validAmount * rate;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (Number.isNaN(numericAmount) || numericAmount < 1 || numericAmount > 10000) {
      setFeedback({ message: "Please enter an amount between $1.00 and $10,000.00 USD.", isError: true });
      return;
    }

    const cleanName = recipientName.trim();
    const cleanPhone = recipientPhone.trim();
    const cleanAccount = accountNumber.trim();

    if (!cleanName) {
      setFeedback({ message: "Please enter the recipient's full name.", isError: true });
      return;
    }
    if (!cleanPhone) {
      setFeedback({ message: "Please enter the recipient's mobile number.", isError: true });
      return;
    }
    if (deliveryMethod === "bank_deposit" && !cleanAccount) {
      setFeedback({ message: "Bank account number is required for Bank Deposit transfers.", isError: true });
      return;
    }

    const newTransfer: Transfer = {
      id: `tr_${Date.now()}`,
      date: "Just now",
      recipient: cleanName,
      recipientPhone: cleanPhone,
      institution: INSTITUTION_LABELS[payoutInstitution] ?? payoutInstitution,
      deliveryMethod,
      amountUsd: numericAmount,
      feeUsd,
      payoutEtb,
      status: "Processing",
    };

    addTransfer(newTransfer);

    setFeedback({
      message: `Transfer of $${numericAmount.toFixed(2)} USD (${payoutEtb.toFixed(2)} ETB) submitted for ${cleanName}!`,
      isError: false,
      createdId: newTransfer.id,
    });

    setSendAmount("");
    setRecipientName("");
    setRecipientPhone("");
    setAccountNumber("");
  }

  return (
    <Card id="send-remittance" ariaLabelledBy="send-heading">
      <h2 id="send-heading" className="text-xl font-semibold text-slate-900">
        Send Money
      </h2>
      <p className="mt-1 mb-5 text-sm text-slate-600">
        Fast, transparent international transfers directly to your recipient.
      </p>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <fieldset className="flex flex-col gap-3.5 rounded-lg border border-slate-200 p-4">
          <legend className="px-1.5 text-sm font-semibold text-slate-900">
            1. Transfer Amount &amp; Exchange Rate
          </legend>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="send-amount" className="text-sm font-semibold text-slate-800">
              You Send (USD)
            </label>
            <input
              type="number"
              id="send-amount"
              min="1.00"
              max="10000.00"
              step="0.01"
              value={sendAmount}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setSendAmount(e.target.value)}
              placeholder="100.00"
              className={INPUT_CLASS}
            />
          </div>

          <div className="rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-3 text-sm text-slate-800">
            <p>
              Exchange Rate: <strong>1 USD = {rate.toFixed(2)} ETB</strong> &bull; Fee:{" "}
              <strong>${feeUsd.toFixed(2)} USD</strong>
            </p>
            <p className="mt-1">
              Estimated Recipient Payout:{" "}
              <strong className="text-teal-900">{payoutEtb.toFixed(2)} ETB</strong>
            </p>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3.5 rounded-lg border border-slate-200 p-4">
          <legend className="px-1.5 text-sm font-semibold text-slate-900">
            2. Delivery Method &amp; Recipient Details
          </legend>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="delivery-method" className="text-sm font-semibold text-slate-800">
              Delivery Method
            </label>
            <select
              id="delivery-method"
              value={deliveryMethod}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                setDeliveryMethod(e.target.value as DeliveryMethod)
              }
              className={INPUT_CLASS}
            >
              <option value="bank_deposit">Bank Deposit (1–2 Business Days)</option>
              <option value="mobile_wallet">Mobile Wallet (Telebirr / CBE Birr / M-Pesa — Instant)</option>
              <option value="cash_pickup">Cash Pickup at Bank Branch</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="payout-institution" className="text-sm font-semibold text-slate-800">
              Receiving Bank or Mobile Wallet
            </label>
            <select
              id="payout-institution"
              value={payoutInstitution}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => setPayoutInstitution(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="cbe">Commercial Bank of Ethiopia (CBE)</option>
              <option value="telebirr">Telebirr</option>
              <option value="awash">Awash Bank</option>
              <option value="dashen">Dashen Bank</option>
              <option value="abyssinia">Bank of Abyssinia</option>
              <option value="cbebirr">CBE Birr</option>
              <option value="mpesa">M-Pesa Ethiopia</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="recipient-name" className="text-sm font-semibold text-slate-800">
              Recipient Full Name (as on ID / Bank Account)
            </label>
            <input
              type="text"
              id="recipient-name"
              value={recipientName}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setRecipientName(e.target.value)}
              placeholder="e.g., Abebe Bikila"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="recipient-phone" className="text-sm font-semibold text-slate-800">
                Recipient Mobile Number
              </label>
              <input
                type="tel"
                id="recipient-phone"
                value={recipientPhone}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setRecipientPhone(e.target.value)}
                placeholder="+251 91 123 4567"
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="account-number" className="text-sm font-semibold text-slate-800">
                Bank Account Number (For Bank Deposit)
              </label>
              <input
                type="text"
                id="account-number"
                value={accountNumber}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAccountNumber(e.target.value)}
                placeholder="e.g., 1000123456789"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3.5 rounded-lg border border-slate-200 p-4">
          <legend className="px-1.5 text-sm font-semibold text-slate-900">
            3. Payment Source
          </legend>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="payment-source" className="text-sm font-semibold text-slate-800">
              How Are You Paying?
            </label>
            <select
              id="payment-source"
              value={paymentSource}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => setPaymentSource(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="debit_4412">Visa Debit Card •••• 4412</option>
              <option value="bank_8801">Chase Checking •••• 8801</option>
            </select>
          </div>
        </fieldset>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`text-sm font-medium ${
              feedback.isError ? "text-red-700" : "text-emerald-700"
            }`}
          >
            <p>{feedback.message}</p>
            {feedback.createdId && (
              <p className="mt-1">
                <Link
                  href={`/transfers/${feedback.createdId}`}
                  className="font-semibold text-teal-700 underline hover:text-teal-900"
                >
                  View Transfer Receipt &rarr;
                </Link>
              </p>
            )}
          </div>
        )}

        <Button type="submit" variant="primary">
          Send Remittance
        </Button>
      </form>
    </Card>
  );
}
