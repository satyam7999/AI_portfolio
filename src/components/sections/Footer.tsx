"use client";

import { Heart } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-color)] px-4 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-1.5 text-sm text-muted">
          <span suppressHydrationWarning>© {year} {portfolio.name}.</span>
          <span className="hidden sm:inline">All rights reserved.</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <span>Built with</span>
          <Heart className="h-3.5 w-3.5 text-red-500" fill="currentColor" />
          <span>using Next.js & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
