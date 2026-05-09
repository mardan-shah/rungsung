import { StorefrontShell } from "@/components/shared/storefront-shell";
import { HomePageContent } from "@/components/storefront/home-page";

export default async function Page() {
  return (
    <StorefrontShell>
      <HomePageContent />
    </StorefrontShell>
  );
}
