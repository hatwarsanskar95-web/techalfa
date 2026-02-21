"use client";
import Link from "next/link";
import { 
  SignedIn, 
  SignedOut, 
  SignInButton, 
  UserButton 
} from "@insforge/nextjs";
import { motion } from "framer-motion";

export const Header = () => {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-darkBg/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-black flex items-center gap-2">
          CyberShield<span className="text-accent1">AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Protocol</Link>
        </nav>

        <div className="flex items-center gap-4">
          <SignedIn>
            <Link href="/dashboard" className="text-xs font-black text-slate-400 hover:text-white mr-4 tracking-widest uppercase">
              CONSOLE
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </motion.header>
  );
};
