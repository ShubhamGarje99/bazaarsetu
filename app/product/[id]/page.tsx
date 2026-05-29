"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star, MapPin, Minus, Plus, ArrowLeft, AlertTriangle, Truck, Package, ShieldCheck } from "lucide-react";
import { products, stores } from "@/lib/mock-data";
import { useAppStore } from "@/store/app-store";
import { getRecommendations } from "@/lib/recommendations";
import { ProductCard } from "@/components/shared/ProductCard";
import { formatPrice } from "@/lib/utils";
import { isWithinDeliveryRadius } from "@/lib/geo";
import { useState, useMemo } from "react";
import { Toast } from "@/components/shared/Toast";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const store = product ? stores.find((s) => s.id === product.storeId) : undefined;

  const addToCart = useAppStore((s) => s.addToCart);
  const addViewedProduct = useAppStore((s) => s.addViewedProduct);
  const wishlistIds = useAppStore((s) => s.wishlistIds);
  const addToWishlist = useAppStore((s) => s.addToWishlist);
  const removeFromWishlist = useAppStore((s) => s.removeFromWishlist);
  const viewedIds = useAppStore((s) => s.viewedProductIds);
  const cart = useAppStore((s) => s.cart);
  const cartProductIds = useMemo(() => cart.map((c) => c.productId), [cart]);

  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState({ show: false, message: "" });

  if (!product || !store) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground">Product not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">This product may have been removed or the link is incorrect.</p>
        <Link href="/marketplace" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white">
          <ArrowLeft size={16} /> Browse Marketplace
        </Link>
      </div>
    );
  }

  addViewedProduct(product.id);
  const isWishlisted = wishlistIds.includes(product.id);
  const recommendations = getRecommendations(viewedIds, wishlistIds, cartProductIds).slice(0, 4);
  const outsideRadius = !isWithinDeliveryRadius(store.lat, store.lng);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setToast({ show: true, message: `${product.name} added to cart` });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/marketplace" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground">
        <ArrowLeft size={16} /> Back to marketplace
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative aspect-square overflow-hidden rounded-[2rem] bg-muted">
          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
        </motion.div>

        {/* Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex flex-col">
          <div className="mb-3 flex items-center gap-1.5">
            <Star size={16} className="fill-secondary text-secondary" />
            <span className="text-sm font-bold">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">{product.name}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 shadow-soft">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-foreground">{store.name}</p>
              <p className="text-xs text-muted-foreground">{store.distance} km away · {store.category}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                <ShieldCheck size={12} /> Verified
              </div>
            </div>
          </div>

          {outsideRadius ? (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
              <AlertTriangle size={16} />
              Outside your 5 km community delivery radius. Pickup only.
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              <Truck size={16} />
              Delivery available within 30 minutes
            </div>
          )}

          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
            <span className="mb-1 text-sm text-muted-foreground">per {product.unit}</span>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-border bg-white px-2 py-1 shadow-soft">
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-muted transition hover:bg-primary/10">
                <Minus size={14} />
              </motion.button>
              <span className="w-8 text-center text-sm font-bold">{quantity}</span>
              <motion.button whileTap={{ scale: 0.85 }} onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-muted transition hover:bg-primary/10">
                <Plus size={14} />
              </motion.button>
            </div>
            <span className="text-xs font-medium text-muted-foreground">{product.stock} available</span>
          </div>

          <div className="mt-6 flex gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (isWishlisted) {
                  removeFromWishlist(product.id);
                } else {
                  addToWishlist(product.id);
                }
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-red-500 shadow-soft transition hover:bg-red-50"
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </motion.button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground border border-border">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {recommendations.length > 0 && (
        <section className="mt-16">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Curated</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">Recommended near you</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((p) => {
              const s = stores.find((st) => st.id === p.storeId);
              return <ProductCard key={p.id} product={p} store={s} />;
            })}
          </div>
        </section>
      )}

      <Toast message={toast.message} visible={toast.show} onClose={() => setToast({ show: false, message: "" })} />
    </div>
  );
}
