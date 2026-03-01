import Link from "next/link";
import { Leaf, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-spice-900 text-cream/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1.5 mb-4">
              <Leaf className="w-5 h-5 text-haldi-400 fill-haldi-300" />
              <span className="font-heading font-bold text-xl text-cream tracking-tight">
                HALDI<span className="text-haldi-400">BLISS</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-cream/60 mb-6">
              Ancient wisdom. Modern wellness. Every product rooted in Ayurveda, crafted for daily bliss.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-cream/50 hover:text-haldi-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream/50 hover:text-haldi-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream/50 hover:text-haldi-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-cream font-semibold tracking-widest text-xs uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["Shop", "Our Story", "Journey", "Bliss Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-cream/60 hover:text-haldi-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-cream font-semibold tracking-widest text-xs uppercase mb-5">Help</h4>
            <ul className="space-y-3 text-sm">
              {["Track Order", "Returns & Refunds", "Shipping Policy", "Privacy Policy", "Terms of Use"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-cream/60 hover:text-haldi-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-cream font-semibold tracking-widest text-xs uppercase mb-5">Golden Updates</h4>
            <p className="text-sm text-cream/60 mb-4">
              Subscribe for Ayurvedic wisdom, new launches & exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-spice-800 border border-spice-700 rounded-lg px-3 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:outline-none focus:border-haldi-500 transition-colors"
              />
              <button className="bg-haldi-500 text-spice-900 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-haldi-400 transition-colors whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-spice-700 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <p>© 2024 HaldiBliss. All rights reserved.</p>
          <p>Made with 💛 in India. 100% Organic & Cruelty-Free.</p>
        </div>
      </div>
    </footer>
  );
}
