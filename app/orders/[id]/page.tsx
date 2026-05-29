"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Package, ArrowLeft, MapPin, Truck, CheckCircle2, Zap, Clock } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { stores, products } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice, formatDate } from "@/lib/utils";
import { useState, useEffect } from "react";

const statusSteps = [
  { key: "placed" as const, label: "Order Placed", icon: Package, desc: "Your order has been received" },
  { key: "confirmed" as const, label: "Confirmed", icon: CheckCircle2, desc: "Seller has accepted your order" },
  { key: "shipped" as const, label: "Out for Delivery", icon: Truck, desc: "Rider is on the way" },
  { key: "delivered" as const, label: "Delivered", icon: CheckCircle2, desc: "Enjoy your purchase" },
];

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const orders = useAppStore((s) => s.orders);
  const updateOrderStatus = useAppStore((s) => s.updateOrderStatus);
  const order = orders.find((o) => o.id === id);

  const [riderPos, setRiderPos] = useState(0);

  useEffect(() => {
    if (order?.status === "shipped") {
      const interval = setInterval(() => {
        setRiderPos((p) => (p >= 100 ? 0 : p + 0.5));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [order?.status]);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground">Order not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">Check your orders list for valid order IDs.</p>
        <Link href="/orders" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white">
          <ArrowLeft size={16} /> Back to orders
        </Link>
      </div>
    );
  }

  const currentStep = statusSteps.findIndex((s) => s.key === order.status);

  const speedRun = () => {
    if (order.status === "placed") updateOrderStatus(order.id, "confirmed");
    else if (order.status === "confirmed") updateOrderStatus(order.id, "shipped");
    else if (order.status === "shipped") updateOrderStatus(order.id, "delivered");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/orders" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground">
        <ArrowLeft size={16} /> Back to orders
      </Link>

      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{order.id}</h1>
          <p className="text-sm text-muted-foreground">Placed on {formatDate(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Timeline */}
      <div className="mb-8 rounded-2xl border border-border bg-white p-6 shadow-soft">
        <h2 className="mb-5 text-sm font-bold text-foreground">Delivery Status</h2>
        <div className="relative">
          <div className="absolute left-5 top-8 bottom-8 w-0.5 bg-muted sm:left-6" />
          <div
            className="absolute left-5 top-8 w-0.5 bg-primary transition-all sm:left-6"
            style={{ height: `${(currentStep / (statusSteps.length - 1)) * 100}%` }}
          />
          <div className="space-y-6">
            {statusSteps.map((step, idx) => {
              const Icon = step.icon;
              const done = idx <= currentStep;
              const active = idx === currentStep;
              return (
                <div key={step.key} className="relative flex items-start gap-4">
                  <div
                    className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 transition sm:h-12 sm:w-12 ${
                      done ? "border-primary bg-primary text-white" : "border-muted bg-white text-muted-foreground"
                    } ${active ? "ring-4 ring-primary/20" : ""}`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="pt-1">
                    <p className={`text-sm font-bold ${done ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.desc}</p>
                    {active && order.status === "shipped" && (
                      <p className="mt-1 text-xs font-medium text-primary">Estimated arrival in 18 min</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {order.status === "shipped" && (
          <div className="mt-6">
            <div className="relative h-32 overflow-hidden rounded-xl border border-border bg-emerald-50">
              <svg className="h-full w-full" viewBox="0 0 400 120">
                <rect width="400" height="120" fill="#f0fdf4" />
                <path d="M0 80 Q100 60 200 70 T400 60" stroke="hsl(142 76% 25%)" strokeWidth="3" fill="none" />
                <circle cx="50" cy="30" r="3" fill="#86efac" opacity="0.5" />
                <circle cx="120" cy="20" r="4" fill="#86efac" opacity="0.3" />
                <circle cx="280" cy="25" r="3" fill="#86efac" opacity="0.4" />
                <rect x="20" y="70" width="30" height="20" rx="4" fill="hsl(142 76% 25%)" opacity="0.3" />
                <rect x="350" y="50" width="30" height="25" rx="4" fill="hsl(142 76% 25%)" opacity="0.3" />
                <g transform={`translate(${20 + riderPos * 3.3}, 55)`}>
                  <rect x="0" y="5" width="24" height="12" rx="6" fill="hsl(142 76% 25%)" />
                  <circle cx="6" cy="20" r="4" fill="#334155" />
                  <circle cx="18" cy="20" r="4" fill="#334155" />
                </g>
              </svg>
              <div className="absolute bottom-2 left-3 flex items-center gap-1.5 text-xs font-bold text-primary">
                <Truck size={12} /> Rider is on the way
              </div>
            </div>
          </div>
        )}

        {order.status !== "delivered" && (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={speedRun}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3 text-sm font-bold text-white shadow-soft transition hover:bg-secondary/90"
          >
            <Zap size={16} />
            {order.status === "placed" ? "Demo: Confirm Order" : order.status === "confirmed" ? "Demo: Mark Shipped" : "Demo: Mark Delivered"}
          </motion.button>
        )}
      </div>

      {/* Items */}
      <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
        <h2 className="mb-4 text-sm font-bold text-foreground">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const store = product ? stores.find((s) => s.id === product.storeId) : undefined;
            return (
              <div key={item.productId} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{product?.name}</p>
                  <p className="text-xs text-muted-foreground">{store?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{formatPrice(item.price)} x {item.quantity}</p>
                  <p className="text-xs font-bold text-foreground">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-5 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatPrice(order.total - order.deliveryFee - order.platformFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery fee</span>
            <span className="font-medium">{formatPrice(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Platform fee</span>
            <span className="font-medium">{formatPrice(order.platformFee)}</span>
          </div>
          <div className="mt-2 flex justify-between text-base font-bold">
            <span>Total paid</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-muted p-3">
          <MapPin size={16} className="mt-0.5 text-primary" />
          <div>
            <p className="text-xs font-bold text-foreground">Delivery Address</p>
            <p className="text-xs text-muted-foreground">{order.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
