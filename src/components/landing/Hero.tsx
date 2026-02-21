"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@insforge/nextjs";

export const Hero = () => {
  const { isSignedIn } = useAuth();

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent1 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent2 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 rounded-full bg-accent1/10 border border-accent1/20 text-accent1 text-xs font-black tracking-[0.2em] mb-8"
        >
          NEURAL DEFENSE SYSTEM V1.0
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter"
        >
          <span className="text-white">CyberShield</span>
          <br />
          <span className="bg-gradient-to-r from-accent1 to-accent2 bg-clip-text text-transparent">
            AI Sentience
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          India&apos;s most advanced neural platform for real-time scam detection and 
          incident recovery. Protecting your digital identity with sovereign AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href={isSignedIn ? "/dashboard" : "/login"} className="px-12 py-4 bg-accent1 text-white font-black text-sm rounded-xl hover:bg-accent1/90 transition-all hover:scale-105 tracking-wider shadow-xl shadow-accent1/20">
            {isSignedIn ? "ACCESS MISSION CONTROL" : "INITIATE PROTOCOL"}
          </Link>
        </motion.div>
        
        {/* Mock Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/5"
        >
          {[
            { label: "Active Nodes", val: "2,400+" },
            { label: "Threats Blocked", val: "1.2M" },
            { label: "Neural Accuracy", val: "99.9%" },
            { label: "Response Time", val: "<0.4s" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-2xl font-black text-white">{stat.val}</div>
              <div className="text-xs font-bold text-slate-500 tracking-widest uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
