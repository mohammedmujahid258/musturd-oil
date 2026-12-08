import type { CustomerOrder, SiteContent } from "./db";

function sanitizePdfText(input: string): string {
  // Standard PDF Type1 Helvetica supports ASCII; replace ₹ with Rs. and strip non-ASCII
  return input
    .replace(/₹/g, "Rs. ")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/\s+/g, " ")
    .trim();
}

export function generateOrderInvoicePdf(
  order: CustomerOrder,
  siteContent: SiteContent,
  fssaiNumber?: string | null
): Buffer {
  const lines: string[] = [];
  const addLine = (text: string, y: number, size = 10, bold = false) => {
    const font = bold ? "/F2" : "/F1";
    lines.push(`BT ${font} ${size} Tf 48 ${y} Td (${sanitizePdfText(text)}) Tj ET`);
  };

  let y = 760;
  addLine("SONA SARSON - TAX / ORDER INVOICE", y, 16, true);
  y -= 18;
  addLine(siteContent.contactAddress, y, 9);
  y -= 13;
  addLine(
    `Phone: ${siteContent.contactPhone} | Email: ${siteContent.contactEmail}${
      fssaiNumber ? ` | FSSAI: ${fssaiNumber}` : ""
    }`,
    y,
    9
  );
  y -= 24;

  addLine(`Order ID: ${order.orderId}`, y, 11, true);
  addLine(`Order Date: ${new Date(order.createdAt).toLocaleString("en-IN")}`, y - 15, 9);
  addLine(`Status: ${order.status} | Payment: ${order.paymentMethod}`, y - 29, 9, true);
  y -= 50;

  addLine("Bill / Ship To:", y, 11, true);
  y -= 15;
  addLine(`${order.customerName} (${order.phone})`, y, 10);
  y -= 14;
  addLine(`${order.address}`, y, 10);
  y -= 14;
  addLine(`${order.city}, ${order.state} - ${order.pincode}`, y, 10);
  y -= 26;

  addLine("Itemized Products:", y, 11, true);
  y -= 16;
  addLine("Product                                  Pack             Qty   Unit      Total", y, 9, true);
  y -= 12;
  addLine("--------------------------------------------------------------------------------", y, 9);
  y -= 14;

  for (const item of order.items) {
    const namePart = sanitizePdfText(item.name).slice(0, 38).padEnd(40, " ");
    const packPart = sanitizePdfText(item.size).slice(0, 15).padEnd(16, " ");
    const qtyPart = String(item.qty).padEnd(5, " ");
    const unitPart = `Rs.${item.unitPriceInr}`.padEnd(9, " ");
    const totPart = `Rs.${item.lineTotalInr}`;
    addLine(`${namePart}${packPart}${qtyPart}${unitPart}${totPart}`, y, 9);
    y -= 14;
    if (y < 110) break;
  }

  y -= 8;
  addLine("--------------------------------------------------------------------------------", y, 9);
  y -= 16;
  addLine(`Subtotal: Rs. ${order.subtotalInr}`, y, 10);
  y -= 14;
  addLine(`Shipping: ${order.shippingInr === 0 ? "Free" : `Rs. ${order.shippingInr}`}`, y, 10);
  y -= 16;
  addLine(`Grand Total: Rs. ${order.totalInr}`, y, 12, true);
  y -= 28;

  if (order.trackingNote) {
    addLine(`Shipping Note: ${order.trackingNote}`, y, 9);
    y -= 14;
  }
  addLine("Thank you for ordering from Sona Sarson.", y, 9);

  const streamContent = lines.join("\n");
  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}
