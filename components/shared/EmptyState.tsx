"use client";

import { Package, Search, ShoppingBag } from "lucide-react";

interface EmptyStateProps {
  type?: "cart" | "orders" | "search" | "products";
  title?: string;
  subtitle?: string;
}

const icons = {
  cart: ShoppingBag,
  orders: Package,
  search: Search,
  products: Package,
};

export function EmptyState({ type = "search", title, subtitle }: EmptyStateProps) {
  const Icon = icons[type];
  const defaultTitle = type === "cart" ? "Your cart is empty" : type === "orders" ? "No orders yet" : type === "search" ? "No results found" : "Nothing here";
  const defaultSubtitle = type === "cart" ? "Explore the marketplace and add items." : type === "orders" ? "Place your first order to see it here." : type === "search" ? "Try adjusting your search or filters." : "Check back later.";

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Icon size={28} className="text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title || defaultTitle}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle || defaultSubtitle}</p>
    </div>
  );
}
