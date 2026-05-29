import { products, stores, initialOrders, initialRefunds, initialVendorApplications } from "@/lib/mock-data";

// Supabase-ready service layer
// If env vars are missing, falls back to mock data gracefully

let supabase: any = null;

if (typeof window !== "undefined") {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const { createClient } = require("@supabase/supabase-js");
      supabase = createClient(supabaseUrl, supabaseKey);
    } catch {
      supabase = null;
    }
  }
}

export async function getProducts() {
  if (supabase) {
    const { data, error } = await supabase.from("products").select("*");
    if (!error && data) return data;
  }
  return products;
}

export async function getStores() {
  if (supabase) {
    const { data, error } = await supabase.from("stores").select("*");
    if (!error && data) return data;
  }
  return stores;
}

export async function getOrders() {
  if (supabase) {
    const { data, error } = await supabase.from("orders").select("*");
    if (!error && data) return data;
  }
  return initialOrders;
}

export async function getRefunds() {
  if (supabase) {
    const { data, error } = await supabase.from("refunds").select("*");
    if (!error && data) return data;
  }
  return initialRefunds;
}

export async function getVendorApplications() {
  if (supabase) {
    const { data, error } = await supabase.from("vendor_applications").select("*");
    if (!error && data) return data;
  }
  return initialVendorApplications;
}
