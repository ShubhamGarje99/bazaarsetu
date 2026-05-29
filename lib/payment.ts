export interface PaymentMethod {
  id: string;
  name: string;
  type: "upi" | "card" | "cod";
}

export const paymentMethods: PaymentMethod[] = [
  { id: "upi", name: "UPI / QR", type: "upi" },
  { id: "card", name: "Credit / Debit Card", type: "card" },
  { id: "cod", name: "Cash on Delivery", type: "cod" },
];

export function simulatePayment(): Promise<{ success: boolean; transactionId: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: `TXN-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      });
    }, 1200);
  });
}
