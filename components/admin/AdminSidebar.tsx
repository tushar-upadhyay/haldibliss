"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, Boxes, ShoppingBag,
  Leaf, LogOut, X, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Inventory", href: "/admin/inventory", icon: Boxes },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ open, onClose }: Props) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-spice-900/50 z-30 lg:hidden transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-spice-900 z-40 flex flex-col transition-transform duration-300",
          "lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-spice-700">
          <Link href="/" className="flex items-center gap-1.5">
            <Leaf className="w-4 h-4 text-haldi-400 fill-haldi-300" />
            <span className="font-heading font-bold text-lg text-cream tracking-tight">
              HALDI<span className="text-haldi-400">BLISS</span>
            </span>
          </Link>
          <button onClick={onClose} className="lg:hidden text-cream/50 hover:text-cream">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin badge */}
        <div className="px-4 py-3 border-b border-spice-700">
          <div className="bg-haldi-500/20 rounded-xl px-3 py-2">
            <p className="text-xs font-bold text-haldi-300 uppercase tracking-widest">Admin Panel</p>
            <p className="text-xs text-cream/50 mt-0.5 truncate">{user?.phone || "admin"}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={cn(
                  "flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-150 group",
                  active
                    ? "bg-haldi-500 text-spice-900"
                    : "text-cream/70 hover:text-cream hover:bg-spice-800"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </div>
                {active && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-spice-700 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cream/60 hover:text-cream hover:bg-spice-800 transition-colors"
          >
            <Leaf className="w-4 h-4" /> View Store
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cream/60 hover:text-red-400 hover:bg-spice-800 w-full transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
