"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Store, ShoppingBag, Truck, ShieldCheck, Clock, Star, ChevronRight } from "lucide-react";
import { stores, products } from "@/lib/mock-data";
import { ProductCard } from "@/components/shared/ProductCard";
import { StoreCard } from "@/components/shared/StoreCard";
import { getRecommendations } from "@/lib/recommendations";
import { useAppStore } from "@/store/app-store";
import { useMemo } from "react";

const categories = [
  { name: "Grocery & Dairy", icon: ShoppingBag, color: "bg-emerald-50 text-emerald-700", border: "border-emerald-100" },
  { name: "Bakery", icon: Store, color: "bg-amber-50 text-amber-700", border: "border-amber-100" },
  { name: "Fresh Produce", icon: Truck, color: "bg-green-50 text-green-700", border: "border-green-100" },
  { name: "Pharmacy", icon: ShieldCheck, color: "bg-blue-50 text-blue-700", border: "border-blue-100" },
  { name: "Electronics", icon: ShoppingBag, color: "bg-purple-50 text-purple-700", border: "border-purple-100" },
];

const trustItems = [
  { label: "Under 30 min", desc: "Hyperlocal delivery", icon: Clock },
  { label: "5 km radius", desc: "Community stores only", icon: MapPin },
  { label: "4.5+ rated", desc: "Verified local sellers", icon: Star },
];

export default function HomePage() {
  const wishlistIds = useAppStore((s) => s.wishlistIds);
  const viewedIds = useAppStore((s) => s.viewedProductIds);
  const cart = useAppStore((s) => s.cart);
  const cartProductIds = useMemo(() => cart.map((c) => c.productId), [cart]);
  const recommended = getRecommendations(viewedIds, wishlistIds, cartProductIds);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary/[0.03] to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
                <MapPin size={14} />
                <span>Delivering to Indiranagar, Bengaluru</span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Local trust,
                <br />
                <span className="text-primary">digital speed</span>
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                Shop from your neighbourhood kirana, home baker, and pharmacy. Fresh essentials from stores you already trust, delivered in minutes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 active:scale-95"
                >
                  <ShoppingBag size={16} />
                  Browse Marketplace
                </Link>
                <Link
                  href="/seller"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-primary shadow-soft ring-1 ring-inset ring-border transition hover:bg-muted active:scale-95"
                >
                  <Store size={16} />
                  Sell on BazaarSetu
                </Link>
              </div>

              {/* Trust bar */}
              <div className="mt-10 flex flex-wrap gap-6">
                {trustItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80"
                  alt="Fresh local produce from neighbourhood stores"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-5 -left-8 rounded-2xl border border-border bg-white p-5 shadow-glass"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Truck size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Under 30 min</p>
                    <p className="text-xs text-muted-foreground">Hyperlocal delivery</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Categories</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">Shop by what you need</h2>
          </div>
          <Link href="/marketplace" className="hidden items-center gap-1 text-sm font-semibold text-primary transition hover:underline sm:flex">
            View all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/marketplace?category=${encodeURIComponent(cat.name)}`}
              className={`group flex flex-col items-center gap-3 rounded-2xl border ${cat.border} bg-white p-6 text-center shadow-soft transition hover:shadow-glass active:scale-95`}
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} transition group-hover:scale-105`}>
                <cat.icon size={24} />
              </div>
              <span className="text-sm font-semibold text-foreground">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Stores */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Near You</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">Featured local stores</h2>
          </div>
          <Link href="/marketplace" className="hidden items-center gap-1 text-sm font-semibold text-primary transition hover:underline sm:flex">
            Explore all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stores.slice(0, 4).map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 pb-20 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Curated</p>
              <h2 className="mt-1 text-2xl font-bold text-foreground">Recommended near you</h2>
            </div>
            <Link href="/marketplace" className="hidden items-center gap-1 text-sm font-semibold text-primary transition hover:underline sm:flex">
              See more <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.slice(0, 4).map((product) => {
              const store = stores.find((s) => s.id === product.storeId);
              return <ProductCard key={product.id} product={product} store={store} />;
            })}
          </div>
        </section>
      )}
    </div>
  );
}
