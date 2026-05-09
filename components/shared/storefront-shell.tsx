import type { ReactNode } from "react";
import { MobileBottomNav } from "@/components/shared/mobile-bottom-nav";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteNav } from "@/components/shared/site-nav";

type StorefrontShellProps = {
  children: ReactNode;
};

export function StorefrontShell({ children }: StorefrontShellProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      {children}
      <MobileBottomNav />
      <SiteFooter />
    </div>
  );
}
