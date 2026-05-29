"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, AlertTriangle, Store, Truck } from "lucide-react";
import { useAppStore, getCartTotal } from "@/store/app-store";
import { stores } from "@/lib/mock-data";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatPrice } from "@/lib/utils";
import { isWithinDeliveryRadius } from "@/lib/geo";

export default function CartPage() {
  const cart = useAppStore((s) => s.cart);
  const updateQuantity = useAppStore((s) => s.updateQuantity);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const store = useAppStore();

  const { subtotal, deliveryFee, platformFee, grandTotal, vendorItems } = getCartTotal(store);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground">Your Cart</h1>
        <p className="mb-6 text-sm text-muted-foreground">One checkout, multiple local vendors.</p>
        <EmptyState type="cart" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-foreground">Your Cart</h1>
        <p className="text-sm text-muted-foreground">One checkout, multiple local vendors.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Vendor-wise items */}
        <div className="lg:col-span-2 space-y-5">
          {Object.entries(vendorItems).map(([storeId, data], idx) => {
            const store = stores.find((s) => s.id === storeId);
            const outside = store && !isWithinDeliveryRadius(store.lat, store.lng);
            return (
              <motion.div
                key={storeId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-border bg-white p-5 shadow-soft"
              >
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Store size={14} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{store?.name}</h3>
                      <p className="text-xs text-muted-foreground">{store?.distance} km away · {store?.category}</p>
                    </div>
                  </div>
                  {outside ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700 border border-amber-100">
                      <AlertTriangle size={10} /> Pickup only
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 border border-emerald-100">
                      <Truck size={10} /> Delivers
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {data.items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex items-center gap-4">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-muted">
                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{formatPrice(product.price)} / {product.unit}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted transition hover:bg-primary/10"
                        >
                          <Minus size={12} />
                        </motion.button>
                        <span className="w-7 text-center text-sm font-bold">{quantity}</span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted transition hover:bg-primary/10"
                        >
                          <Plus size={12} />
                        </motion.button>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => removeFromCart(product.id)}
                        className="text-muted-foreground transition hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-muted px-4 py-2.5">
                  <span className="text-xs font-medium text-muted-foreground">Store subtotal</span>
                  <span className="text-sm font-bold text-foreground">{formatPrice(data.subtotal)}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="h-fit rounded-2xl border border-border bg-white p-6 shadow-soft"
        >
          <h2 className="mb-1 text-lg font-bold text-foreground">Order Summary</h2>
          <p className="mb-5 text-xs text-muted-foreground">Including delivery from {Object.keys(vendorItems).length} vendor{Object.keys(vendorItems).length > 1 ? "s" : ""}</p>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Item total</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery fee</span>
              <span className="font-medium">{formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Platform fee</span>
              <span className="font-medium">{formatPrice(platformFee)}</span>
            </div>
            <div className="border-t border-border pt-3">
              <div className="flex justify-between text-base font-bold">
                <span>Grand Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
              <p className="mt-1 text-right text-[10px] text-muted-foreground">Inclusive of all taxes</p>
            </div>
          </div>

          <Link
            href="/checkout"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 active:scale-95"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </Link>
          <p className="mt-3 text-center text-[10px] text-muted-foreground">
            Free cancellation before order confirmation
          </p>
        </motion.div>
      </div>
    </div>
  );
}
