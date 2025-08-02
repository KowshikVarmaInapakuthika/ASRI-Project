"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BarChart3, Activity, AlertTriangle, Home } from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/demo", icon: Home },
  { name: "Volatility", href: "/volatility", icon: BarChart3 },
  { name: "Anomalies", href: "/anomalies", icon: AlertTriangle },
  { name: "VaR", href: "/var", icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="fixed left-0 top-0 h-screen w-20 bg-black/70 backdrop-blur-md border-r border-cyan-500/30 flex flex-col items-center py-6 space-y-6 z-50">
      {navItems.map(({ name, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link key={name} href={href}>
            <motion.div
              whileHover={{ scale: 1.2 }}
              className={`p-3 rounded-xl cursor-pointer transition-colors ${
                isActive ? "bg-cyan-500/30 text-cyan-400" : "text-gray-400 hover:text-white"
              }`}
            >
              <Icon size={24} />
            </motion.div>
          </Link>
        );
      })}
    </div>
  );
}
