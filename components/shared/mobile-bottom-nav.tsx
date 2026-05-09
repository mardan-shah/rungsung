"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenText, GalleryVerticalEnd, House, PenTool } from "lucide-react";

const mobileNavItems = [
  {
    href: "/",
    label: "Home",
    icon: House,
    match: (pathname: string) => pathname === "/",
  },
  {
    href: "/ready-to-wear",
    label: "Collections",
    icon: GalleryVerticalEnd,
    match: (pathname: string) => pathname.startsWith("/ready-to-wear"),
  },
  {
    href: "/custom-design",
    label: "Bespoke",
    icon: PenTool,
    match: (pathname: string) => pathname.startsWith("/custom-design"),
  },
  {
    href: "/atelier",
    label: "Atelier",
    icon: BookOpenText,
    match: (pathname: string) => pathname.startsWith("/atelier"),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-50 w-full px-3 pb-3 pt-2 md:hidden">
      <div className="mx-auto flex h-[4.5rem] max-w-md items-center justify-around rounded-[1.35rem] border border-outline-soft/20 bg-paper/92 px-2 shadow-[0_-8px_30px_rgba(30,27,19,0.08)] backdrop-blur-xl">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = item.match(pathname);

        return (
          <Link
            key={item.label}
            className={`flex min-w-[4.2rem] flex-col items-center justify-center rounded-[1rem] px-3 py-2 transition-all duration-300 ${
              isActive
                ? "bg-paper-raised text-brand shadow-[0_10px_20px_rgba(183,3,74,0.10)]"
                : "text-ink/55 hover:text-brand"
            }`}
            href={item.href}
          >
            <Icon className={`mb-1 h-[1.05rem] w-[1.05rem] ${isActive ? "scale-105" : ""}`} strokeWidth={1.85} />
            <span className={`font-body text-[9px] uppercase ${isActive ? "tracking-[0.18em]" : "tracking-[0.14em]"}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
      </div>
    </nav>
  );
}
