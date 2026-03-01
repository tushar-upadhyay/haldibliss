import Link from "next/link";
import { Leaf } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-haldi-50 to-spice-100 flex flex-col">
      {/* Header */}
      <header className="p-6">
        <Link href="/" className="inline-flex items-center gap-1.5">
          <Leaf className="w-5 h-5 text-haldi-500 fill-haldi-300" />
          <span className="font-heading font-bold text-xl text-spice-900 tracking-tight">
            HALDI<span className="text-haldi-500">BLISS</span>
          </span>
        </Link>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        {children}
      </div>

      {/* Footer note */}
      <div className="text-center p-6 text-xs text-spice-400">
        By continuing, you agree to our{" "}
        <Link href="#" className="text-haldi-600 hover:underline">Terms</Link> &amp;{" "}
        <Link href="#" className="text-haldi-600 hover:underline">Privacy Policy</Link>
      </div>
    </div>
  );
}
