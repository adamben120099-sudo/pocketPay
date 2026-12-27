import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit";
  variant?: "primary" | "filter";
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  active = false,
  disabled = false,
  onClick,
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "w-full rounded-lg bg-teal-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
      : active
        ? "rounded-full border border-teal-700 bg-teal-700 px-3.5 py-1.5 text-sm font-medium text-white transition"
        : "rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100";

  return (
    <button type={type} disabled={disabled} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
