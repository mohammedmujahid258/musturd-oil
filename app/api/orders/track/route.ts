import { NextRequest, NextResponse } from "next/server";
import { getOrderByIdAndPhone, requestOrderCancellation } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    if (!orderId || !phone) {
      return NextResponse.json(
        { error: "Please enter both your Order ID and Phone Number." },
        { status: 400 }
      );
    }

    const order = await getOrderByIdAndPhone(orderId, phone);
    if (!order) {
      return NextResponse.json(
        { error: "No matching order found for that Order ID and phone number." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json({ error: "Unable to track order right now." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const reason = typeof body.reason === "string" ? body.reason.trim() : "";

    if (!orderId || !phone || reason.length < 5) {
      return NextResponse.json(
        { error: "Order ID, phone number, and a brief reason (at least 5 characters) are required." },
        { status: 400 }
      );
    }

    const res = await requestOrderCancellation(orderId, phone, reason);
    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    return NextResponse.json({ ok: true, order: res.order });
  } catch {
    return NextResponse.json({ error: "Unable to submit cancellation request." }, { status: 400 });
  }
}
