"use client";
import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Shield, Save, CheckCircle2, RefreshCw, ChevronDown } from "lucide-react";

const PURPOSES = [
  "Banking & Finance",
  "Social Media Account",
  "Work / Enterprise SSO",
  "Infrastructure / Cloud DB",
  "Personal Vault Item",
  "Crypto Hardware / Wallet",
  "Communication (Email/Slack)"
];

const getStrength = (pwd: string) => {
  if (!pwd) return { label: "Idle", color: "bg-slate-700", width: "0%" };
  let strength = 0;
  if (pwd.length > 10) strength += 25;
  if (/[A-Z]/.test(pwd)) strength += 25;
  if (/[0-9]/.test(pwd)) strength += 25;
  if (/[^A-Za-z0-9]/.test(pwd)) strength += 25;

  if (strength <= 25) return { label: "WEAK", color: "bg-red-500", width: "25%" };
  if (strength <= 50) return { label: "MEDIUM", color: "bg-amber-500", width: "50%" };
  if (strength <= 75) return { label: "STRONG", color: "bg-blue-500", width: "75%" };
  return { label: "SECURE", color: "bg-emerald-500", width: "100%" };
};

export const PasswordGenerator = () => {
  const [purpose, setPurpose] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");

  const generatePassword = useCallback(() => {
    setIsGenerating(true);
    setSaveStatus("idle");
    
    setTimeout(() => {
      const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
      let pwd = "";
      for (let i = 0; i < 16; i++) {
        pwd += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setGeneratedPassword(pwd);
      setIsGenerating(false);
    }, 400);
  }, []);

  const handlePurposeChange = (val: string) => {
    setPurpose(val);
    generatePassword();
  };

  const saveToVault = () => {
    if (!generatedPassword || !purpose) return;
    try {
      const vaultRaw = localStorage.getItem("cybershield_vault") || "[]";
      const vaultData = JSON.parse(vaultRaw);
      
      vaultData.unshift({
        id: Date.now().toString(),
        purpose,
        password: generatedPassword,
        createdAt: new Date().toISOString()
      });

      localStorage.setItem("cybershield_vault", JSON.stringify(vaultData));
      setSaveStatus("saved");
    } catch (err) {
      console.error("Failed to save to vault", err);
    }
  };

  const strength = getStrength(generatedPassword);

  return (
    <div className="glass-card p-6 border border-white/5 relative overflow-hidden group flex flex-col justify-between h-full min-h-[400px]">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col gap-2 mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Key className="w-4 h-4 text-emerald-400" />
            Neural Pass Generator
          </h3>
          <AnimatePresence>
            {saveStatus === "saved" && (
               <motion.span 
                 initial={{ opacity: 0, x: 10 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0 }}
                 className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full flex items-center gap-1"
               >
                 <CheckCircle2 className="w-3 h-3" /> Saved
               </motion.span>
            )}
          </AnimatePresence>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase">Select purpose to generate and store secure credentials</p>
      </div>

      <div className="space-y-6 relative z-10">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Context / Purpose</label>
          <div className="relative group/select">
            <select 
                value={purpose}
                onChange={(e) => handlePurposeChange(e.target.value)}
                className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3 px-4 text-xs font-bold text-white focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-500/5 transition-all duration-300 appearance-none cursor-pointer"
            >
                <option value="" disabled>Choose Category...</option>
                {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500 pointer-events-none group-focus-within/select:text-emerald-400" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
             <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Generator Output</label>
             <button 
               onClick={generatePassword} 
               disabled={!purpose || isGenerating}
               className="text-[10px] font-black text-emerald-500 hover:text-white transition-colors flex items-center gap-1 disabled:opacity-30"
             >
                <RefreshCw className={`w-3 h-3 ${isGenerating ? 'animate-spin' : ''}`} /> Regenerate
             </button>
          </div>
          <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex flex-col gap-3 min-h-[80px] justify-center relative overflow-hidden">
            {isGenerating ? (
                <div className="flex flex-col items-center gap-1">
                    <div className="w-full h-0.5 bg-emerald-500/10 relative overflow-hidden rounded-full">
                        <motion.div 
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="absolute inset-0 bg-emerald-500"
                        />
                    </div>
                </div>
            ) : generatedPassword ? (
                <>
                    <code className="text-sm font-mono text-white break-all">{generatedPassword}</code>
                    <div className="flex items-center justify-between mt-1">
                        <div className="flex-1 space-y-1.5">
                            <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest">
                                <span className="text-slate-500">Security Score</span>
                                <span className={strength.color.replace('bg-', 'text-')}>{strength.label}</span>
                            </div>
                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: strength.width }}
                                    className={`h-full ${strength.color}`}
                                />
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <p className="text-[10px] font-bold text-slate-600 text-center uppercase tracking-widest italic">Awaiting Protocol Selection</p>
            )}
          </div>
        </div>

        <button 
          onClick={saveToVault}
          disabled={!generatedPassword || saveStatus === "saved"}
          className="w-full h-[48px] bg-emerald-500 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none mt-2"
        >
          <Save className="w-4 h-4" />
          {saveStatus === "saved" ? "STORED SECURELY" : "SAVE TO VAULT"}
        </button>
      </div>
    </div>
  );
};
