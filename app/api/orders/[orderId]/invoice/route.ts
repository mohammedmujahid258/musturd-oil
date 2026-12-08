import { NextRequest, NextResponse } from "next/server";
import {
  getAdminSession,
  getOrderByIdAndPhone,
  getOrderByOrderId,
  getSiteContent,
  getVerificationConfig,
} from "@/lib/db";
import { generateOrderInvoicePdf } from "@/lib/pdf-invoice";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  const decodedId = decodeURIComponent(orderId);
  const phone = request.nextUrl.searchParams.get("phone") || "";
  const adminSession = await getAdminSession();

  const order = adminSession
    ? await getOrderByOrderId(decodedId)
    : phone
      ? await getOrderByIdAndPhone(decodedId, phone)
      : null;

  if (!order) {
    return NextResponse.json(
      { error: "Order not found or phone verification required." },
      { status: 404 }
    );
  }

  const [siteContent, verification] = await Promise.all([
    getSiteContent(),
    getVerificationConfig(),
  ]);
  const pdfBuffer = generateOrderInvoicePdf(order, siteContent, verification.fssaiNumber);

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="invoice-${order.orderId}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
