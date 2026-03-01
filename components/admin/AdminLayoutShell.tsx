"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-spice-50 flex">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-spice-100 px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-spice-700 hover:text-spice-900 rounded-lg hover:bg-spice-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="lg:hidden font-heading font-bold text-spice-900">
            HALDI<span className="text-haldi-500">BLISS</span> Admin
          </div>
          <div className="hidden lg:block text-xs text-spice-400 font-medium">
            HaldiBliss Admin Panel
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-haldi-400 flex items-center justify-center text-spice-900 font-bold text-sm">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 md:px-6 py-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
