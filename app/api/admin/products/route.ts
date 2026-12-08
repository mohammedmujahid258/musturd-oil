import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { MustardProduct } from "@/lib/data";
import { getProducts, upsertProduct } from "@/lib/db";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ products: await getProducts() });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const hindiName = String(body.hindiName || "").trim();
    if (!name || !hindiName) {
      return NextResponse.json(
        { error: "Product English name and Hindi name are required." },
        { status: 400 }
      );
    }

    const id =
      String(body.id || "").trim() ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") +
        "-" +
        Date.now().toString().slice(-4);

    const product: MustardProduct = {
      id,
      slug: String(body.slug || id),
      name,
      hindiName,
      subtitle: String(body.subtitle || "Cold-Pressed Oil"),
      category: body.category === "wellness-specialty" ? "wellness-specialty" : "cooking-oils",
      origin: String(body.origin || "India"),
      extractionTemp: String(body.extractionTemp || "Cold-Pressed"),
      pungencyLevel: body.pungencyLevel || "Pure & Nutty",
      smokePoint: String(body.smokePoint || "Natural"),
      badge: body.badge ? String(body.badge).trim() : undefined,
      description: String(body.description || "Cold-pressed edible oil."),
      tastingNotes: Array.isArray(body.tastingNotes) ? body.tastingNotes : ["Pure seed aroma"],
      idealFor: Array.isArray(body.idealFor) ? body.idealFor : ["Daily kitchen use"],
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

    const saved = await upsertProduct(product);
    return NextResponse.json({ ok: true, product: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid product payload." }, { status: 400 });
  }
}
