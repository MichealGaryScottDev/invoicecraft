"use client";

import { useCallback, useState } from "react";
import AppSidebar from "@/components/AppSidebar";
import InvoiceForm from "@/components/InvoiceForm";
import InvoicePreview from "@/components/InvoicePreview";
import type { InvoiceData } from "@/components/InvoiceForm";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

  const handleFormChange = useCallback((data: InvoiceData) => {
    setInvoiceData(data);
  }, []);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />

      {/* Main content area: split panes */}
      <main className="flex-1 pl-52 lg:pl-56">
        <div className="flex h-screen">
          {/* Left pane: Invoice form */}
          <div className="w-[420px] xl:w-[480px] overflow-y-auto border-r border-[hsl(var(--border))] p-5 xl:p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold tracking-tight text-[hsl(var(--foreground))]">
                The Workbench
              </h2>
              <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                Edit your invoice — preview updates live on the right.
              </p>
            </div>

            <InvoiceForm onChange={handleFormChange} />

            <Separator className="my-6" />

            {/* Zero Setup CTA note */}
            <div className="rounded-lg bg-[hsl(var(--secondary))] p-4 text-center ring-1 ring-[hsl(var(--border))]">
              <p className="text-xs font-semibold text-[hsl(var(--foreground))]">
                Zero Setup
              </p>
              <p className="mt-1 text-[11px] text-[hsl(var(--muted-foreground))]">
                No accounts, no sign-ups. Your draft saves automatically to this
                device.
              </p>
            </div>
          </div>

          {/* Right pane: Live preview */}
          <div className="flex-1 overflow-hidden bg-[hsl(var(--background))]">
            <div className="flex h-full flex-col">
              {/* Minimal top bar for preview */}
              <div className="flex h-10 items-center justify-between border-b border-[hsl(var(--border))] px-5">
                <span className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
                  Live Preview
                </span>
                <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
                  Client-side · No data uploaded
                </span>
              </div>

              <div className="flex-1 overflow-auto p-4">
                {invoiceData ? (
                  <InvoicePreview data={invoiceData} />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-[hsl(var(--muted-foreground))]">
                    Loading...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}