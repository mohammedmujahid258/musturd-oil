import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/db";
import { notifyNewOrder } from "@/lib/notifications";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const state = typeof body.state === "string" ? body.state.trim() : "";
    const pincode = typeof body.pincode === "string" ? body.pincode.trim() : "";
    const paymentMethod =
      typeof body.paymentMethod === "string" ? body.paymentMethod.trim() : "Cash on Delivery";
    const items = Array.isArray(body.items) ? body.items : [];

    if (customerName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }
    if (!/^[\d\s+\-()]{10,16}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }
    if (address.length < 6) {
      return NextResponse.json(
        { error: "Please enter your complete delivery address." },
        { status: 400 }
      );
    }
    if (city.length < 2 || state.length < 2) {
      return NextResponse.json(
        { error: "Please enter both your city and state." },
        { status: 400 }
      );
    }
    if (!/^\d{6}$/.test(pincode)) {
      return NextResponse.json(
        { error: "Please enter a valid 6-digit pincode." },
        { status: 400 }
      );
    }
    if (paymentMethod !== "Cash on Delivery") {
      return NextResponse.json(
        { error: "Only Cash on Delivery is currently supported." },
        { status: 400 }
      );
    }
    if (items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty. Add products before placing an order." },
        { status: 400 }
      );
    }

    const result = await createOrder({
      customerName,
      phone,
      address,
      city,
      state,
      pincode,
      paymentMethod,
      items: items.map((item: Record<string, unknown>) => ({
        productId: String(item.productId || ""),
        sku: String(item.sku || ""),
        size: String(item.size || ""),
        qty: Number(item.qty || 0),
      })),
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const notifications = await notifyNewOrder(result.order);

    return NextResponse.json(
      {
        ok: true,
        orderId: result.order.orderId,
        order: result.order,
        notifications,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to place order. Please review your details and try again." },
      { status: 400 }
    );
  }
}
