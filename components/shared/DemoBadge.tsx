"use client";

import { FlaskConical } from "lucide-react";

export function DemoBadge() {
  return (
    <div className="fixed bottom-4 right-4 z-[90] flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/90 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-sm">
      <FlaskConical size={12} />
      Sandbox Mode
    </div>
  );
}
