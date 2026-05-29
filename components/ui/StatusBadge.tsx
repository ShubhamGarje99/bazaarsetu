"use client";

import { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: OrderStatus | string;
  className?: string;
}

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
  placed: { bg: "bg-blue-100", text: "text-blue-700", label: "Placed" },
  confirmed: { bg: "bg-amber-100", text: "text-amber-700", label: "Confirmed" },
  shipped: { bg: "bg-purple-100", text: "text-purple-700", label: "Shipped" },
  delivered: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Delivered" },
  pending: { bg: "bg-slate-100", text: "text-slate-700", label: "Pending" },
  approved: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Approved" },
  rejected: { bg: "bg-red-100", text: "text-red-700", label: "Rejected" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { bg: "bg-gray-100", text: "text-gray-700", label: status };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", config.bg, config.text, className)}>
      {config.label}
    </span>
  );
}
