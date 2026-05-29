"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Tag, FolderOpen } from "lucide-react";

const initialCategories = [
  { id: "cat-1", name: "Grocery & Dairy", subcategories: ["Atta", "Rice", "Dairy", "Oil"] },
  { id: "cat-2", name: "Bakery", subcategories: ["Bread", "Cakes", "Pastries"] },
  { id: "cat-3", name: "Fresh Produce", subcategories: ["Vegetables", "Fruits", "Herbs"] },
  { id: "cat-4", name: "Pharmacy", subcategories: ["Medicines", "Wellness", "Personal Care"] },
  { id: "cat-5", name: "Electronics & General", subcategories: ["Accessories", "Gadgets"] },
];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [newCat, setNewCat] = useState("");
  const [newSub, setNewSub] = useState("");

  const addCategory = () => {
    if (!newCat.trim()) return;
    setCategories([...categories, { id: `cat-${Date.now()}`, name: newCat.trim(), subcategories: [] }]);
    setNewCat("");
  };

  const addSubcategory = (catId: string) => {
    if (!newSub.trim()) return;
    setCategories(categories.map((c) => (c.id === catId ? { ...c, subcategories: [...c.subcategories, newSub.trim()] } : c)));
    setNewSub("");
  };

  const removeCategory = (catId: string) => {
    setCategories(categories.filter((c) => c.id !== catId));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-sm text-muted-foreground">Manage categories and subcategories for the marketplace.</p>
        </div>

        <div className="mt-6 flex gap-2">
          <input
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            placeholder="New category name"
            className="flex-1 rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-primary transition"
          />
          <button onClick={addCategory} className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-primary/90 active:scale-95">
            <Plus size={16} /> Add Category
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-2xl border border-border bg-white p-5 shadow-soft"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FolderOpen size={16} className="text-primary" />
                  <h3 className="text-sm font-bold text-foreground">{cat.name}</h3>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">{cat.subcategories.length} subs</span>
                </div>
                <button onClick={() => removeCategory(cat.id)} className="text-muted-foreground transition hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.subcategories.map((sub) => (
                  <span key={sub} className="rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary border border-primary/10">
                    {sub}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={newSub}
                  onChange={(e) => setNewSub(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSubcategory(cat.id)}
                  placeholder="Add subcategory..."
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs outline-none focus:border-primary transition"
                />
                <button onClick={() => addSubcategory(cat.id)} className="rounded-lg bg-muted px-3 py-1.5 text-xs font-bold text-foreground transition hover:bg-primary/10">
                  Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
