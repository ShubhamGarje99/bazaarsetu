"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle, Store, Mail, Calendar } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function AdminVendorsPage() {
  const store = useAppStore();
  const vendors = store.vendorApplications;
  const approve = store.approveVendor;
  const reject = store.rejectVendor;

  const pending = vendors.filter((v) => v.status === "pending");
  const processed = vendors.filter((v) => v.status !== "pending");

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-foreground">Vendor Approvals</h1>
          <p className="text-sm text-muted-foreground">Review and approve vendor registrations before they go live.</p>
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
              <Store size={36} className="mx-auto mb-3 text-muted-foreground/20" />
              <p className="text-sm font-medium text-muted-foreground">No pending vendors</p>
              <p className="mt-1 text-xs text-muted-foreground">All vendor applications have been reviewed</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pending.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-white p-5 shadow-soft"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground">{v.name}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Store size={10} /> {v.category}</span>
                        <span className="flex items-center gap-1"><Mail size={10} /> {v.email}</span>
                        <span className="flex items-center gap-1"><Calendar size={10} /> {new Date(v.submittedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => approve(v.id)}
                        className="flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-glow transition hover:bg-primary/90"
                      >
                        <CheckCircle size={14} /> Approve
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => reject(v.id)}
                        className="flex items-center gap-1.5 rounded-full bg-red-50 px-5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100 border border-red-100"
                      >
                        <XCircle size={14} /> Reject
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {processed.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-bold text-foreground">Processed Applications</h2>
            <div className="space-y-3">
              {processed.map((v) => (
                <div key={v.id} className="flex items-center justify-between rounded-2xl border border-border bg-white p-5 shadow-soft">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{v.name}</p>
                    <p className="text-xs text-muted-foreground">{v.category} · {v.email}</p>
                  </div>
                  <StatusBadge status={v.status} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
