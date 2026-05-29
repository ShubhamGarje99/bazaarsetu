"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface AdminMetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color?: string;
}

export function AdminMetricCard({ label, value, icon: Icon, color = "bg-blue-500/10 text-blue-400" }: AdminMetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-white p-5 shadow-soft"
    >
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
        <Icon size={20} />
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="mt-1 text-xs font-medium text-muted-foreground">{label}</p>
    </motion.div>
  );
}
