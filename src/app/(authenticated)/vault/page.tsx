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
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPurpose, setNewPurpose] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    loadVault();
  }, []);

  const loadVault = () => {
    try {
      const raw = localStorage.getItem("cybershield_vault") || "[]";
      let data = JSON.parse(raw);
      if (!Array.isArray(data)) data = [];
      setItems(data);
    } catch (err) {
      console.error("Failed to load vault data", err);
      setItems([]);
    }
  };

  const saveItem = () => {
    if (!newPurpose || !newPassword) return;
    const newItem = {
        id: Date.now().toString(),
        purpose: newPurpose,
        password: newPassword,
        createdAt: new Date().toISOString()
    };
    const updated = [newItem, ...items];
    setItems(updated);
    localStorage.setItem("cybershield_vault", JSON.stringify(updated));
    setNewPurpose("");
    setNewPassword("");
    setIsAddModalOpen(false);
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
      alert("Credential copied to neural clipboard");
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const filteredItems = items.filter(item => 
    item.purpose.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent1/20 border border-accent1/30 rounded-2xl flex items-center justify-center neon-glow">
                <Database className="w-6 h-6 text-accent1" />
            </div>
            <div>
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase leading-tight">Secure Vault</h1>
                <div className="flex items-center gap-2 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Encrypted Local Cluster</span>
                </div>
            </div>
        </div>
        
        <div className="flex items-center gap-4">
            <div className="relative group w-full md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input 
                    type="text" 
                    placeholder="Search Cluster..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-[10px] font-bold tracking-widest focus:outline-none focus:border-accent1/30 focus:bg-accent1/5 transition-all text-white placeholder:text-slate-600 uppercase"
                />
            </div>
            <button 
                onClick={() => setIsAddModalOpen(true)}
                className="px-6 py-2.5 bg-accent1 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-accent1/80 transition-all flex items-center gap-2 shadow-lg shadow-accent1/20"
            >
                <Lock className="w-3 h-3" /> New Entry
            </button>
        </div>
      </div>

      {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card w-full max-w-md p-6 border border-white/10 space-y-6"
              >
                  <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                      <Lock className="w-4 h-4 text-accent1" /> Authorized Entry
                  </h3>
                  <div className="space-y-4">
                      <div className="space-y-2">
                          <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Credential Context</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Corporate Database"
                            value={newPurpose}
                            onChange={(e) => setNewPurpose(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-lg py-3 px-4 text-xs text-white focus:outline-none focus:border-accent1/30"
                          />
                      </div>
                      <div className="space-y-2">
                          <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Secret Value</label>
                          <input 
                            type="password" 
                            placeholder="••••••••••••"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-lg py-3 px-4 text-xs text-white focus:outline-none focus:border-accent1/30"
                          />
                      </div>
                  </div>
                  <div className="flex gap-3">
                      <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-white/10 rounded-lg text-[10px] font-black text-slate-500 uppercase hover:bg-white/5 transition-all">Abort</button>
                      <button onClick={saveItem} className="flex-1 py-3 bg-accent1 rounded-lg text-[10px] font-black text-white uppercase hover:bg-accent1/80 transition-all">Commit Entry</button>
                  </div>
              </motion.div>
          </div>
      )}

      <div className="glass-card border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
           <h2 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
             <Key className="w-4 h-4 text-emerald-400" /> Authorized documents
           </h2>
           <div className="flex gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/20" />
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
           </div>
        </div>
        
        <div className="p-0">
          {filteredItems.length === 0 ? (
            <div className="p-20 text-center flex flex-col items-center">
               <Database className="w-12 h-12 text-slate-800 mb-6 opacity-50" />
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Zero Credentials in Current Cluster</p>
               <button onClick={() => setIsAddModalOpen(true)} className="mt-6 text-[10px] font-black text-accent1 uppercase tracking-widest hover:underline decoration-2 underline-offset-4">Inject Manual Protocol</button>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-slate-500 group-hover:text-emerald-400 transition-colors">
                        <Key className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-xs font-black text-white tracking-wide uppercase">{item.purpose}</h3>
                        <p className="text-[8px] font-bold text-slate-600 uppercase flex items-center gap-1 mt-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-500/50" /> {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative group/copy">
                        <code className="text-[10px] font-mono text-emerald-400 bg-emerald-400/5 border border-emerald-400/10 px-4 py-2.5 rounded-lg mr-2 inline-block min-w-[220px] text-center tracking-[0.2em] whitespace-nowrap overflow-hidden">
                          {visiblePasswords.has(item.id) ? item.password : '••••••••••••••••'}
                        </code>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => toggleVisibility(item.id)}
                          className="p-2.5 text-slate-500 hover:text-white bg-white/5 rounded-lg transition-all"
                        >
                          {visiblePasswords.has(item.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => copyToClipboard(item.password)}
                          className="p-2.5 text-slate-500 hover:text-accent1 bg-white/5 rounded-lg transition-all"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-2.5 text-slate-500 hover:text-red-400 bg-white/5 rounded-lg transition-all"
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

