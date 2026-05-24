"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { useMediaQuery } from "@/hooks/use-media-query";

export function Header() {
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const currentPage = NAV_ITEMS.find(
    (item) =>
      pathname === item.href || pathname.startsWith(`${item.href}/`)
  );

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      <div>
        {isMobile && (
          <Link
            href="/"
            className="text-sm font-bold text-primary-600"
          >
            Gestione Visite
          </Link>
        )}
        {currentPage && (
          <p className="text-sm text-text-muted md:hidden">{currentPage.label}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden text-sm text-text-muted sm:inline">
          Utente demo
        </span>
        <Link
          href="/login"
          className="text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          Esci
        </Link>
      </div>
    </header>
  );
}
