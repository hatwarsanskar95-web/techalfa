"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Key, Shield, Save, CheckCircle2, RefreshCw } from "lucide-react";

export const PasswordGenerator = () => {
  const [purpose, setPurpose] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");

  const generateAndSave = () => {
    if (!purpose) return;
    setIsGenerating(true);
    setSaveStatus("idle");

    // Basic secure password generation logic
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let pwd = "";
    for (let i = 0; i < 18; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    setGeneratedPassword(pwd);
    setIsGenerating(false);

    // Save to Vault (localStorage)
    try {
      const vaultRaw = localStorage.getItem("cybershield_vault") || "[]";
      const vaultData = JSON.parse(vaultRaw);
      
      vaultData.unshift({
        id: Date.now().toString(),
        purpose,
        password: pwd,
        createdAt: new Date().toISOString()
      });

      localStorage.setItem("cybershield_vault", JSON.stringify(vaultData));
      setSaveStatus("saved");
    } catch (err) {
      console.error("Failed to save to vault", err);
    }
  };

  return (
    <div className="glass-card p-6 border border-white/5 relative overflow-hidden group col-span-1 md:col-span-2 lg:col-span-1 flex flex-col justify-between h-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col gap-2 mb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Key className="w-4 h-4 text-emerald-400" />
            Neural Pass Generator
          </h3>
          {saveStatus === "saved" && (
             <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full flex items-center gap-1">
               <CheckCircle2 className="w-3 h-3" /> Saved to Vault
             </span>
          )}
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase">Input purpose to generate and store secure credentials</p>
      </div>

      <div className="space-y-4 relative z-10 mt-auto">
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1 mb-1 block">Context / Purpose</label>
          <input 
            type="text" 
            value={purpose}
            onChange={(e) => {
              setPurpose(e.target.value);
              setSaveStatus("idle");
              setGeneratedPassword("");
            }}
            placeholder="e.g. AWS Production DB..."
            className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3 px-4 text-xs font-bold text-white focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-500/5 transition-all duration-300 placeholder:text-slate-600"
          />
        </div>

        {generatedPassword && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-black/40 border border-emerald-500/20 rounded-xl flex items-center justify-between"
          >
            <code className="text-xs font-mono text-emerald-400 break-all pr-2">{generatedPassword}</code>
            <Shield className="w-4 h-4 text-emerald-500 shrink-0" />
          </motion.div>
        )}

        <button 
          onClick={generateAndSave}
          disabled={!purpose || isGenerating}
          className="w-full h-[42px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
          {isGenerating ? "GENERATING..." : "GENERATE & SAVE TO VAULT"}
        </button>
      </div>
    </div>
  );
};
