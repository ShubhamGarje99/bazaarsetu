"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Package, ChevronRight, Clock } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { products } from "@/lib/mock-data";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice, formatDate } from "@/lib/utils";

export default function OrdersPage() {
  const orders = useAppStore((s) => s.orders);
  const catalog = useAppStore((s) => s.productCatalog);

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">My Orders</h1>
        <p className="mb-6 text-sm text-muted-foreground">Track and manage your purchases.</p>
        <EmptyState type="orders" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
        <p className="text-sm text-muted-foreground">Track and manage your purchases.</p>
      </div>

      <div className="space-y-4">
        {orders.map((order, i) => {
          const firstItem = order.items[0];
          const product = catalog.find((p) => p.id === firstItem?.productId);
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/orders/${order.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft transition hover:shadow-glass"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <Package size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{order.id}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {formatDate(order.createdAt)} · {order.items.length} item{order.items.length > 1 ? "s" : ""}
                  </p>
                  {product && (
                    <p className="mt-1 truncate text-xs text-muted-foreground">{product.name}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{formatPrice(order.total)}</p>
                  <ChevronRight size={16} className="ml-auto mt-1 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
