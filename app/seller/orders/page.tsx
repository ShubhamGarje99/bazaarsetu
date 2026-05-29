"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, CheckCircle, Truck, Bell, Zap } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { products } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice } from "@/lib/utils";
import { SoundToggle } from "@/components/seller/SoundToggle";
import { Toast } from "@/components/shared/Toast";

export default function SellerOrdersPage() {
  const store = useAppStore();
  const orders = store.orders;
  const updateOrderStatus = store.updateOrderStatus;

  const [alertOrderId, setAlertOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState({ show: false, message: "" });

  const incoming = orders.filter((o) => o.status === "placed");
  const active = orders.filter((o) => o.status !== "placed" && o.status !== "delivered");

  const showToast = (message: string) => {
    setToast({ show: true, message });
  };

  const handleAccept = (orderId: string) => {
    updateOrderStatus(orderId, "confirmed");
    setAlertOrderId(orderId);
    showToast(`Order ${orderId} accepted`);
    setTimeout(() => setAlertOrderId(null), 3000);
  };

  const handleShip = (orderId: string) => {
    updateOrderStatus(orderId, "shipped");
    showToast(`Order ${orderId} marked as shipped`);
  };

  return (
    <div className="min-h-screen bg-dark-background text-dark-foreground">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Orders</h1>
            <p className="text-sm text-white/60">Manage incoming and active orders</p>
          </div>
          <SoundToggle />
        </div>

        {/* Incoming Orders */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-sm font-bold text-white">Incoming Orders</h2>
            {incoming.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {incoming.length}
              </span>
            )}
          </div>
          {incoming.length === 0 ? (
            <div className="rounded-2xl border border-dark-border bg-dark-card p-10 text-center">
              <Package size={36} className="mx-auto mb-3 text-white/15" />
              <p className="text-sm font-medium text-white/40">No new orders right now</p>
              <p className="mt-1 text-xs text-white/30">New orders will appear here instantly</p>
            </div>
          ) : (
            <div className="space-y-3">
              {incoming.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`relative rounded-2xl border p-5 transition ${
                    alertOrderId === order.id
                      ? "border-primary bg-primary/10"
                      : "border-dark-border bg-dark-card"
                  }`}
                >
                  {alertOrderId === order.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-glow"
                    >
                      <Bell size={14} />
                    </motion.div>
                  )}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{order.id}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="mt-1 text-xs text-white/50">
                        {order.items.length} items · {formatPrice(order.total)}
                      </p>
                      <div className="mt-2 space-y-1">
                        {order.items.map((item) => {
                          const product = products.find((p) => p.id === item.productId);
                          return (
                            <p key={item.productId} className="text-xs text-white/70">
                              {product?.name} <span className="text-white/40">x {item.quantity}</span>
                            </p>
                          );
                        })}
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAccept(order.id)}
                      className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90"
                    >
                      <CheckCircle size={18} />
                      Accept Order
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Active Orders */}
        <div>
          <h2 className="mb-3 text-sm font-bold text-white">Active Orders</h2>
          {active.length === 0 ? (
            <div className="rounded-2xl border border-dark-border bg-dark-card p-10 text-center">
              <Truck size={36} className="mx-auto mb-3 text-white/15" />
              <p className="text-sm font-medium text-white/40">No active orders</p>
            </div>
          ) : (
            <div className="space-y-3">
              {active.map((order) => (
                <div key={order.id} className="rounded-2xl border border-dark-border bg-dark-card p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{order.id}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="mt-1 text-xs text-white/50">{formatPrice(order.total)}</p>
                    </div>
                    {order.status === "confirmed" && (
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleShip(order.id)}
                        className="flex items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-secondary/90"
                      >
                        <Truck size={18} />
                        Mark as Shipped
                      </motion.button>
                    )}
                    {order.status === "shipped" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-300 border border-blue-500/20">
                        <Zap size={12} /> Out for delivery
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Toast message={toast.message} visible={toast.show} onClose={() => setToast({ show: false, message: "" })} />
    </div>
  );
}
