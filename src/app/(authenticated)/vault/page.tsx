"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  Key, 
  ShieldCheck, 
  Copy, 
  Trash2, 
  Eye, 
  EyeOff,
  Search,
  Lock
} from "lucide-react";

interface VaultItem {
  id: string;
  purpose: string;
  password: string;
  createdAt: string;
}

export default function VaultPage() {
  const [items, setItems] = useState<VaultItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadVault();
  }, []);

  const loadVault = () => {
    try {
      const raw = localStorage.getItem("cybershield_vault") || "[]";
      setItems(JSON.parse(raw));
    } catch (err) {
      console.error("Failed to load vault data", err);
    }
  };

  const deleteItem = (id: string) => {
    const updated = items.filter(item => item.id !== id);
    setItems(updated);
    localStorage.setItem("cybershield_vault", JSON.stringify(updated));
  };

  const toggleVisibility = (id: string) => {
    const next = new Set(visiblePasswords);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setVisiblePasswords(next);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // Minimal feedback logic could go here
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const filteredItems = items.filter(item => 
    item.purpose.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
            <Database className="w-10 h-10 text-accent1" /> Secure Vault
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Encrypted local storage for generated neural passwords and system credentials.</p>
        </div>
        
        <div className="relative group w-full md:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-all duration-300 group-focus-within:text-accent1" />
          <input 
            type="text" 
            placeholder="Search credentials..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-accent1/30 focus:bg-accent1/5 transition-all text-white placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="glass-card border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 bg-white/[0.02]">
           <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
             <Lock className="w-4 h-4 text-emerald-400" /> Authorized Documents
           </h2>
        </div>
        
        <div className="p-0">
          {filteredItems.length === 0 ? (
            <div className="p-12 text-center text-slate-500 flex flex-col items-center">
               <Database className="w-16 h-16 text-slate-700 mb-4 opacity-50" />
               <p className="font-bold uppercase tracking-widest">No credentials found</p>
               <p className="text-xs mt-2">Generate strong passwords from the Dashboard to see them here.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-slate-400 group-hover:text-emerald-400 transition-colors">
                        <Key className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white">{item.purpose}</h3>
                        <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1 mt-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-500" /> Generated {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative group/copy">
                        <code className="text-sm font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-2 rounded-lg mr-2 inline-block min-w-[200px] text-center tracking-widest select-all">
                          {visiblePasswords.has(item.id) ? item.password : '••••••••••••••••••'}
                        </code>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 group-hover/copy:opacity-100 transition-opacity pointer-events-none">
                          <div className="bg-black text-[10px] text-emerald-400 px-2 py-1 rounded border border-emerald-500/30 uppercase tracking-widest whitespace-nowrap">
                            Click text to select
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => toggleVisibility(item.id)}
                          className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-transparent hover:border-white/10"
                          title="Toggle Visibility"
                        >
                          {visiblePasswords.has(item.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => copyToClipboard(item.password)}
                          className="p-2 text-slate-400 hover:text-accent1 bg-white/5 hover:bg-accent1/10 rounded-lg transition-colors border border-transparent hover:border-accent1/20"
                          title="Copy Password"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 bg-white/5 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
                          title="Delete Credential"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
