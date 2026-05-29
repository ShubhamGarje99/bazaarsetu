import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Order, OrderStatus, Product, RefundRequest, User, VendorApplication } from "@/lib/types";
import { products, initialOrders, initialRefunds, initialVendorApplications, demoUsers } from "@/lib/mock-data";

interface AppState {
  user: User | null;
  cart: CartItem[];
  orders: Order[];
  refunds: RefundRequest[];
  vendorApplications: VendorApplication[];
  commissionRate: number;
  productCatalog: Product[];
  viewedProductIds: string[];
  wishlistIds: string[];
  soundEnabled: boolean;
  setUser: (user: User | null) => void;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  addViewedProduct: (productId: string) => void;
  approveVendor: (id: string) => void;
  rejectVendor: (id: string) => void;
  approveRefund: (id: string) => void;
  rejectRefund: (id: string) => void;
  setCommissionRate: (rate: number) => void;
  toggleSound: () => void;
  resetDemo: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      cart: [],
      orders: initialOrders,
      refunds: initialRefunds,
      vendorApplications: initialVendorApplications,
      commissionRate: 8,
      productCatalog: products,
      viewedProductIds: [],
      wishlistIds: [],
      soundEnabled: true,

      setUser: (user) => set({ user }),

      addToCart: (productId, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((c) => c.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.productId === productId
                  ? { ...c, quantity: c.quantity + quantity }
                  : c
              ),
            };
          }
          return { cart: [...state.cart, { productId, quantity }] };
        }),

      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: quantity <= 0
            ? state.cart.filter((c) => c.productId !== productId)
            : state.cart.map((c) =>
                c.productId === productId ? { ...c, quantity } : c
              ),
        })),

      clearCart: () => set({ cart: [] }),

      addOrder: (order) =>
        set((state) => ({ orders: [order, ...state.orders] })),

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        })),

      addProduct: (product) =>
        set((state) => ({
          productCatalog: [product, ...state.productCatalog],
        })),

      updateProduct: (product) =>
        set((state) => ({
          productCatalog: state.productCatalog.map((p) =>
            p.id === product.id ? product : p
          ),
        })),

      deleteProduct: (productId) =>
        set((state) => ({
          productCatalog: state.productCatalog.filter((p) => p.id !== productId),
        })),

      addToWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.includes(productId)
            ? state.wishlistIds
            : [...state.wishlistIds, productId],
        })),

      removeFromWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.filter((id) => id !== productId),
        })),

      addViewedProduct: (productId) =>
        set((state) => ({
          viewedProductIds: state.viewedProductIds.includes(productId)
            ? state.viewedProductIds
            : [...state.viewedProductIds, productId],
        })),

      approveVendor: (id) =>
        set((state) => ({
          vendorApplications: state.vendorApplications.map((v) =>
            v.id === id ? { ...v, status: "approved" as const } : v
          ),
        })),

      rejectVendor: (id) =>
        set((state) => ({
          vendorApplications: state.vendorApplications.map((v) =>
            v.id === id ? { ...v, status: "rejected" as const } : v
          ),
        })),

      approveRefund: (id) =>
        set((state) => ({
          refunds: state.refunds.map((r) =>
            r.id === id ? { ...r, status: "approved" as const } : r
          ),
        })),

      rejectRefund: (id) =>
        set((state) => ({
          refunds: state.refunds.map((r) =>
            r.id === id ? { ...r, status: "rejected" as const } : r
          ),
        })),

      setCommissionRate: (rate) => set({ commissionRate: rate }),

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      resetDemo: () =>
        set({
          user: null,
          cart: [],
          orders: initialOrders,
          refunds: initialRefunds,
          vendorApplications: initialVendorApplications,
          commissionRate: 8,
          productCatalog: products,
          viewedProductIds: [],
          wishlistIds: [],
          soundEnabled: true,
        }),
    }),
    {
      name: "bazaarsetu-store",
      skipHydration: true,
    }
  )
);

export function getCartTotal(store: AppState): {
  subtotal: number;
  deliveryFee: number;
  platformFee: number;
  grandTotal: number;
  vendorItems: Record<string, { items: { product: Product; quantity: number }[]; subtotal: number }>;
} {
  const catalog = store.productCatalog;
  const vendorItems: Record<string, { items: { product: Product; quantity: number }[]; subtotal: number }> = {};
  let subtotal = 0;

  for (const cartItem of store.cart) {
    const product = catalog.find((p) => p.id === cartItem.productId);
    if (!product) continue;
    const itemTotal = product.price * cartItem.quantity;
    subtotal += itemTotal;
    if (!vendorItems[product.storeId]) {
      vendorItems[product.storeId] = { items: [], subtotal: 0 };
    }
    vendorItems[product.storeId].items.push({ product, quantity: cartItem.quantity });
    vendorItems[product.storeId].subtotal += itemTotal;
  }

  const vendorCount = Object.keys(vendorItems).length;
  const deliveryFee = vendorCount * 20;
  const platformFee = 5;
  const grandTotal = subtotal + deliveryFee + platformFee;

  return { subtotal, deliveryFee, platformFee, grandTotal, vendorItems };
}
