export interface Store {
  id: string;
  name: string;
  category: string;
  distance: number;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  costPrice?: number;
  stock: number;
  category: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  image: string;
  unit: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export type OrderStatus = "placed" | "confirmed" | "shipped" | "delivered";

export interface Order {
  id: string;
  buyerId: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  deliveryFee: number;
  platformFee: number;
  createdAt: string;
  estimatedDelivery: string;
  address: string;
}

export interface User {
  id: string;
  name: string;
  role: "buyer" | "seller" | "admin";
  avatar: string;
}

export interface RefundRequest {
  id: string;
  orderId: string;
  amount: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface VendorApplication {
  id: string;
  name: string;
  category: string;
  email: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}
