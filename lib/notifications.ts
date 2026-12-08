import type { CustomerOrder } from "./db";

export async function notifyNewOrder(order: CustomerOrder): Promise<{
  emailSent: boolean;
  webhookSent: boolean;
}> {
  let emailSent = false;
  let webhookSent = false;

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.ORDER_NOTIFICATION_EMAIL;
  const fromEmail = process.env.ORDER_FROM_EMAIL || "orders@sonasarson.example";

  if (resendKey && notifyEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          subject: `New Order ${order.orderId} - Rs. ${order.totalInr}`,
          text: `Order ${order.orderId} placed by ${order.customerName} (${order.phone}). Total: Rs. ${order.totalInr}. Payment: ${order.paymentMethod}.`,
        }),
      });
      emailSent = res.ok;
    } catch {
      emailSent = false;
    }
  }

  const webhookUrl = process.env.ORDER_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "order.created",
          orderId: order.orderId,
          customerName: order.customerName,
          phone: order.phone,
          totalInr: order.totalInr,
          paymentMethod: order.paymentMethod,
          status: order.status,
        }),
      });
      webhookSent = res.ok;
    } catch {
      webhookSent = false;
    }
  }

  return { emailSent, webhookSent };
}
