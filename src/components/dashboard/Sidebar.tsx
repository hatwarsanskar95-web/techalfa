"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Shield, 
  LayoutDashboard, 
  FileText, 
  Globe, 
  Search, 
  UserRound, 
  FileCheck, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  Database
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Secure Vault", href: "/vault", icon: Database },
  { name: "Text Scanner", href: "/scanner/text", icon: FileText },
  { name: "URL Scanner", href: "/scanner/url", icon: Globe },
  { name: "CyberSaathi", href: "/cybersaathi", icon: UserRound },
  { name: "FIR Generator", href: "/fir-generator", icon: FileCheck },
  { name: "Profile", href: "/profile", icon: UserRound },
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="fixed left-0 top-0 bottom-0 z-40 bg-[#0F172A]/90 backdrop-blur-xl border-r border-white/5 flex flex-col transition-all duration-300 ease-in-out shadow-[4px_0_24px_rgba(0,0,0,0.2)]"
    >
      {/* Sidebar Header / Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/5 overflow-hidden">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent1/20 border border-accent1/50 flex items-center justify-center shrink-0 neon-glow-blue">
            <Shield className="w-5 h-5 text-accent1" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-black tracking-tight text-white whitespace-nowrap drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              >
                CyberShield <span className="text-accent1 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">AI</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 py-8 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "group flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-300 relative overflow-hidden",
                isActive 
                  ? "bg-accent1/10 text-accent1 neon-glow-blue" 
                  : "text-slate-400 hover:text-white hover:bg-white/5 hover:translate-x-1"
              )}>
                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-accent1 rounded-r-full shadow-[0_0_12px_#3B82F6]"
                  />
                )}
                <item.icon className={cn("w-5 h-5 shrink-0 transition-all duration-300 group-hover:scale-110", isActive && "text-accent1 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]")} />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="text-sm font-bold tracking-wide whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {isCollapsed && (
                    <div className="absolute left-full ml-6 px-3 py-1 bg-[#0F172A] border border-white/10 rounded-md text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50 shadow-xl shadow-black/50">
                        {item.name}
                    </div>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="h-14 border-t border-white/5 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
      >
        {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>
    </motion.aside>
  );
};
