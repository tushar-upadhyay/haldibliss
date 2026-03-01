import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
  accent?: "gold" | "spice" | "green";
}

export default function StatsCard({
  title, value, subtitle, icon: Icon, trend, accent = "gold",
}: StatsCardProps) {
  const accents = {
    gold: "bg-haldi-100 text-haldi-600",
    spice: "bg-spice-100 text-spice-600",
    green: "bg-green-100 text-green-600",
  };

  return (
    <div className="bg-white rounded-2xl p-5 border-2 border-spice-100 hover:border-haldi-300 transition-colors duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", accents[accent])}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className={cn("text-xs font-bold px-2 py-1 rounded-full", trend.positive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
            {trend.positive ? "↑" : "↓"} {trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-black text-spice-900 font-heading mb-0.5">{value}</p>
      <p className="text-xs font-bold uppercase tracking-widest text-spice-600">{title}</p>
      {subtitle && <p className="text-xs text-spice-400 mt-1">{subtitle}</p>}
    </div>
  );
}
