"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/send", label: "Send Money" },
  { href: "/transfers", label: "Transfers" },
];

export function NavLinks() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Primary Navigation">
      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation menu"
        onClick={() => setMobileOpen((prev) => !prev)}
        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:hidden"
      >
        {mobileOpen ? "Close" : "Menu"}
      </button>

      <ul className="hidden sm:flex sm:items-center sm:gap-5">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={
                  isActive
                    ? "text-sm font-semibold text-teal-700 underline decoration-2 underline-offset-4"
                    : "text-sm font-medium text-slate-700 transition hover:text-teal-700"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {mobileOpen && (
        <ul className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 sm:hidden">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={
                    isActive
                      ? "block rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800"
                      : "block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
