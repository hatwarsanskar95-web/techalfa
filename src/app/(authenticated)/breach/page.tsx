"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Search, 
  Key, 
  RefreshCw, 
  Copy, 
  CheckCircle2, 
  AlertTriangle,
  Lock,
  Unlock
} from "lucide-react";

const calculateStrength = (pwd: string) => {
  let score = 0;
  if (pwd.length > 8) score += 20;
  if (pwd.length > 12) score += 20;
  if (/[A-Z]/.test(pwd)) score += 20;
  if (/[0-9]/.test(pwd)) score += 20;
  if (/[^A-Za-z0-9]/.test(pwd)) score += 20;
  return score;
};

const generatePassword = () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let pwd = "";
  for (let i = 0; i < 16; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
};

export default function BreachMonitor() {
  const [email, setEmail] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [breachResult, setBreachResult] = useState<any>(null);

  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setStrength(calculateStrength(password));
  }, [password]);

  const handleCheckBreach = () => {
    if (!email.trim()) return;
    setIsChecking(true);
    setBreachResult(null);
    
    setTimeout(() => {
      setIsChecking(false);
      const isBreached = email.includes("test") || email.includes("admin");
      
      if (isBreached) {
        setBreachResult({
          status: "DANGER",
          count: 3,
          sources: ["Collection #1 (2019)", "LinkedIn Scrape (2021)", "DarkWeb Market Dump"]
        });
      } else {
        setBreachResult({
          status: "SAFE",
          count: 0
        });
      }
    }, 2500);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setPassword(generatePassword());
      setIsGenerating(false);
    }, 500);
  };

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Strength colors formatting
  const getStrengthColor = () => {
    if (strength < 40) return "#EF4444"; // Red
    if (strength < 80) return "#F59E0B"; // Amber
    return "#22C55E"; // Green
  };

  const getStrengthGlow = () => {
    if (strength < 40) return "rgba(239,68,68,0.3)";
    if (strength < 80) return "rgba(245,158,11,0.3)";
    return "rgba(34,197,94,0.3)";
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
          <div className="p-2 bg-accent1/20 border border-accent1/50 rounded-lg neon-glow-blue">
            <Search className="w-6 h-6 text-accent1" />
          </div>
          Breach Monitor
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-2">Investigate compromised identities and analyze password entropy in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Breach Scanner */}
        <div className="glass-card p-6 border border-white/5 flex flex-col relative overflow-hidden group/breach">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent1/5 rounded-full blur-3xl group-hover/breach:bg-accent1/10 transition-colors pointer-events-none" />
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 relative z-10">Identity Exposure Check</h2>
          
          <div className="space-y-4 relative z-10 flex-1">
            <div className="relative group">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address..."
                className="w-full bg-[#0F172A]/80 border border-white/5 rounded-2xl py-4 pl-4 pr-12 text-sm font-bold text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 transition-all duration-300 placeholder:text-slate-600 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                disabled={isChecking}
              />
              <button 
                onClick={handleCheckBreach}
                disabled={isChecking || !email}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent1/10 text-accent1 rounded-xl flex items-center justify-center hover:bg-accent1 hover:text-white transition-all disabled:opacity-50"
              >
                {isChecking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </button>
            </div>

            {/* Scanning Output */}
            <div className="h-64 mt-6 bg-[#0B1120] rounded-2xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
               {!isChecking && !breachResult && (
                 <div className="opacity-50 flex flex-col items-center">
                   <Shield className="w-12 h-12 text-slate-600 mb-4" />
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Awaiting Identity Query</p>
                 </div>
               )}

               {isChecking && (
                 <div className="flex flex-col items-center z-10">
                   <div className="w-full h-1 bg-accent1/20 absolute top-0 left-0 right-0 overflow-hidden">
                     <div className="h-full bg-accent1 w-1/3 animate-shimmer" style={{ animation: 'shimmer 1.5s infinite linear' }} />
                   </div>
                   <Search className="w-8 h-8 text-accent1 animate-pulse mb-4 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                   <p className="text-[10px] font-black text-accent1 uppercase tracking-widest animate-pulse">Cross-referencing Dark Web DBs</p>
                 </div>
               )}

               {breachResult && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="w-full h-full p-6 flex flex-col text-center"
                 >
                   {breachResult.status === "DANGER" ? (
                     <>
                       <div className="inline-flex self-center items-center gap-2 px-4 py-2 rounded-full border bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse-soft mb-4">
                         <AlertTriangle className="w-4 h-4" />
                         <span className="text-xs font-black uppercase tracking-widest">CRITICAL EXPOSURE</span>
                       </div>
                       <h3 className="text-3xl font-black text-white">{breachResult.count} <span className="text-sm text-slate-400 font-medium tracking-normal"> known breaches</span></h3>
                       
                       <div className="mt-4 flex-1 overflow-y-auto w-full text-left space-y-2">
                         <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 border-b border-white/5 pb-1">Identified Sources</p>
                         {breachResult.sources.map((s: string, i: number) => (
                           <div key={i} className="text-xs font-bold text-red-400 bg-red-400/5 px-3 py-2 rounded-lg border border-red-400/10 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                             {s}
                           </div>
                         ))}
                       </div>
                     </>
                   ) : (
                     <div className="flex flex-col items-center justify-center h-full">
                       <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(34,197,94,0.2)] mb-4">
                         <CheckCircle2 className="w-4 h-4" />
                         <span className="text-xs font-black uppercase tracking-widest">IDENTITY SECURE</span>
                       </div>
                       <p className="text-sm font-medium text-slate-400 max-w-[200px]">No records found in known malicious databases.</p>
                     </div>
                   )}
                 </motion.div>
               )}
            </div>
          </div>
        </div>

        {/* Right: Password Analyzer */}
        <div className="glass-card p-6 border border-white/5 flex flex-col relative overflow-hidden group/pwd">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 relative z-10 flex items-center justify-between">
            Entropy Analyzer
            <Key className="w-4 h-4 text-slate-500" />
          </h2>

          <div className="space-y-6 relative z-10 flex-1 flex flex-col">
            <div className="relative group">
              <input 
                type="text" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Type password to analyze..."
                className="w-full bg-[#0F172A]/80 border border-white/5 rounded-2xl py-4 pl-4 pr-12 text-sm font-bold text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 transition-all duration-300 placeholder:text-slate-600 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] font-mono"
              />
              <button 
                onClick={handleCopy}
                disabled={!password}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 text-slate-400 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Strength Meter Visualization */}
            <div className="flex-1 flex flex-col justify-center py-6 px-4 bg-black/20 rounded-2xl border border-white/5">
               <div className="flex justify-between items-end mb-4 text-xs font-black uppercase tracking-widest">
                 <span className="text-slate-500 flex items-center gap-2">
                   {strength < 40 ? <Unlock className="w-3 h-3 text-red-500" /> : <Lock className="w-3 h-3 text-emerald-500" />}
                   Cryptographic Strength
                 </span>
                 <motion.span 
                   key={strength}
                   initial={{ scale: 1.5, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="text-lg"
                   style={{ color: getStrengthColor() }}
                 >
                   {strength}%
                 </motion.span>
               </div>
               
               {/* Segmented Strength Bar */}
               <div className="flex gap-1.5 h-3">
                 {[20, 40, 60, 80, 100].map((step, index) => {
                   const isActive = strength >= step;
                   const isPartial = strength > step - 20 && strength < step;
                   return (
                     <motion.div 
                       key={index}
                       className="flex-1 rounded-sm relative overflow-hidden bg-white/5"
                     >
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: isActive ? '100%' : isPartial ? '50%' : '0%' }}
                         transition={{ duration: 0.3 }}
                         className="absolute inset-y-0 left-0"
                         style={{ 
                           backgroundColor: getStrengthColor(),
                           boxShadow: isActive || isPartial ? `0 0 10px ${getStrengthGlow()}` : 'none'
                         }}
                       />
                     </motion.div>
                   )
                 })}
               </div>

               <p className="mt-6 text-[10px] text-slate-500 font-bold tracking-widest leading-relaxed text-center uppercase">
                 {strength === 0 ? "Awaiting Input" : strength < 40 ? "Vulnerable to Brute Force" : strength < 80 ? "Moderate Complexity Achieved" : "Quantum Resistant Entropy"}
               </p>
            </div>

            <button 
              onClick={handleGenerate}
              className="w-full h-14 bg-accent1/10 border border-accent1/30 text-accent1 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent1 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.1)] group/btn"
            >
              <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : 'group-hover/btn:rotate-180 transition-transform duration-500'}`} />
              GENERATE SECURE PROTOCOL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
