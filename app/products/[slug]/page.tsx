import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApprovedReviewsForProduct, getProducts } from "@/lib/db";
import { ProductDetailsClient } from "@/components/ProductDetailsClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug || p.id === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} (${product.hindiName})`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug || p.id === slug);
  if (!product) {
    notFound();
  }
  const reviews = await getApprovedReviewsForProduct(product.id);

  return <ProductDetailsClient product={product} reviews={reviews} />;
}
