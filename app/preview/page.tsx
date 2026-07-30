"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import AppSidebar from "@/components/AppSidebar";
import InvoicePreview from "@/components/InvoicePreview";
import DownloadButton from "@/components/DownloadButton";
import type { InvoiceData } from "@/components/InvoiceForm";
import { Separator } from "@/components/ui/separator";
import { FileText } from "lucide-react";

const STORAGE_KEY = "invoicecraft-draft";

function loadDraft(): InvoiceData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export default function PreviewPage() {
  const [data, setData] = useState<InvoiceData | null>(null);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setData(draft);
    }

    const handleStorage = () => {
      const updated = loadDraft();
      if (updated) setData(updated);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const subtotal = useMemo(
    () =>
      data?.lineItems.reduce(
        (sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0),
        0
      ) ?? 0,
    [data]
  );

  const taxAmount = useMemo(
    () => subtotal * ((data?.taxRate ?? 0) / 100),
    [subtotal, data]
  );

  const total = useMemo(
    () => subtotal + taxAmount - (data?.discount ?? 0),
    [subtotal, taxAmount, data]
  );

  return (
    <div className="flex min-h-screen">
      <AppSidebar />

      <main className="flex-1 pl-52 lg:pl-56">
        <div className="mx-auto max-w-2xl px-6 py-8">
          {/* Page header */}
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[hsl(var(--primary))]" />
              <h2 className="text-lg font-semibold tracking-tight text-[hsl(var(--foreground))]">
                Download Preview
              </h2>
            </div>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              Review your invoice before downloading. Everything stays on your
              device.
            </p>
          </div>

          {data ? (
            <>
              {/* Summary sheet */}
              <div className="workbench-panel mb-6 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                  Summary
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-[hsl(var(--muted-foreground))]">
                      Invoice #
                    </span>
                    <p className="font-medium text-[hsl(var(--foreground))]">
                      {data.invoiceNumber || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[hsl(var(--muted-foreground))]">
                      Date
                    </span>
                    <p className="font-medium text-[hsl(var(--foreground))]">
                      {data.date || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[hsl(var(--muted-foreground))]">
                      Bill To
                    </span>
                    <p className="font-medium text-[hsl(var(--foreground))]">
                      {data.toName || "—"}
                    </p>
                  </div>
                  <div>
                    <span className="text-[hsl(var(--muted-foreground))]">
                      Total
                    </span>
                    <p className="font-semibold text-[hsl(var(--foreground))] text-base">
                      ${total.toFixed(2)}
                    </p>
                  </div>
                </div>
                <Separator className="my-4" />
                <p className="text-[11px] text-[hsl(var(--muted-foreground))]">
                  <span className="font-medium text-[hsl(var(--foreground))]">
                    {data.lineItems.length}
                  </span>{" "}
                  line item
                  {data.lineItems.length !== 1 ? "s" : ""} · Subtotal: $
                  {subtotal.toFixed(2)}
                  {data.taxRate > 0 ? ` · Tax: ${data.taxRate}%` : ""}
                  {data.discount > 0
                    ? ` · Discount: $${data.discount.toFixed(2)}`
                    : ""}
                </p>
              </div>

              {/* Own Your Data note */}
              <div className="mb-6 rounded-lg bg-[hsl(var(--secondary))] p-4 ring-1 ring-[hsl(var(--border))] flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))/20]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[hsl(var(--primary))]"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[hsl(var(--foreground))]">
                    Own Your Data
                  </p>
                  <p className="text-[11px] text-[hsl(var(--muted-foreground))]">
                    PDF saved locally, never uploaded. This invoice never leaves
                    your device.
                  </p>
                </div>
              </div>

              {/* Full invoice preview */}
              <div className="mb-6 max-h-[600px] overflow-auto rounded-xl ring-1 ring-[hsl(var(--border))]">
                <InvoicePreview data={data} />
              </div>

              {/* Download */}
              <DownloadButton data={data} />

              {/* Craft the Details note */}
              <div className="mt-6 rounded-lg border border-[hsl(var(--border))] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                  Craft the Details
                </p>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                  Auto-calculated totals, taxes, and discounts are applied
                  precisely. Adjust line items on the Workbench and return here
                  to download.
                </p>
              </div>
            </>
          ) : (
            <div className="workbench-panel flex flex-col items-center justify-center p-12 text-center">
              <FileText className="mb-4 h-10 w-10 text-[hsl(var(--muted-foreground))]" />
              <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                No invoice draft found
              </p>
              <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                Head to the Workbench to create your first invoice. It will
                appear here automatically.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}