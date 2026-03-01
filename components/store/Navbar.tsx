"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, User, Search, Menu, X, Leaf } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Our Story", href: "/our-story" },
  { label: "Journey", href: "/journey" },
  { label: "Bliss Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, openCart } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const count = totalItems();
  const role = user?.role?.toLowerCase();
  const showOrders = !!user && role !== "admin";

  return (
    <nav className="sticky top-0 z-50 bg-cream border-b border-spice-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5 shrink-0">
            <Leaf className="w-5 h-5 text-haldi-500 fill-haldi-300" />
            <span className="font-heading font-bold text-xl text-spice-900 tracking-tight">
              HALDI<span className="text-haldi-500">BLISS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold tracking-widest uppercase text-spice-700 hover:text-haldi-600 transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
            {showOrders && (
              <Link
                href="/orders"
                className="text-xs font-semibold tracking-widest uppercase text-spice-700 hover:text-haldi-600 transition-colors duration-150"
              >
                Orders
              </Link>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-spice-700 hover:text-spice-900 transition-colors hidden md:flex">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/profile" className="p-2 text-spice-700 hover:text-spice-900 transition-colors hidden md:flex">
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={openCart}
              className="relative p-2 text-spice-700 hover:text-spice-900 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-haldi-500 text-spice-900 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              className="p-2 text-spice-700 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-cream border-t border-spice-100",
          menuOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-semibold tracking-widest uppercase text-spice-700 hover:text-haldi-600 border-b border-spice-100 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          {showOrders && (
            <Link
              href="/orders"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-semibold tracking-widest uppercase text-spice-700 hover:text-haldi-600 border-b border-spice-100"
            >
              Orders
            </Link>
          )}
          <div className="flex gap-4 pt-3">
            <Link href="/profile" className="flex items-center gap-2 text-sm text-spice-700">
              <User className="w-4 h-4" /> Account
            </Link>
            <button className="flex items-center gap-2 text-sm text-spice-700">
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
