"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Pencil, Trash2, Mic, AlertTriangle, Wand2, Tag, PackagePlus } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { stores } from "@/lib/mock-data";
import { Product } from "@/lib/types";
import { VoiceQuickListModal } from "@/components/seller/VoiceQuickListModal";
import { suggestPrice, PricingStrategy, PriceSuggestion } from "@/lib/price-suggestion";
import { formatPrice } from "@/lib/utils";
import { Toast } from "@/components/shared/Toast";

export default function SellerProductsPage() {
  const store = useAppStore();
  const catalog = store.productCatalog;
  const addProduct = store.addProduct;
  const updateProduct = store.updateProduct;
  const deleteProduct = store.deleteProduct;

  const sellerStore = stores[0];
  const myProducts = catalog.filter((p) => p.storeId === sellerStore.id);

  const [editing, setEditing] = useState<Product | null>(null);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("Grocery & Dairy");
  const [tags, setTags] = useState("");
  const [strategy, setStrategy] = useState<PricingStrategy>("Competitive");
  const [suggestion, setSuggestion] = useState<PriceSuggestion | null>(null);

  const showToast = (message: string) => {
    setToast({ show: true, message });
  };

  const resetForm = () => {
    setEditing(null);
    setName("");
    setDescription("");
    setPrice("");
    setCostPrice("");
    setStock("");
    setCategory("Grocery & Dairy");
    setTags("");
    setSuggestion(null);
  };

  const startEdit = (p: Product) => {
    setEditing(p);
    setName(p.name);
    setDescription(p.description);
    setPrice(String(p.price));
    setCostPrice(String(p.costPrice || ""));
    setStock(String(p.stock));
    setCategory(p.category);
    setTags(p.tags.join(", "));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    const p = parseFloat(price);
    const s = parseInt(stock);
    if (!name || isNaN(p) || isNaN(s)) return;

    const product: Product = {
      id: editing ? editing.id : `prod-${Date.now()}`,
      storeId: sellerStore.id,
      name,
      description: description || name,
      price: p,
      costPrice: parseFloat(costPrice) || undefined,
      stock: s,
      category,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      rating: editing ? editing.rating : 4.5,
      reviewCount: editing ? editing.reviewCount : 0,
      image: editing ? editing.image : "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&q=80",
      unit: editing ? editing.unit : "1 pc",
    };

    if (editing) {
      updateProduct(product);
      showToast("Product updated successfully");
    } else {
      addProduct(product);
      showToast("Product added to catalog");
    }
    resetForm();
  };

  const handleDelete = (productId: string) => {
    if (confirm("Are you sure you want to remove this product?")) {
      deleteProduct(productId);
      showToast("Product removed");
    }
  };

  const handleVoiceFill = (data: { name: string; price: number; stock: number; category: string; tags: string[] }) => {
    setName(data.name);
    setPrice(String(data.price));
    setStock(String(data.stock));
    setCategory(data.category);
    setTags(data.tags.join(", "));
    setDescription(`Fresh ${data.name} delivered from ${sellerStore.name}`);
    showToast("Voice input transcribed — review and save");
  };

  const computeSuggestion = () => {
    const cp = parseFloat(costPrice);
    if (!cp || !category) return;
    setSuggestion(suggestPrice(cp, category, strategy));
  };

  return (
    <div className="min-h-screen bg-dark-background text-dark-foreground">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Products</h1>
            <p className="text-sm text-white/60">{sellerStore.name} · {myProducts.length} products listed</p>
          </div>
          <button
            onClick={() => setVoiceOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-secondary/90 active:scale-95"
          >
            <Mic size={16} /> Voice Quick-List
          </button>
        </div>

        {/* Form */}
        <div className="mb-8 rounded-2xl border border-dark-border bg-dark-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <PackagePlus size={16} className="text-primary" />
            <h2 className="text-sm font-bold text-white">{editing ? "Edit Product" : "Add New Product"}</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Product Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aashirvaad Atta 5kg" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Description</label>
              <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description for buyers" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Selling Price (₹)</label>
              <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder="260" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Cost Price (₹)</label>
              <input value={costPrice} onChange={(e) => setCostPrice(e.target.value)} type="number" placeholder="Your procurement cost" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Stock Quantity</label>
              <input value={stock} onChange={(e) => setStock(e.target.value)} type="number" placeholder="45" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-primary transition">
                <option className="bg-dark-card text-white">Grocery & Dairy</option>
                <option className="bg-dark-card text-white">Bakery</option>
                <option className="bg-dark-card text-white">Fresh Produce</option>
                <option className="bg-dark-card text-white">Pharmacy</option>
                <option className="bg-dark-card text-white">Electronics & General</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-white/50">Tags (comma separated)</label>
              <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="organic, fresh, grocery" className="w-full rounded-xl border border-dark-border bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary transition" />
            </div>
          </div>

          {/* Price Suggestion */}
          {costPrice && (
            <div className="mt-5 rounded-xl border border-dark-border bg-white/5 p-4">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Wand2 size={14} className="text-secondary" />
                  <span className="text-xs font-bold text-white/80">Smart Price Suggestion</span>
                </div>
                <select value={strategy} onChange={(e) => setStrategy(e.target.value as PricingStrategy)} className="rounded-lg border border-dark-border bg-white/10 px-3 py-1.5 text-xs text-white outline-none">
                  <option className="bg-dark-card text-white">Economic</option>
                  <option className="bg-dark-card text-white">Competitive</option>
                  <option className="bg-dark-card text-white">Premium</option>
                </select>
                <button onClick={computeSuggestion} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-white transition hover:bg-primary/90">Suggest Price</button>
              </div>
              {suggestion && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-1.5 rounded-lg bg-primary/10 p-3 text-xs">
                  <p className="text-emerald-400 font-bold">Suggested: {formatPrice(suggestion.suggestedPrice)} · Margin: {suggestion.projectedMargin}% · Profit: {formatPrice(suggestion.potentialProfit)}</p>
                  <p className="text-white/60">{suggestion.reasoning}</p>
                  <p className="text-white/40">{suggestion.competitorBenchmark}</p>
                </motion.div>
              )}
            </div>
          )}

          <div className="mt-5 flex gap-2">
            <button onClick={handleSubmit} className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 active:scale-95">
              {editing ? "Update Product" : "Add Product"}
            </button>
            {editing && (
              <button onClick={resetForm} className="rounded-full bg-white/10 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-white/20">
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Product List */}
        <div className="space-y-3">
          {myProducts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between rounded-2xl border border-dark-border bg-dark-card p-4 transition hover:border-white/10"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-white">{p.name}</p>
                  {p.stock < 10 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400 border border-amber-500/20">
                      <AlertTriangle size={8} /> Low Stock
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-white/50">
                  <span>{formatPrice(p.price)}</span>
                  <span>·</span>
                  <span>{p.stock} in stock</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Tag size={10} /> {p.tags.slice(0, 2).join(", ")}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <motion.button whileTap={{ scale: 0.85 }} onClick={() => startEdit(p)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-primary/20">
                  <Pencil size={14} />
                </motion.button>
                <motion.button whileTap={{ scale: 0.85 }} onClick={() => handleDelete(p.id)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-red-500/20">
                  <Trash2 size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <VoiceQuickListModal open={voiceOpen} onClose={() => setVoiceOpen(false)} onFill={handleVoiceFill} />
      <Toast message={toast.message} visible={toast.show} onClose={() => setToast({ show: false, message: "" })} />
    </div>
  );
}
