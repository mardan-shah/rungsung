"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag } from "lucide-react";

type NavItem = {
  href?: string;
  label: string;
  match?: (pathname: string) => boolean;
};

const navItems: NavItem[] = [
  {
    href: "/atelier",
    label: "Atelier",
    match: (pathname) => pathname.startsWith("/atelier"),
  },
  {
    href: "/custom-design",
    label: "Custom",
    match: (pathname) => pathname.startsWith("/custom-design"),
  },
  {
    href: "/ready-to-wear",
    label: "Collection",
    match: (pathname) => pathname.startsWith("/ready-to-wear"),
  },
  {
    href: "/gallery",
    label: "Gallery",
    match: (pathname) => pathname.startsWith("/gallery"),
  },
];

function getNavItemClass(isActive: boolean) {
  return isActive
    ? "border-b border-[#ef3d70]/40 pb-1 text-[#ef3d70]"
    : "text-ink/80 hover:text-[#ef3d70]";
}

export function SiteNav() {
  const pathname = usePathname();

  return (
    <>
      <nav className="fixed top-0 z-50 hidden w-full bg-paper/80 shadow-[0_20px_50px_rgba(30,27,19,0.06)] backdrop-blur-xl md:block">
        <div className="mx-auto flex h-24 w-full max-w-[1920px] items-center justify-between px-8 py-6">
          <div className="flex w-1/3 items-center gap-8">
            {navItems.map((item) => {
              const isActive = item.match ? item.match(pathname) : false;
              const className = `font-heading text-sm tracking-[0.12em] transition-all duration-300 ${getNavItemClass(isActive)}`;

              return <Link key={item.label} className={className} href={item.href}>{item.label}</Link>;
            })}
          </div>

          <div className="flex w-1/3 justify-center">
            <Link className="font-script text-[2.7rem] leading-none text-ink transition-opacity duration-300 hover:opacity-80" href="/">
              Rungsang
            </Link>
          </div>

          <div className="flex w-1/3 items-center justify-end gap-6">
            <button
              aria-label="Search"
              className="text-ink transition-all duration-300 hover:text-[#ef3d70]"
              type="button"
            >
              <Search className="h-5 w-5" strokeWidth={1.8} />
            </button>
            <button
              aria-label="Shopping bag"
              className="relative text-ink transition-all duration-300 hover:text-[#ef3d70]"
              type="button"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.8} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-brand" />
            </button>
          </div>
        </div>
      </nav>

      <header className="fixed top-0 z-50 flex h-18 w-full items-center justify-between bg-paper/88 px-5 shadow-[0_12px_30px_rgba(30,27,19,0.05)] backdrop-blur-xl md:hidden">
        <Link className="font-script text-[2rem] leading-none tracking-wide text-[#ef3d70]" href="/">
          Rungsang
        </Link>

        <div className="flex items-center gap-3 text-ink">
          <button
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-soft/80 transition-colors duration-300 hover:bg-paper-raised hover:text-[#ef3d70]"
            type="button"
          >
            <Search className="h-4.5 w-4.5" strokeWidth={1.8} />
          </button>
          <button
            aria-label="Shopping bag"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-paper-soft/80 transition-colors duration-300 hover:bg-paper-raised hover:text-[#ef3d70]"
            type="button"
          >
            <ShoppingBag className="h-4.5 w-4.5" strokeWidth={1.8} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand" />
          </button>
        </div>
      </header>
    </>
  );
}
