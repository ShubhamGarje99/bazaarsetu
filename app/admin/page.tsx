"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IndianRupee, ShoppingBag, Store, AlertCircle, TrendingUp, ArrowRight } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { stores } from "@/lib/mock-data";
import { AdminMetricCard } from "@/components/admin/AdminMetricCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const salesData = [
  { month: "Jan", sales: 42000 },
  { month: "Feb", sales: 58000 },
  { month: "Mar", sales: 49000 },
  { month: "Apr", sales: 72000 },
  { month: "May", sales: 65000 },
];

const categoryData = [
  { name: "Grocery", value: 35 },
  { name: "Bakery", value: 20 },
  { name: "Fresh", value: 25 },
  { name: "Pharma", value: 12 },
  { name: "Electronics", value: 8 },
];

const COLORS = ["hsl(142 76% 25%)", "hsl(35 92% 55%)", "hsl(200 80% 50%)", "hsl(280 70% 60%)", "hsl(0 70% 60%)"];

export default function AdminDashboard() {
  const store = useAppStore();
  const orders = store.orders;
  const vendors = stores;
  const pendingVendors = store.vendorApplications.filter((v) => v.status === "pending");
  const refunds = store.refunds;

  const totalSales = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const totalVendors = vendors.length;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-foreground">Command Center</h1>
          <p className="text-sm text-muted-foreground">Platform overview, analytics, and control</p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AdminMetricCard label="Total Sales" value={formatPrice(totalSales)} icon={IndianRupee} color="bg-emerald-500/10 text-emerald-700" />
          <AdminMetricCard label="Total Orders" value={`${totalOrders}`} icon={ShoppingBag} color="bg-blue-500/10 text-blue-700" />
          <AdminMetricCard label="Active Vendors" value={`${totalVendors}`} icon={Store} color="bg-purple-500/10 text-purple-700" />
          <AdminMetricCard label="Pending Approvals" value={`${pendingVendors.length}`} icon={AlertCircle} color="bg-amber-500/10 text-amber-700" />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-foreground">Sales Trend</h2>
                <p className="text-xs text-muted-foreground">Monthly gross merchandise value</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <XAxis dataKey="month" stroke="#e5e7eb" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis stroke="#e5e7eb" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px" }} />
                  <Bar dataKey="sales" fill="hsl(142 76% 25%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
            <div className="mb-4">
              <h2 className="text-sm font-bold text-foreground">Category Share</h2>
              <p className="text-xs text-muted-foreground">Revenue distribution by category</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" stroke="none">
                    {categoryData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Vendors */}
        <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-foreground">Top Vendors</h2>
              <p className="text-xs text-muted-foreground">By estimated sales volume</p>
            </div>
            <Link href="/admin/vendors" className="text-xs font-semibold text-primary hover:underline">Manage all</Link>
          </div>
          <div className="space-y-3">
            {vendors.slice(0, 4).map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 transition hover:bg-primary/5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{v.name}</p>
                    <p className="text-xs text-muted-foreground">{v.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{formatPrice(Math.round(v.rating * 1200))}</p>
                  <p className="text-xs text-muted-foreground">Est. sales</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Refund Requests */}
        {refunds.length > 0 && (
          <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-foreground">Refund Requests</h2>
                <p className="text-xs text-muted-foreground">Pending and processed refunds</p>
              </div>
              <Link href="/admin/refunds" className="text-xs font-semibold text-primary hover:underline">Review all</Link>
            </div>
            <div className="space-y-3">
              {refunds.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-xl bg-muted px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.id}</p>
                    <p className="text-xs text-muted-foreground">{r.reason}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{formatPrice(r.amount)}</span>
                    <StatusBadge status={r.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
