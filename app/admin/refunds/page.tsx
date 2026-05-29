"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle, RefreshCcw, Clock, IndianRupee } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatPrice } from "@/lib/utils";

export default function AdminRefundsPage() {
  const store = useAppStore();
  const refunds = store.refunds;
  const approve = store.approveRefund;
  const reject = store.rejectRefund;

  const pending = refunds.filter((r) => r.status === "pending");
  const processed = refunds.filter((r) => r.status !== "pending");

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-foreground">Refund Requests</h1>
          <p className="text-sm text-muted-foreground">Approve or reject buyer refund requests.</p>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-sm font-bold text-foreground">Pending Review</h2>
            {pending.length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white">{pending.length}</span>
            )}
          </div>
          {pending.length === 0 ? (
            <div className="rounded-2xl border border-border bg-white p-10 text-center shadow-soft">
              <RefreshCcw size={36} className="mx-auto mb-3 text-muted-foreground/20" />
              <p className="text-sm font-medium text-muted-foreground">No pending refunds</p>
              <p className="mt-1 text-xs text-muted-foreground">All refund requests have been processed</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pending.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-white p-5 shadow-soft"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-foreground">{r.id}</span>
                        <span className="text-xs text-muted-foreground">· Order {r.orderId}</span>
                      </div>
                      <p className="mt-1 text-sm text-foreground">{r.reason}</p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock size={10} /> {new Date(r.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-foreground">{formatPrice(r.amount)}</span>
                      <div className="flex gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => approve(r.id)}
                          className="flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-primary/90"
                        >
                          <CheckCircle size={14} /> Approve
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => reject(r.id)}
                          className="flex items-center gap-1.5 rounded-full bg-red-50 px-5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100 border border-red-100"
                        >
                          <XCircle size={14} /> Reject
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {processed.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-bold text-foreground">Processed</h2>
            <div className="space-y-3">
              {processed.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.id}</p>
                    <p className="text-xs text-muted-foreground">{r.reason}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{formatPrice(r.amount)}</span>
                    <StatusBadge status={r.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
