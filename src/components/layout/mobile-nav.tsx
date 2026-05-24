"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, string> = {
  "layout-dashboard": "📊",
  "calendar-check": "🩺",
  users: "👥",
  calendar: "📅",
  settings: "⚙️",
};

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-border bg-surface md:hidden">
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-2 text-xs",
              isActive ? "text-primary-600" : "text-text-muted"
            )}
          >
            <span aria-hidden>{iconMap[item.icon] ?? "•"}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
