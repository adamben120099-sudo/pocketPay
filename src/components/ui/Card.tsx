import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  id?: string;
  ariaLabelledBy?: string;
}

export function Card({ children, id, ariaLabelledBy }: CardProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {children}
    </section>
  );
}
