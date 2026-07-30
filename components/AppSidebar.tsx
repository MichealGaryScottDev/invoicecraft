"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { FileText, Download } from "lucide-react";
import Link from "next/link";

export default function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-52 lg:w-56 flex-col bg-[hsl(var(--background))] border-r border-[hsl(var(--border))]">
      {/* Logo + Product name */}
      <div className="flex h-14 items-center gap-3 px-4 border-b border-[hsl(var(--border))]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))] overflow-hidden">
          <Image
            src="/logo.svg"
            alt="InvoiceCraft logo"
            width={24}
            height={24}
            className="h-6 w-6"
          />
        </div>
        <span className="text-sm font-semibold tracking-tight text-[hsl(var(--foreground))]">
          InvoiceCraft
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <Link
          href="/"
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isActive("/")
              ? "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]"
          }`}
        >
          <FileText className="h-4 w-4 flex-shrink-0" />
          Workbench
        </Link>
        <Link
          href="/preview"
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isActive("/preview")
              ? "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]"
          }`}
        >
          <Download className="h-4 w-4 flex-shrink-0" />
          Download Preview
        </Link>
      </nav>

      {/* Footer muted text */}
      <div className="border-t border-[hsl(var(--border))] px-4 py-3">
        <p className="text-[11px] text-[hsl(var(--muted-foreground))] leading-tight">
          Client-side only.
          <br />
          No data leaves your device.
        </p>
      </div>
    </aside>
  );
}