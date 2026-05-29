"use client";

export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-border bg-white p-4">
      <div className="mb-3 aspect-square rounded-xl bg-muted" />
      <div className="mb-2 h-4 w-3/4 rounded bg-muted" />
      <div className="mb-3 h-3 w-1/2 rounded bg-muted" />
      <div className="flex items-center justify-between">
        <div className="h-5 w-16 rounded bg-muted" />
        <div className="h-9 w-9 rounded-full bg-muted" />
      </div>
    </div>
  );
}
