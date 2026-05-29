"use client";

import { useAppStore } from "@/store/app-store";
import { motion } from "framer-motion";
import { IndianRupee, TrendingUp, Wallet, ArrowDownLeft, Percent } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const weeklyEarnings = [
  { day: "Mon", net: 980, commission: 120 },
  { day: "Tue", net: 1450, commission: 180 },
  { day: "Wed", net: 1100, commission: 140 },
  { day: "Thu", net: 1920, commission: 240 },
  { day: "Fri", net: 1500, commission: 190 },
  { day: "Sat", net: 2650, commission: 320 },
  { day: "Sun", net: 2300, commission: 290 },
];

const payouts = [
  { id: "PAY-001", amount: 4200, date: "2026-05-20", status: "completed" },
  { id: "PAY-002", amount: 5600, date: "2026-05-13", status: "completed" },
  { id: "PAY-003", amount: 3100, date: "2026-05-06", status: "completed" },
];

export default function SellerEarningsPage() {
  const commissionRate = useAppStore((s) => s.commissionRate);

  const totalRevenue = weeklyEarnings.reduce((s, d) => s + d.net + d.commission, 0);
  const totalCommission = weeklyEarnings.reduce((s, d) => s + d.commission, 0);
  const netEarnings = totalRevenue - totalCommission;

  return (
    <div className="min-h-screen bg-dark-background text-dark-foreground">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-white">Earnings</h1>
          <p className="text-sm text-white/60">Platform commission: {commissionRate}% · Deducted automatically</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-dark-border bg-dark-card p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <IndianRupee size={20} />
            </div>
            <p className="text-2xl font-bold text-white">{formatPrice(totalRevenue)}</p>
            <p className="text-xs text-white/60">Total Revenue</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-dark-border bg-dark-card p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
              <Percent size={20} />
            </div>
            <p className="text-2xl font-bold text-white">{formatPrice(totalCommission)}</p>
            <p className="text-xs text-white/60">Commission Deducted ({commissionRate}%)</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-dark-border bg-dark-card p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Wallet size={20} />
            </div>
            <p className="text-2xl font-bold text-white">{formatPrice(netEarnings)}</p>
            <p className="text-xs text-white/60">Net Earnings</p>
          </motion.div>
        </div>

        <div className="mt-6 rounded-2xl border border-dark-border bg-dark-card p-6">
          <h2 className="mb-1 text-sm font-bold text-white">Weekly Revenue Breakdown</h2>
          <p className="mb-4 text-xs text-white/50">Net earnings vs commission deducted per day</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyEarnings}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <Tooltip contentStyle={{ background: "hsl(224 71% 8%)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
                <Legend wrapperStyle={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }} />
                <Bar dataKey="net" name="Net Earnings" fill="hsl(142 76% 25%)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="commission" name="Commission" fill="hsl(35 92% 55%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-dark-border bg-dark-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Payout History</h2>
              <p className="text-xs text-white/50">Settlements to your bank account</p>
            </div>
          </div>
          <div className="space-y-3">
            {payouts.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <ArrowDownLeft size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{p.id}</p>
                    <p className="text-xs text-white/50">{p.date}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-emerald-400">{formatPrice(p.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
