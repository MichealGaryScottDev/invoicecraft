"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { InvoiceData } from "./InvoiceForm";

interface DownloadButtonProps {
  data: InvoiceData;
}

export default function DownloadButton({ data }: DownloadButtonProps) {
  const handleDownload = async () => {
    // Dynamically import html2pdf only when needed (if user has it) or
    // use a simple print-based approach with an iframe.
    // Since we can't depend on external libraries in this zero-cost stack,
    // we'll open a print-friendly window.

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow pop-ups to download the invoice.");
      return;
    }

    const subtotal = data.lineItems.reduce(
      (sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0),
      0
    );
    const taxAmount = subtotal * (data.taxRate / 100);
    const total = subtotal + taxAmount - (data.discount || 0);

    const lineItemsHtml = data.lineItems
      .map(
        (item) => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">${item.description || "—"}</td>
        <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;text-align:right;">${item.quantity || 0}</td>
        <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;text-align:right;">$${(item.unitPrice || 0).toFixed(2)}</td>
        <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;text-align:right;">$${((item.quantity || 0) * (item.unitPrice || 0)).toFixed(2)}</td>
      </tr>`
      )
      .join("");

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice ${data.invoiceNumber}</title>
  <style>
    body { font-family: 'IBM Plex Sans', -apple-system, sans-serif; color: #1a1a1a; padding: 40px; max-width: 700px; margin: auto; }
    h1 { font-size: 28px; font-weight: 700; }
    .meta { font-size: 14px; color: #64748b; }
    table { width: 100%; border-collapse: collapse; margin-top: 24px; }
    th { text-align: left; font-size: 11px; text-transform: uppercase; color: #94a3b8; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
    th.right { text-align: right; }
    .totals { margin-top: 16px; width: 280px; margin-left: auto; font-size: 14px; }
    .totals .row { display: flex; justify-content: space-between; padding: 4px 0; }
    .totals .divider { border-top: 1px solid #e2e8f0; margin: 8px 0; }
    .totals .total { font-weight: 700; font-size: 16px; }
    .notes { margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 13px; color: #64748b; }
    .footer { margin-top: 40px; text-align: center; font-size: 10px; color: #94a3b8; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <h1>INVOICE</h1>
  <p class="meta">#${data.invoiceNumber}</p>
  <div style="display:flex;justify-content:space-between;margin-top:24px;">
    <div>
      <p style="font-size:11px;text-transform:uppercase;color:#94a3b8;font-weight:600;">From</p>
      <p style="font-weight:600;">${data.fromName || "Your Business"}</p>
      <p class="meta">${data.fromEmail || ""}</p>
    </div>
    <div style="text-align:right;">
      <p class="meta"><strong style="color:#1a1a1a;">Date:</strong> ${data.date}</p>
      <p class="meta"><strong style="color:#1a1a1a;">Due:</strong> ${data.dueDate}</p>
    </div>
  </div>
  <div style="margin-top:24px;">
    <p style="font-size:11px;text-transform:uppercase;color:#94a3b8;font-weight:600;">Bill To</p>
    <p style="font-weight:600;">${data.toName || "Client Name"}</p>
    <p class="meta">${data.toEmail || ""}</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>Description</th>
        <th class="right">Qty</th>
        <th class="right">Unit Price</th>
        <th class="right">Amount</th>
      </tr>
    </thead>
    <tbody>
      ${lineItemsHtml || '<tr><td colspan="4" style="padding:16px 0;text-align:center;color:#94a3b8;">No line items</td></tr>'}
    </tbody>
  </table>
  <div class="totals">
    <div class="row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    ${data.taxRate > 0 ? `<div class="row"><span>Tax (${data.taxRate}%)</span><span>$${taxAmount.toFixed(2)}</span></div>` : ""}
    ${data.discount > 0 ? `<div class="row"><span>Discount</span><span>-$${data.discount.toFixed(2)}</span></div>` : ""}
    <div class="divider"></div>
    <div class="row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
  </div>
  ${data.notes ? `<div class="notes"><p style="font-size:11px;text-transform:uppercase;color:#94a3b8;font-weight:600;">Notes</p><p>${data.notes}</p></div>` : ""}
  <p class="footer">Crafted with InvoiceCraft — client-side only.</p>
  <script>window.onload = function() { window.print(); }</script>
</body>
</html>`;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <Button
      onClick={handleDownload}
      className="w-full rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary))/90] font-medium"
    >
      <Download className="mr-2 h-4 w-4" />
      Download Invoice (Print to PDF)
    </Button>
  );
}