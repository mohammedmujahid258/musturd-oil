import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { MustardProduct } from "@/lib/data";
import { deleteProductById, upsertProduct } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const body = await request.json();
    const name = String(body.name || "").trim();
    const hindiName = String(body.hindiName || "").trim();
    if (!name || !hindiName) {
      return NextResponse.json(
        { error: "Product English name and Hindi name are required." },
        { status: 400 }
      );
    }

    const updated: MustardProduct = {
      id,
      slug: String(body.slug || id),
      name,
      hindiName,
      subtitle: String(body.subtitle || ""),
      category: body.category === "wellness-specialty" ? "wellness-specialty" : "cooking-oils",
      origin: String(body.origin || ""),
      extractionTemp: String(body.extractionTemp || ""),
      pungencyLevel: body.pungencyLevel || "Pure & Nutty",
      smokePoint: String(body.smokePoint || ""),
      badge: body.badge ? String(body.badge).trim() : undefined,
      description: String(body.description || ""),
      tastingNotes: Array.isArray(body.tastingNotes) ? body.tastingNotes : [],
      idealFor: Array.isArray(body.idealFor) ? body.idealFor : [],
      accentColor: String(body.accentColor || "#B85D19"),
      imagePath: String(body.imagePath || "/images/mustard-oil.svg"),
      contactForPrice: Boolean(body.contactForPrice) || body.availability === "contact-for-price",
      availability:
        body.availability === "out-of-stock"
          ? "out-of-stock"
          : body.availability === "contact-for-price" || body.contactForPrice
            ? "contact-for-price"
            : "available",
      stockQuantity:
        typeof body.stockQuantity === "number"
          ? Math.max(0, Math.floor(body.stockQuantity))
          : body.contactForPrice
            ? 0
            : 50,
      pricingColumns: body.pricingColumns,
      variants: Array.isArray(body.variants) ? body.variants : [],
    };

    const saved = await upsertProduct(updated);
    return NextResponse.json({ ok: true, product: saved });
  } catch {
    return NextResponse.json({ error: "Unable to update product." }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const deleted = await deleteProductById(id);
  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
