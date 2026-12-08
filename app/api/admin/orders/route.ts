import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { getOrders, OrderStatus, RefundStatus, updateOrderStatus } from "@/lib/db";

const VALID_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const VALID_REFUND_STATUSES: RefundStatus[] = [
  "none",
  "requested",
  "approved",
  "refunded",
  "rejected",
];

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ orders: await getOrders() });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
    const status = body.status as OrderStatus;
    const trackingNote = typeof body.trackingNote === "string" ? body.trackingNote : undefined;
    const refundStatus = body.refundStatus as RefundStatus | undefined;

    if (!orderId || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Valid orderId and status are required." },
        { status: 400 }
      );
    }
    if (refundStatus !== undefined && !VALID_REFUND_STATUSES.includes(refundStatus)) {
      return NextResponse.json({ error: "Invalid refund status." }, { status: 400 });
    }

    const result = await updateOrderStatus(orderId, status, trackingNote, refundStatus);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 404 });
    }

    return NextResponse.json({ ok: true, order: result.order });
  } catch {
    return NextResponse.json({ error: "Unable to update order status." }, { status: 400 });
  }
}
