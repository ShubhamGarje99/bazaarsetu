"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { Product, Store } from "@/lib/types";
import { useAppStore } from "@/store/app-store";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  store?: Store;
  showAddToCart?: boolean;
}

export function ProductCard({ product, store, showAddToCart = true }: ProductCardProps) {
  const addToCart = useAppStore((s) => s.addToCart);
  const wishlistIds = useAppStore((s) => s.wishlistIds);
  const addToWishlist = useAppStore((s) => s.addToWishlist);
  const removeFromWishlist = useAppStore((s) => s.removeFromWishlist);
  const isWishlisted = wishlistIds.includes(product.id);

  const lowStock = product.stock < 10;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-shadow hover:shadow-glass"
    >
      <Link href={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {lowStock && (
          <span className="absolute left-2 top-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-white">
            Low Stock
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id);
          }}
          className={cn(
            "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition active:scale-90",
            isWishlisted ? "text-red-500" : "text-muted-foreground hover:text-red-500"
          )}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1">
          <Star size={12} className="fill-secondary text-secondary" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
        </div>
        <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-foreground">{product.name}</h3>
        {store && (
          <p className="mb-2 text-xs text-muted-foreground">
            {store.name} · {store.distance} km
          </p>
        )}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-foreground">{formatPrice(product.price)}</span>
            <span className="ml-1 text-xs text-muted-foreground">/{product.unit}</span>
          </div>
          {showAddToCart && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => addToCart(product.id)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-glow transition hover:bg-primary/90"
            >
              <ShoppingCart size={16} />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
