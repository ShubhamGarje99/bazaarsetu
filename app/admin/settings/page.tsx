"use client";

import { motion } from "framer-motion";
import { Sliders, Info } from "lucide-react";
import { useAppStore } from "@/store/app-store";

export default function AdminSettingsPage() {
  const commissionRate = useAppStore((s) => s.commissionRate);
  const setCommissionRate = useAppStore((s) => s.setCommissionRate);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage platform configuration and commission.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-soft"
        >
          <div className="mb-4 flex items-center gap-2">
            <Sliders size={18} className="text-primary" />
            <h2 className="text-sm font-bold text-foreground">Platform Commission</h2>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
            Set the global commission percentage deducted from each seller order. This affects earnings calculations across all vendor dashboards in real time.
          </p>

          <div className="flex items-center gap-5">
            <input
              type="range"
              min={0}
              max={30}
              step={0.5}
              value={commissionRate}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <span className="w-20 shrink-0 rounded-xl bg-primary/10 px-3 py-2 text-center text-2xl font-bold text-primary">{commissionRate}%</span>
          </div>

          <div className="mt-3 flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span>15%</span>
            <span>30%</span>
          </div>

          <div className="mt-6 rounded-xl bg-muted p-4">
            <div className="flex items-start gap-2">
              <Info size={16} className="mt-0.5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">Example impact</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  On a ₹1,000 order, the seller will receive <span className="font-bold text-foreground">₹{(1000 * (1 - commissionRate / 100)).toFixed(0)}</span> after {commissionRate}% commission is deducted.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
