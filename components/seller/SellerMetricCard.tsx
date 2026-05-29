"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SellerMetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  color?: "green" | "amber" | "blue" | "purple";
}

const colorMap = {
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export function SellerMetricCard({ label, value, icon: Icon, trend, color = "green" }: SellerMetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-2xl border p-5 backdrop-blur-sm",
        "bg-white/5 border-white/10",
        colorMap[color]
      )}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
        <Icon size={20} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-xs font-medium text-white/60">{label}</p>
      {trend && <p className="mt-1 text-[10px] text-white/40">{trend}</p>}
    </motion.div>
  );
}
