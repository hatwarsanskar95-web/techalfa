"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Globe, CheckCircle2, AlertTriangle, ChevronRight, Zap, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

// Same CircularProgress component logic
const CircularProgress = ({ score, risk }: { score: number, risk: string }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const color = risk === 'HIGH' ? '#EF4444' : risk === 'MEDIUM' ? '#F59E0B' : '#22C55E';
  const shadowColor = risk === 'HIGH' ? 'rgba(239,68,68,0.5)' : risk === 'MEDIUM' ? 'rgba(245,158,11,0.5)' : 'rgba(34,197,94,0.5)';
  const label = risk === 'HIGH' ? 'THREAT MATCH' : risk === 'MEDIUM' ? 'SUSPICIOUS' : 'SECURE';

  return (
    <div className="relative w-36 h-36 group">
      <div className="absolute inset-0 rounded-full animate-pulse-soft" style={{ boxShadow: `0 0 20px ${shadowColor}` }} />
      <svg className="w-full h-full transform -rotate-90 relative z-10">
        <circle cx="72" cy="72" r="60" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
        <motion.circle 
          cx="72" cy="72" r="60" 
          stroke={color} 
          strokeWidth="8" 
          fill="none" 
          strokeDasharray={2 * Math.PI * 60}
          strokeLinecap="round"
          initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
          animate={{ strokeDashoffset: (2 * Math.PI * 60) - (score / 100) * (2 * Math.PI * 60) }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="text-4xl font-black text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] leading-none"
        >
          {score}%
        </motion.span>
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
          {label}
        </span>
      </div>
    </div>
  );
};

export default function URLScanner() {
  const [url, setUrl] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async () => {
    if (!url.trim()) return;
    setIsScanning(true);
    setResult(null);
    
    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "url", content: url.trim() })
      });

      if (!response.ok) {
        throw new Error("Scan API responded with an error");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({
        risk: "MEDIUM",
        score: 50,
        message: "Analysis connection disrupted. Unable to verify exact neural footprint.",
        flags: ["System Disruption"]
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
          <div className="p-2 bg-accent1/20 border border-accent1/50 rounded-lg neon-glow-blue">
            <Globe className="w-6 h-6 text-accent1" />
          </div>
          URL Scanner
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-2">Deep packet inspection to identify malicious domains and phishing links.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="glass-card p-6 border border-white/5 flex flex-col">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Target Locator</h2>
          
          <div className="relative group/input mb-6">
            <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within/input:text-accent1 transition-colors z-10" />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/verify..."
              className="w-full bg-[#0F172A]/80 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 transition-all duration-300 placeholder:text-slate-600 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)] relative z-0"
              disabled={isScanning}
            />
            {/* Scanning Beam horizontally */}
            <AnimatePresence>
              {isScanning && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 overflow-hidden rounded-2xl pointer-events-none border border-accent1/50"
                >
                  <div className="w-[100px] h-full absolute top-0 bottom-0 bg-gradient-to-r from-transparent via-accent1/30 to-transparent" 
                       style={{ animation: 'shimmer 2s infinite linear' }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={handleScan}
            disabled={isScanning || !url.trim()}
            className="w-full h-14 bg-accent1 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent1/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-accent1/20 disabled:opacity-50 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
          >
            {isScanning ? "INTERROGATING TARGET..." : "INITIATE SCAN"}
          </button>
          
          <div className="mt-8 pt-6 border-t border-white/5">
             <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Recent Targets</h3>
             <div className="space-y-2">
                 {['https://secure-login-update.com', 'https://github.com/tech', 'http://verification-084.biz'].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setUrl(item)}>
                        <span className="text-xs font-medium text-slate-300 truncate pr-4">{item}</span>
                        <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                    </div>
                 ))}
             </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="glass-card p-6 border border-white/5 min-h-[500px] flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent1/5 rounded-full blur-3xl group-hover:bg-accent1/10 transition-colors" />
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 relative z-10">Analysis Result</h2>
          
          <div className="flex-1 flex flex-col items-center justify-center relative z-10 text-center">
            {!result && !isScanning && (
              <div className="opacity-50 flex flex-col items-center">
                <Shield className="w-16 h-16 text-slate-600 mb-4" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Awaiting Target URL</p>
              </div>
            )}

            {isScanning && (
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-white/10 border-t-accent1 animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-white/5 border-b-accent2 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '3s' }} />
                </div>
                <p className="text-[10px] font-black text-accent1 uppercase tracking-widest animate-pulse">Running Origin Checks</p>
                <div className="mt-4 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Threat Vector Analysis:</span>
                  <motion.span 
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="text-lg font-black text-white"
                  >
                    0x{Math.floor(Math.random() * 1000).toString(16).toUpperCase()}
                  </motion.span>
                </div>
              </div>
            )}

            {result && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex flex-col items-center"
              >
                <CircularProgress score={result.score} risk={result.risk} />
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="mt-6 flex flex-col items-center"
                >
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
                    result.risk === 'HIGH' ? 'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse-soft' : 
                    'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                  }`}>
                    {result.risk === 'HIGH' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                    <span className="text-xs font-black uppercase tracking-widest">{result.risk} RISK DETECTED</span>
                  </div>

                  <p className="mt-4 text-sm font-medium text-slate-300 max-w-sm">{result.message}</p>
                </motion.div>

                {result.flags && result.flags.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="mt-8 w-full text-left"
                  >
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 border-b border-white/5 pb-2">Red Flags Identified</h4>
                    <ul className="space-y-2">
                      {result.flags.map((flag: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-bold text-red-400 bg-red-400/5 px-3 py-2 rounded-lg border border-red-400/10">
                          <ChevronRight className="w-3 h-3 text-red-500" />
                          {flag}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  className="mt-8"
                >
                  <Link href="/dashboard" className="flex items-center gap-2 text-[10px] font-black text-accent1 uppercase tracking-widest hover:text-white transition-colors group">
                    View in Mission Control <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
