"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, QrCode, Banknote, ArrowLeft, Check, Loader2, Wallet, ShieldCheck, MapPin } from "lucide-react";
import { useAppStore, getCartTotal } from "@/store/app-store";
import { stores } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { simulatePayment } from "@/lib/payment";
import confetti from "canvas-confetti";

export default function CheckoutPage() {
  const router = useRouter();
  const store = useAppStore();
  const cart = store.cart;
  const clearCart = store.clearCart;
  const addOrder = store.addOrder;
  const { subtotal, deliveryFee, platformFee, grandTotal, vendorItems } = getCartTotal(store);

  const [method, setMethod] = useState<"upi" | "card" | "cod">("upi");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (cart.length === 0 && !success) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground">Your cart is empty</h2>
        <p className="mt-2 text-sm text-muted-foreground">Add items from the marketplace to checkout.</p>
        <Link href="/marketplace" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white">
          Browse Marketplace
        </Link>
      </div>
    );
  }

  const handleSimulatePayment = async () => {
    setProcessing(true);
    const result = await simulatePayment();
    setProcessing(false);
    if (result.success) {
      setSuccess(true);
      confetti({ particleCount: 180, spread: 80, origin: { y: 0.6 }, colors: ["#10b981", "#f59e0b", "#ffffff"] });
      const orderId = `ORD-${Date.now()}`;
      addOrder({
        id: orderId,
        buyerId: store.user?.id || "user-buyer",
        items: cart.map((c) => {
          const p = store.productCatalog.find((x) => x.id === c.productId);
          return { productId: c.productId, quantity: c.quantity, price: p?.price || 0 };
        }),
        status: "placed",
        total: grandTotal,
        deliveryFee,
        platformFee,
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3600000 * 2).toISOString(),
        address: "12th Main, Indiranagar, Bengaluru - 560038",
      });
      clearCart();
      setTimeout(() => {
        router.push(`/orders/${orderId}`);
      }, 2000);
    }
  };

  if (success) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-glass"
        >
          <Check size={44} strokeWidth={3} />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-2xl font-bold text-foreground">
          Payment Successful
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-2 text-sm text-muted-foreground">
          Redirecting to your order tracking...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/cart" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground">
        <ArrowLeft size={16} /> Back to cart
      </Link>

      <div className="mb-2">
        <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
        <p className="text-sm text-muted-foreground">Secure sandbox payment — no real money deducted</p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-5">
        {/* Payment */}
        <div className="lg:col-span-3 space-y-6">
          {/* Address */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
            <div className="mb-3 flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              <h2 className="text-sm font-bold text-foreground">Delivery Address</h2>
            </div>
            <div className="rounded-xl bg-muted px-4 py-3">
              <p className="text-sm font-medium text-foreground">12th Main, Indiranagar</p>
              <p className="text-xs text-muted-foreground">Bengaluru, Karnataka - 560038</p>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
            <h2 className="mb-4 text-sm font-bold text-foreground">Select Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { id: "upi" as const, label: "UPI / QR", icon: QrCode, sub: "GPay, PhonePe, Paytm" },
                { id: "card" as const, label: "Card", icon: CreditCard, sub: "Credit / Debit" },
                { id: "cod" as const, label: "Cash on Delivery", icon: Banknote, sub: "Pay at your door" },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-4 text-sm font-medium transition active:scale-95 ${
                    method === m.id ? "border-primary bg-primary/5 text-primary ring-1 ring-primary" : "border-border bg-white text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <m.icon size={22} />
                  <span>{m.label}</span>
                  <span className="text-[10px] opacity-70">{m.sub}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {method === "upi" && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 flex flex-col items-center">
                  <div className="flex h-52 w-52 items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted">
                    <QrCode size={72} className="text-muted-foreground" />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Scan with any UPI app to pay {formatPrice(grandTotal)}</p>
                </motion.div>
              )}
              {method === "card" && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 space-y-3">
                  <div className="rounded-xl border border-border bg-muted p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Wallet size={16} />
                      Mock Card Entry
                    </div>
                    <div className="mt-3 h-10 rounded-lg bg-white/60" />
                    <div className="mt-2 flex gap-2">
                      <div className="h-10 flex-1 rounded-lg bg-white/60" />
                      <div className="h-10 w-24 rounded-lg bg-white/60" />
                    </div>
                  </div>
                </motion.div>
              )}
              {method === "cod" && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 rounded-xl border border-border bg-amber-50 p-4 text-sm text-amber-800">
                  Pay {formatPrice(grandTotal)} when your order arrives. Keep exact change handy.
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={processing}
              onClick={handleSimulatePayment}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 disabled:opacity-60"
            >
              {processing ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
              Simulate Payment Success
            </motion.button>
            <p className="mt-3 text-center text-[10px] text-muted-foreground">
              This is a demo. No real transaction will occur.
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-border bg-white p-6 shadow-soft">
            <h2 className="mb-1 text-sm font-bold text-foreground">Order Summary</h2>
            <p className="mb-5 text-xs text-muted-foreground">Split across {Object.keys(vendorItems).length} vendor{Object.keys(vendorItems).length > 1 ? "s" : ""}</p>

            <div className="space-y-4">
              {Object.entries(vendorItems).map(([storeId, data]) => {
                const store = stores.find((s) => s.id === storeId);
                return (
                  <div key={storeId} className="space-y-2 border-b border-border pb-3 last:border-0">
                    <p className="text-xs font-bold text-foreground">{store?.name}</p>
                    {data.items.map(({ product, quantity }) => (
                      <div key={product.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {product.name} <span className="text-xs">x{quantity}</span>
                        </span>
                        <span className="font-medium">{formatPrice(product.price * quantity)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Delivery</span>
                      <span>{formatPrice(20)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-medium">{formatPrice(deliveryFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Platform fee</span>
                <span className="font-medium">{formatPrice(platformFee)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
