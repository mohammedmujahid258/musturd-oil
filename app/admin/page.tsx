import React from "react";
import { redirect } from "next/navigation";
import {
  getAdminSession,
  getAllReviews,
  getEnquiries,
  getOrders,
  getPreparationVideos,
  getProducts,
  getSiteContent,
  getVerificationConfig,
} from "@/lib/db";
import { listProjectImages } from "@/lib/media-storage";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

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

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      initialProducts={products}
      initialVideos={videos}
      initialVerification={verification}
      initialSiteContent={siteContent}
      initialEnquiries={enquiries}
      initialOrders={orders}
      initialReviews={reviews}
      initialImages={images}
    />
  );
}
