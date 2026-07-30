"use client";

import { useMemo } from "react";
import type { InvoiceData } from "./InvoiceForm";
import { Separator } from "@/components/ui/separator";

interface InvoicePreviewProps {
  data: InvoiceData;
}

export default function InvoicePreview({ data }: InvoicePreviewProps) {
  const subtotal = useMemo(
    () =>
      data.lineItems.reduce(
        (sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0),
        0
      ),
    [data.lineItems]
  );

  const taxAmount = useMemo(
    () => subtotal * (data.taxRate / 100),
    [subtotal, data.taxRate]
  );

  const total = useMemo(
    () => subtotal + taxAmount - (data.discount || 0),
    [subtotal, taxAmount, data.discount]
  );

  return (
    <div className="workbench-panel h-full overflow-y-auto">
      {/* Paper-like inner canvas */}
      <div className="bg-[#fafafa] text-[#1a1a1a] min-h-full p-8 lg:p-10 font-sans">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1e1e2f]">
              INVOICE
            </h1>
            <p className="mt-1 text-sm text-[#64748b]">
              #{data.invoiceNumber || "—"}
            </p>
          </div>
          <div className="text-right text-sm text-[#64748b] space-y-0.5">
            <p>
              <span className="font-medium text-[#1e1e2f]">Date:</span>{" "}
              {data.date || "—"}
            </p>
            <p>
              <span className="font-medium text-[#1e1e2f]">Due:</span>{" "}
              {data.dueDate || "—"}
            </p>
          </div>
        </div>

        {/* From / To */}
        <div className="mt-8 grid grid-cols-2 gap-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              From
            </p>
            <p className="mt-1 text-sm font-medium text-[#1e1e2f]">
              {data.fromName || "Your Business"}
            </p>
            <p className="text-sm text-[#64748b]">
              {data.fromEmail || "you@example.com"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Bill To
            </p>
            <p className="mt-1 text-sm font-medium text-[#1e1e2f]">
              {data.toName || "Client Name"}
            </p>
            <p className="text-sm text-[#64748b]">
              {data.toEmail || "client@example.com"}
            </p>
          </div>
        </div>

        {/* Line items table */}
        <div className="mt-10">
          <div className="grid grid-cols-12 gap-4 border-b-2 border-[#e2e8f0] pb-2">
            <span className="col-span-5 text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Description
            </span>
            <span className="col-span-2 text-right text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Qty
            </span>
            <span className="col-span-3 text-right text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Unit Price
            </span>
            <span className="col-span-2 text-right text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Amount
            </span>
          </div>

          <div className="divide-y divide-[#e2e8f0]">
            {data.lineItems.map((item) => {
              const lineTotal =
                (item.quantity || 0) * (item.unitPrice || 0);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-4 py-3 text-sm"
                >
                  <span className="col-span-5 font-medium text-[#1e1e2f]">
                    {item.description || "—"}
                  </span>
                  <span className="col-span-2 text-right text-[#64748b]">
                    {item.quantity || 0}
                  </span>
                  <span className="col-span-3 text-right text-[#64748b]">
                    ${(item.unitPrice || 0).toFixed(2)}
                  </span>
                  <span className="col-span-2 text-right font-medium text-[#1e1e2f]">
                    ${lineTotal.toFixed(2)}
                  </span>
                </div>
              );
            })}

            {data.lineItems.length === 0 && (
              <p className="py-6 text-center text-sm text-[#94a3b8] italic">
                No line items
              </p>
            )}
          </div>
        </div>

        {/* Totals */}
        <div className="mt-6 ml-auto w-64 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#64748b]">Subtotal</span>
            <span className="font-medium text-[#1e1e2f]">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          {data.taxRate > 0 && (
            <div className="flex justify-between">
              <span className="text-[#64748b]">
                Tax ({data.taxRate}%)
              </span>
              <span className="font-medium text-[#1e1e2f]">
                ${taxAmount.toFixed(2)}
              </span>
            </div>
          )}
          {data.discount > 0 && (
            <div className="flex justify-between">
              <span className="text-[#64748b]">Discount</span>
              <span className="font-medium text-[#1e1e2f]">
                -${data.discount.toFixed(2)}
              </span>
            </div>
          )}
          <Separator className="bg-[#e2e8f0]" />
          <div className="flex justify-between text-base font-bold">
            <span className="text-[#1e1e2f]">Total</span>
            <span className="text-[#1e1e2f]">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Notes */}
        {data.notes && (
          <div className="mt-10 border-t border-[#e2e8f0] pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
              Notes
            </p>
            <p className="mt-2 text-sm text-[#64748b] whitespace-pre-wrap">
              {data.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <p className="mt-10 text-center text-[10px] text-[#94a3b8]">
          Crafted with InvoiceCraft — client-side only. No data leaves your
          device.
        </p>
      </div>
    </div>
  );
}