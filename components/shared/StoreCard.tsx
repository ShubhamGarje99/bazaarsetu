"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import { Store as StoreType } from "@/lib/types";
import { formatDistance } from "@/lib/geo";

interface StoreCardProps {
  store: StoreType;
}

export function StoreCard({ store }: StoreCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
      <Link href={`/marketplace?store=${store.id}`}>
        <div className="relative h-40">
          <Image src={store.image} alt={store.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-lg font-bold text-white">{store.name}</h3>
            <p className="text-xs text-white/80">{store.category}</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-1">
            <Star size={14} className="fill-secondary text-secondary" />
            <span className="text-sm font-medium">{store.rating}</span>
            <span className="text-xs text-muted-foreground">({store.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin size={12} />
            {formatDistance(store.distance)}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
