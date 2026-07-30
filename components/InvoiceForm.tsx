"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Save } from "lucide-react";

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  fromName: string;
  fromEmail: string;
  toName: string;
  toEmail: string;
  notes: string;
  taxRate: number;
  discount: number;
  lineItems: LineItem[];
}

const STORAGE_KEY = "invoicecraft-draft";

const defaultInvoice: InvoiceData = {
  invoiceNumber: "INV-001",
  date: new Date().toISOString().split("T")[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0],
  fromName: "Jane Cooper",
  fromEmail: "jane@example.com",
  toName: "Acme Corp",
  toEmail: "billing@acmecorp.com",
  notes: "Thank you for your business!",
  taxRate: 0,
  discount: 0,
  lineItems: [
    {
      id: "1",
      description: "Web design — homepage redesign",
      quantity: 1,
      unitPrice: 2500.0,
    },
    {
      id: "2",
      description: "Development — landing page build (5 pages)",
      quantity: 1,
      unitPrice: 1800.0,
    },
    {
      id: "3",
      description: "Copywriting — product descriptions",
      quantity: 3,
      unitPrice: 350.0,
    },
  ],
};

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

function loadDraft(): InvoiceData {
  if (typeof window === "undefined") return defaultInvoice;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...defaultInvoice, ...parsed };
    }
  } catch {
    // ignore
  }
  return defaultInvoice;
}

interface InvoiceFormProps {
  onChange: (data: InvoiceData) => void;
}

export default function InvoiceForm({ onChange }: InvoiceFormProps) {
  const [data, setData] = useState<InvoiceData>(loadDraft);

  // Notify parent on data change, debounce saving to localStorage
  useEffect(() => {
    onChange(data);
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, 400);
    return () => clearTimeout(timer);
  }, [data, onChange]);

  const updateField = useCallback(
    <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
      setData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const addLineItem = () => {
    setData((prev) => ({
      ...prev,
      lineItems: [
        ...prev.lineItems,
        { id: generateId(), description: "", quantity: 1, unitPrice: 0 },
      ],
    }));
  };

  const removeLineItem = (id: string) => {
    setData((prev) => ({
      ...prev,
      lineItems: prev.lineItems.filter((item) => item.id !== id),
    }));
  };

  const updateLineItem = (
    id: string,
    field: keyof LineItem,
    value: string | number
  ) => {
    setData((prev) => ({
      ...prev,
      lineItems: prev.lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Invoice meta */}
      <div>
        <Label className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
          Invoice Details
        </Label>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div>
            <Label
              htmlFor="inv-number"
              className="text-xs text-[hsl(var(--muted-foreground))]"
            >
              Number
            </Label>
            <Input
              id="inv-number"
              value={data.invoiceNumber}
              onChange={(e) => updateField("invoiceNumber", e.target.value)}
              className="mt-1 h-9 text-sm"
            />
          </div>
          <div>
            <Label
              htmlFor="inv-date"
              className="text-xs text-[hsl(var(--muted-foreground))]"
            >
              Date
            </Label>
            <Input
              id="inv-date"
              type="date"
              value={data.date}
              onChange={(e) => updateField("date", e.target.value)}
              className="mt-1 h-9 text-sm"
            />
          </div>
          <div>
            <Label
              htmlFor="inv-due"
              className="text-xs text-[hsl(var(--muted-foreground))]"
            >
              Due
            </Label>
            <Input
              id="inv-due"
              type="date"
              value={data.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
              className="mt-1 h-9 text-sm"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* From / To */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
            From
          </Label>
          <div className="mt-3 space-y-2">
            <Input
              placeholder="Your name / business"
              value={data.fromName}
              onChange={(e) => updateField("fromName", e.target.value)}
              className="h-9 text-sm"
            />
            <Input
              placeholder="Your email"
              value={data.fromEmail}
              onChange={(e) => updateField("fromEmail", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
        </div>
        <div>
          <Label className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
            To
          </Label>
          <div className="mt-3 space-y-2">
            <Input
              placeholder="Client name / business"
              value={data.toName}
              onChange={(e) => updateField("toName", e.target.value)}
              className="h-9 text-sm"
            />
            <Input
              placeholder="Client email"
              value={data.toEmail}
              onChange={(e) => updateField("toEmail", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Line items */}
      <div>
        <div className="flex items-center justify-between">
          <Label className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide">
            Line Items
          </Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={addLineItem}
            className="h-7 px-2 text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
          >
            <Plus className="mr-1 h-3 w-3" />
            Add
          </Button>
        </div>

        <div className="mt-3 space-y-2">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-2 px-3">
            <span className="col-span-5 text-[10px] font-medium text-[hsl(var(--muted-foreground))] uppercase">
              Description
            </span>
            <span className="col-span-2 text-[10px] font-medium text-[hsl(var(--muted-foreground))] uppercase text-right">
              Qty
            </span>
            <span className="col-span-3 text-[10px] font-medium text-[hsl(var(--muted-foreground))] uppercase text-right">
              Price
            </span>
            <span className="col-span-2 text-[10px] font-medium text-[hsl(var(--muted-foreground))] uppercase text-right">
              Total
            </span>
          </div>

          {data.lineItems.map((item) => {
            const lineTotal = (item.quantity || 0) * (item.unitPrice || 0);
            return (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-center rounded-lg bg-[hsl(var(--secondary))] px-3 py-2 ring-1 ring-[hsl(var(--border))] transition-colors hover:bg-[hsl(var(--secondary))/80]"
              >
                <div className="col-span-5">
                  <Input
                    placeholder="Item description"
                    value={item.description}
                    onChange={(e) =>
                      updateLineItem(item.id, "description", e.target.value)
                    }
                    className="h-8 border-0 bg-transparent p-0 text-sm shadow-none ring-0 focus-visible:ring-0"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(
                        item.id,
                        "quantity",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="h-8 border-0 bg-transparent p-0 text-sm text-right shadow-none ring-0 focus-visible:ring-0"
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={item.unitPrice}
                    onChange={(e) =>
                      updateLineItem(
                        item.id,
                        "unitPrice",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    className="h-8 border-0 bg-transparent p-0 text-sm text-right shadow-none ring-0 focus-visible:ring-0"
                  />
                </div>
                <div className="col-span-1 text-right text-sm font-medium text-[hsl(var(--foreground))]">
                  ${lineTotal.toFixed(2)}
                </div>
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    className="rounded p-1 text-[hsl(var(--muted-foreground))] hover:text-red-400 transition-colors"
                    aria-label="Remove line item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {data.lineItems.length === 0 && (
            <p className="px-3 py-6 text-center text-xs text-[hsl(var(--muted-foreground))]">
              No line items. Click &quot;Add&quot; to start.
            </p>
          )}
        </div>
      </div>

      <Separator />

      {/* Tax, Discount, Notes */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label
            htmlFor="tax-rate"
            className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide"
          >
            Tax rate (%)
          </Label>
          <Input
            id="tax-rate"
            type="number"
            step="0.01"
            min="0"
            max="100"
            value={data.taxRate}
            onChange={(e) =>
              updateField("taxRate", parseFloat(e.target.value) || 0)
            }
            className="mt-2 h-9 text-sm"
          />
        </div>
        <div>
          <Label
            htmlFor="discount"
            className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide"
          >
            Discount ($)
          </Label>
          <Input
            id="discount"
            type="number"
            step="0.01"
            min="0"
            value={data.discount}
            onChange={(e) =>
              updateField("discount", parseFloat(e.target.value) || 0)
            }
            className="mt-2 h-9 text-sm"
          />
        </div>
      </div>

      <div>
        <Label
          htmlFor="notes"
          className="text-[11px] font-medium text-[hsl(var(--muted-foreground))] uppercase tracking-wide"
        >
          Notes
        </Label>
        <Textarea
          id="notes"
          rows={3}
          value={data.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          className="mt-2 text-sm resize-none"
          placeholder="Payment terms, thank you note..."
        />
      </div>
    </div>
  );
}