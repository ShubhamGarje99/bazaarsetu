"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/app-store";
import { ShoppingCart, User, Package, Store, Shield, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const user = useAppStore((s) => s.user);
  const cart = useAppStore((s) => s.cart);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    useAppStore.persist.rehydrate();
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isSeller = pathname.startsWith("/seller");
  const isAdmin = pathname.startsWith("/admin");
  const isBuyer = !isSeller && !isAdmin;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-xl transition-colors",
        isSeller || isAdmin
          ? "bg-dark-background/90 border-dark-border"
          : "bg-white/90 border-border"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 text-lg font-bold tracking-tight",
              isSeller || isAdmin ? "text-white" : "text-primary"
            )}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white text-xs font-black">B</span>
            BazaarSetu
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            {isBuyer && (
              <>
                <NavLink href="/" label="Home" active={pathname === "/"} />
                <NavLink href="/marketplace" label="Marketplace" active={pathname === "/marketplace"} />
                <NavLink href="/orders" label="Orders" active={pathname === "/orders" || pathname.startsWith("/orders/")} />
                <Link
                  href="/cart"
                  className="relative flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-white shadow-glow transition hover:bg-primary/90 active:scale-95"
                >
                  <ShoppingCart size={14} />
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}
            {isSeller && (
              <>
                <NavLink href="/seller" label="Dashboard" active={pathname === "/seller"} dark />
                <NavLink href="/seller/products" label="Products" active={pathname === "/seller/products"} dark />
                <NavLink href="/seller/orders" label="Orders" active={pathname === "/seller/orders"} dark />
                <NavLink href="/seller/earnings" label="Earnings" active={pathname === "/seller/earnings"} dark />
              </>
            )}
            {isAdmin && (
              <>
                <NavLink href="/admin" label="Dashboard" active={pathname === "/admin"} dark />
                <NavLink href="/admin/vendors" label="Vendors" active={pathname === "/admin/vendors"} dark />
                <NavLink href="/admin/categories" label="Categories" active={pathname === "/admin/categories"} dark />
                <NavLink href="/admin/refunds" label="Refunds" active={pathname === "/admin/refunds"} dark />
                <NavLink href="/admin/settings" label="Settings" active={pathname === "/admin/settings"} dark />
              </>
            )}

            {!user && (
              <div className="flex items-center gap-1.5 rounded-full border border-border bg-muted p-1">
                <DemoRoleButton role="buyer" icon={<User size={12} />} label="Buyer" />
                <DemoRoleButton role="seller" icon={<Store size={12} />} label="Seller" />
                <DemoRoleButton role="admin" icon={<Shield size={12} />} label="Admin" />
              </div>
            )}

            {user && (
              <div className={cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium", isSeller || isAdmin ? "border-white/10 text-white" : "border-border text-foreground")}>
                <User size={14} />
                <span>{user.name}</span>
              </div>
            )}
          </nav>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} className={isSeller || isAdmin ? "text-white" : "text-foreground"} /> : <Menu size={22} className={isSeller || isAdmin ? "text-white" : "text-foreground"} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={cn("border-t px-4 py-4 md:hidden", isSeller || isAdmin ? "bg-dark-background border-dark-border" : "bg-white border-border")}>
          <div className="flex flex-col gap-2">
            {isBuyer && (
              <>
                <MobileLink href="/" label="Home" isDark={isSeller || isAdmin} />
                <MobileLink href="/marketplace" label="Marketplace" isDark={isSeller || isAdmin} />
                <MobileLink href="/orders" label="Orders" isDark={isSeller || isAdmin} />
                <MobileLink href="/cart" label={`Cart (${cartCount})`} isDark={isSeller || isAdmin} />
              </>
            )}
            {isSeller && (
              <>
                <MobileLink href="/seller" label="Dashboard" isDark />
                <MobileLink href="/seller/products" label="Products" isDark />
                <MobileLink href="/seller/orders" label="Orders" isDark />
                <MobileLink href="/seller/earnings" label="Earnings" isDark />
              </>
            )}
            {isAdmin && (
              <>
                <MobileLink href="/admin" label="Dashboard" isDark />
                <MobileLink href="/admin/vendors" label="Vendors" isDark />
                <MobileLink href="/admin/categories" label="Categories" isDark />
                <MobileLink href="/admin/refunds" label="Refunds" isDark />
                <MobileLink href="/admin/settings" label="Settings" isDark />
              </>
            )}
            {!user && (
              <div className="flex flex-wrap gap-2 pt-2">
                <DemoRoleButton role="buyer" icon={<User size={14} />} label="Buyer" />
                <DemoRoleButton role="seller" icon={<Store size={14} />} label="Seller" />
                <DemoRoleButton role="admin" icon={<Shield size={14} />} label="Admin" />
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, label, active, dark }: { href: string; label: string; active: boolean; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "relative text-sm font-medium transition-colors",
        active
          ? dark ? "text-white" : "text-primary"
          : dark ? "text-white/50 hover:text-white" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
      {active && (
        <span className={cn("absolute -bottom-1 left-0 h-0.5 w-full rounded-full", dark ? "bg-primary" : "bg-primary")} />
      )}
    </Link>
  );
}

function MobileLink({ href, label, isDark }: { href: string; label: string; isDark?: boolean }) {
  return (
    <Link href={href} className={cn("block rounded-xl px-3 py-2.5 text-sm font-medium transition", isDark ? "text-white/80 hover:bg-white/10" : "text-foreground hover:bg-muted")}>
      {label}
    </Link>
  );
}

function DemoRoleButton({ role, icon, label }: { role: "buyer" | "seller" | "admin"; icon: React.ReactNode; label: string }) {
  const setUser = useAppStore((s) => s.setUser);
  const user = useAppStore((s) => s.user);
  const isActive = user?.role === role;

  const href = role === "buyer" ? "/" : role === "seller" ? "/seller" : "/admin";

  return (
    <Link
      href={href}
      onClick={() => {
        const demo = { id: `user-${role}`, name: role === "buyer" ? "Priya Sharma" : role === "seller" ? "Rajesh Gupta" : "Vikram Aditya", role, avatar: "" };
        setUser(demo);
      }}
      className={cn(
        "flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition active:scale-95",
        isActive
          ? role === "admin" ? "bg-purple-600 text-white" : role === "seller" ? "bg-emerald-600 text-white" : "bg-primary text-white"
          : "bg-transparent text-muted-foreground hover:bg-white hover:text-foreground"
      )}
    >
      {icon}
      {label}
    </Link>
  );
}
