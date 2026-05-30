"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, BarChart3, Settings } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { name: "Dashboard", icon: Home, href: "/dashboard" },
  { name: "Courses", icon: BookOpen, href: "/courses" },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-zinc-900 border-r border-white/10 p-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-8">LearnX</h1>

      <nav className="space-y-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
                ${
                  pathname === item.href
                    ? "bg-purple-600 text-white"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}