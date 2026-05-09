import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/storefront/product-detail-client";
import { getProductDetailBySlug } from "@/lib/queries/products";

export default async function ReadyProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductDetailBySlug(slug);

  if (!product || product.type !== "ready_to_wear") {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
