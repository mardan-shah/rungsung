import type { ReactNode } from "react";
import { StorefrontShell } from "@/components/shared/storefront-shell";

type StorefrontLayoutProps = {
  children: ReactNode;
};

export default function StorefrontLayout({
  children,
}: StorefrontLayoutProps) {
  return <StorefrontShell>{children}</StorefrontShell>;
}
