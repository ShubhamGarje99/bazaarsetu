"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, Package, AlertTriangle, ShoppingCart, ArrowRight, Users, RefreshCw } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { stores } from "@/lib/mock-data";
import { SellerMetricCard } from "@/components/seller/SellerMetricCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { day: "Mon", sales: 1200 },
  { day: "Tue", sales: 1900 },
  { day: "Wed", sales: 1500 },
  { day: "Thu", sales: 2400 },
  { day: "Fri", sales: 1800 },
  { day: "Sat", sales: 3200 },
  { day: "Sun", sales: 2800 },
];

export default function SellerDashboard() {
  const store = useAppStore();
  const catalog = store.productCatalog;
  const orders = store.orders;

  const sellerStore = stores[0];
  const storeProducts = catalog.filter((p) => p.storeId === sellerStore.id);

  const todayRevenue = 2840;
  const weekOrders = 24;
  const pendingOrders = orders.filter((o) => o.status === "placed" || o.status === "confirmed").length;
  const lowStock = storeProducts.filter((p) => p.stock < 10);

  const funnelData = [
    { label: "Views", value: 1200 },
    { label: "Add to Cart", value: 340 },
    { label: "Checkout", value: 120 },
    { label: "Purchase", value: 86 },
  ];

  return (
    <div className="min-h-screen bg-dark-background text-dark-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Seller Dashboard</h1>
            <p className="text-sm text-white/60">{sellerStore.name} · Indiranagar, Bengaluru</p>
          </div>
          <Link
            href="/seller/products"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 active:scale-95"
          >
            <RefreshCw size={14} /> Manage Products
          </Link>
        </div>

        {/* Metrics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SellerMetricCard label="Today's Revenue" value={formatPrice(todayRevenue)} icon={TrendingUp} trend="+12% vs yesterday" color="green" />
          <SellerMetricCard label="Orders This Week" value={`${weekOrders}`} icon={ShoppingCart} trend="+5 vs last week" color="blue" />
          <SellerMetricCard label="Pending Orders" value={`${pendingOrders}`} icon={Package} trend="Action needed" color="amber" />
          <SellerMetricCard label="Low Stock Alerts" value={`${lowStock.length}`} icon={AlertTriangle} trend="Restock soon" color="purple" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chart */}
          <div className="lg:col-span-2 rounded-2xl border border-dark-border bg-dark-card p-6">
            <h2 className="mb-1 text-sm font-bold text-white">Weekly Sales</h2>
            <p className="mb-4 text-xs text-white/50">Revenue trend over the last 7 days</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(142 76% 25%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(142 76% 25%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ background: "hsl(224 71% 8%)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="hsl(142 76% 25%)" fill="url(#salesGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="rounded-2xl border border-dark-border bg-dark-card p-6">
            <h2 className="mb-1 text-sm font-bold text-white">Conversion Funnel</h2>
            <p className="mb-4 text-xs text-white/50">From store view to purchase</p>
            <div className="space-y-4">
              {funnelData.map((f, i) => {
                const max = funnelData[0].value;
                const pct = (f.value / max) * 100;
                return (
                  <div key={f.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-white/70">{f.label}</span>
                      <span className="font-semibold text-white">{f.value}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: i * 0.15, duration: 0.8 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="mt-6 rounded-2xl border border-dark-border bg-dark-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Recent Orders</h2>
              <p className="text-xs text-white/50">Latest activity from your store</p>
            </div>
            <Link href="/seller/orders" className="text-xs font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 transition hover:bg-white/10">
                <div>
                  <p className="text-sm font-medium text-white">{order.id}</p>
                  <p className="text-xs text-white/50">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white">{formatPrice(order.total)}</span>
                  <StatusBadge status={order.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock */}
        {lowStock.length > 0 && (
          <div className="mt-6 rounded-2xl border border-dark-border bg-dark-card p-6">
            <div className="mb-4">
              <h2 className="text-sm font-bold text-white">Low Stock Alerts</h2>
              <p className="text-xs text-white/50">Items that need restocking soon</p>
            </div>
            <div className="space-y-3">
              {lowStock.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-amber-200">{p.name}</p>
                    <p className="text-xs text-amber-200/60">Only {p.stock} units left</p>
                  </div>
                  <Link href="/seller/products" className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 transition hover:bg-amber-500/30">
                    Restock
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
