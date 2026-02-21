"use client";
import { SignIn } from "@insforge/nextjs";
import { Shield } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-darkBg text-white flex flex-col items-center justify-center p-6 lg:p-12 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent1 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent2 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 w-full max-w-md"
      >
        <div className="mb-10 text-center">
            <div className="inline-flex p-4 bg-accent1/10 rounded-2xl border border-accent1/20 mb-6 glass-card shadow-accent1/20 shadow-2xl">
                <Shield className="w-12 h-12 text-accent1" />
            </div>
            <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Neural Access</h1>
            <p className="text-slate-500 text-sm font-medium">Verify your identity to enter the CyberShield network.</p>
        </div>

        <div className="glass-card p-1 overflow-hidden rounded-3xl border-accent1/10 group hover:border-accent1/30 transition-all">
          <SignIn />
        </div>

        <div className="mt-8 text-center">
            <div className="text-[10px] font-black tracking-[0.3em] text-slate-700 uppercase">
                ENCRYPTED TRANSIT · AES-256 GCM
            </div>
        </div>
      </motion.div>
    </div>
  );
}
