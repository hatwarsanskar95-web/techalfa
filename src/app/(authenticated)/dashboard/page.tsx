"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Activity, 
  AlertTriangle, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  Clock, 
  ChevronRight,
  FileText,
  Globe,
  FileCheck,
  TrendingUp,
  Key,
  Shield,
  Save,
  CheckCircle2,
  RefreshCw
} from "lucide-react";
import Link from "next/link";

// --- Components ---

const AnimatedCounter = ({ value, duration = 1.5 }: { value: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace(/,/g, ''), 10);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <>{count.toLocaleString()}</>;
};

const StatCard = ({ title, value, icon: Icon, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6 border border-white/5 hover:border-white/10 transition-all group overflow-hidden relative"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-10 rounded-full -mr-12 -mt-12 bg-${color}`} />
    
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl bg-${color}/10 border border-${color}/20 text-${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
        <ArrowUpRight className="w-3 h-3" />
        +12.5%
      </div>
    </div>
    
    <div>
      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{title}</h3>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: delay + 0.2 }}
        className="text-3xl font-black text-white"
      >
        <AnimatedCounter value={value} />
      </motion.p>
    </div>
  </motion.div>
);

const QuickAction = ({ title, href, icon: Icon, description }: any) => (
  <Link href={href} className="flex-1">
    <div className="glass-card p-5 border border-white/5 hover:border-accent1/30 hover:bg-accent1/5 transition-all group cursor-pointer h-full">
      <div className="flex items-center gap-4 mb-3">
        <div className="p-2.5 rounded-lg bg-white/5 group-hover:bg-accent1/10 text-slate-400 group-hover:text-accent1 transition-all">
          <Icon className="w-5 h-5" />
        </div>
        <h4 className="text-sm font-black text-white uppercase tracking-tight">{title}</h4>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
    </div>
  </Link>
);

const ActivityRow = ({ type, risk, score, date }: any) => {
  const riskColor = 
    risk === "HIGH" ? "text-red-400 bg-red-500/10 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse-soft" :
    risk === "MEDIUM" ? "text-amber-400 bg-amber-400/10 border-amber-400/20" :
    "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";

  return (
    <div className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
          {type === "URL" ? <Globe className="w-4 h-4" /> : type === "TEXT" ? <FileText className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
        </div>
        <div>
          <p className="text-sm font-bold text-white uppercase tracking-tight">{type} SCAN</p>
          <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {date}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-12">
        <div className={`text-[10px] font-black px-3 py-1.5 rounded-md border ${riskColor} tracking-widest flex items-center gap-2 transition-all duration-300`}>
          {risk === "HIGH" && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#EF4444]" />}
          {risk}
        </div>
        <div className="text-right min-w-[60px]">
          <p className="text-sm font-black text-white">{score}%</p>
          <p className="text-[10px] font-bold text-slate-600 uppercase">SAFETY</p>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-white transition-colors" />
      </div>
    </div>
  );
};

// --- Live Data Components ---

const LiveDetectionBar = ({ label, percentage, color }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
      <span>{label}</span>
      <span className={`text-${color}`}>{percentage}%</span>
    </div>
    <div className="h-1.5 w-full bg-[#0F172A] rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, type: 'spring' }}
        className={`h-full bg-${color}`}
        style={{ filter: `drop-shadow(0 0 8px ${color === 'red-500' ? '#EF4444' : color === 'amber-500' ? '#F59E0B' : '#3B82F6'})` }}
      />
    </div>
  </div>
);

import { PasswordGenerator } from "@/components/dashboard/PasswordGenerator";

// --- Page Component ---

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Mission Control</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Real-time neural monitoring and threat assessment active.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent1/10 rounded-xl border border-accent1/20">
          <div className="w-2 h-2 bg-accent1 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-accent1 uppercase tracking-widest">System Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Scans" value="1,284" icon={Activity} color="accent1" delay={0.1} />
        <StatCard title="High Risk" value="42" icon={AlertTriangle} color="red-500" delay={0.2} />
        <StatCard title="Suspicious" value="156" icon={Zap} color="amber-500" delay={0.3} />
        <StatCard title="Safety Clean" value="1,086" icon={ShieldCheck} color="emerald-500" delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass-card border border-white/5 flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent1" /> Recent Operations
            </h2>
            <button className="text-[10px] font-black text-slate-500 hover:text-white transition-colors uppercase tracking-widest">View All</button>
          </div>
          <div className="flex-1 overflow-hidden">
             <ActivityRow type="URL" risk="SAFE" score="98.2" date="2 mins ago" />
             <ActivityRow type="TEXT" risk="HIGH" score="12.5" date="15 mins ago" />
             <ActivityRow type="BREACH" risk="MEDIUM" score="45.8" date="1 hour ago" />
             <ActivityRow type="URL" risk="SAFE" score="99.9" date="3 hours ago" />
          </div>
        </div>

        {/* Side Panel: Quick Tools & Real-time Intel */}
        <div className="space-y-6 flex flex-col">
          <PasswordGenerator />
          
          {/* Live Threat Vectors */}
          <div className="glass-card p-6 border border-white/5 flex-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-colors" />
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center justify-between">
              Live Threat Vectors
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            </h3>
            
            <div className="space-y-5">
              <LiveDetectionBar label="Phishing Scams" percentage={78} color="red-500" />
              <LiveDetectionBar label="Malware Payload" percentage={45} color="amber-500" />
              <LiveDetectionBar label="SQL Injection" percentage={32} color="blue-500" />
              <LiveDetectionBar label="Ransomware" percentage={15} color="purple-500" />
            </div>

            <div className="mt-6 pt-4 border-t border-white/5">
               <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase">
                 <svg className="w-3 h-3 text-red-500 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.536-7.071l-2.828 2.828m-5.657 5.657l-2.828 2.828M20.464 20.464l-2.828-2.828M6.343 6.343L3.515 3.515"/></svg>
                 Analyzing real-time network packets
               </div>
            </div>
          </div>

          {/* Visualization Placeholder (Neural Threat Map) */}
          <div className="glass-card p-6 border border-white/5 bg-gradient-to-br from-accent1/5 to-transparent relative overflow-hidden group h-64 flex flex-col">
             <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">Neural Threat Map</h3>
                <div className="flex-1 flex items-end justify-between gap-1 relative z-10 w-full">
                  {/* Subtle horizontal grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none opacity-20">
                    <div className="w-full h-[1px] bg-accent1/20" />
                    <div className="w-full h-[1px] bg-accent1/20" />
                    <div className="w-full h-[1px] bg-accent1/20" />
                    <div className="w-full h-[1px] bg-accent1/20" />
                  </div>
                  
                  {[40, 70, 45, 90, 65, 80, 55, 75, 50, 85].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: `${Math.random() * 20 + 10}%` }}
                      animate={{ height: [`${Math.random() * 40 + 20}%`, `${h}%`, `${Math.random() * 30 + 50}%`] }}
                      transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: i * 0.1 }}
                      className="flex-1 bg-accent1/20 w-full rounded-t-sm group-hover:bg-accent1/40 transition-all duration-300 relative overflow-hidden"
                    >
                       <div className="absolute inset-x-0 top-0 h-1 bg-accent1 rounded-t-sm shadow-[0_0_10px_#3B82F6] opacity-50 group-hover:opacity-100 transition-opacity" />
                       <div className="absolute inset-0 bg-gradient-to-t from-transparent to-accent1/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>Sectors Alpha-Zulu</span>
                  <span className="text-accent1 animate-pulse">Live</span>
                </div>
             </div>
             {/* Background Grid */}
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                  style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '15px 15px' }} 
             />
          </div>
        </div>
      </div>
    </div>
  );
}
