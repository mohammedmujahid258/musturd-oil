import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import {
  getAllReviews,
  getEnquiries,
  getOrders,
  getPreparationVideos,
  getProducts,
  getSiteContent,
  getVerificationConfig,
} from "@/lib/db";
import { listProjectImages } from "@/lib/media-storage";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const [products, videos, verification, siteContent, enquiries, orders, reviews, images] =
    await Promise.all([
      getProducts(),
      getPreparationVideos(),
      getVerificationConfig(),
      getSiteContent(),
      getEnquiries(),
      getOrders(),
      getAllReviews(),
      listProjectImages(),
    ]);

  return NextResponse.json({
    user: auth.user,
    products,
    videos,
    verification,
    siteContent,
    enquiries,
    orders,
    reviews,
    images,
  });
}
