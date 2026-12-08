import { NextRequest, NextResponse } from "next/server";
import { createReview, getProducts } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const productId = typeof body.productId === "string" ? body.productId.trim() : "";
    const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
    const rating = Number(body.rating);
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";

    const products = await getProducts();
    if (!productId || !products.some((p) => p.id === productId)) {
      return NextResponse.json({ error: "Invalid product selected." }, { status: 400 });
    }
    if (customerName.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5." }, { status: 400 });
    }
    if (comment.length < 5) {
      return NextResponse.json(
        { error: "Please write at least 5 characters for your review." },
        { status: 400 }
      );
    }

    const review = await createReview({ productId, customerName, rating, comment });
    return NextResponse.json(
      {
        ok: true,
        review,
        message: "Thank you! Your review has been submitted for moderation.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to submit review." }, { status: 400 });
  }
}
