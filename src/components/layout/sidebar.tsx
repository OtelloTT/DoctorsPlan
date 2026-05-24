"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

const iconMap: Record<string, string> = {
  "layout-dashboard": "📊",
  "calendar-check": "🩺",
  users: "👥",
  calendar: "📅",
  settings: "⚙️",
};

export function Sidebar() {
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isMobile) {
    return null;
  }

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-surface md:flex md:flex-col">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/" className="text-lg font-bold text-primary-600">
          Gestione Visite
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-700"
                  : "text-text-muted hover:bg-surface-muted hover:text-text"
              )}
            >
              <span aria-hidden>{iconMap[item.icon] ?? "•"}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
