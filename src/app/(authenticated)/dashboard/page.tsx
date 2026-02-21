"use client";
import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  RefreshCw,
  Search,
  ArrowDownRight,
  Radar,
  Lock,
  Cpu,
  Server,
  Terminal,
  Wifi,
  Skull
} from "lucide-react";
import Link from "next/link";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as ReRadar
} from 'recharts';
import { PasswordGenerator } from "@/components/dashboard/PasswordGenerator";

// --- Components ---

const AnimatedCounter = ({ value, duration = 1.5 }: { value: number, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const target = value;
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
  }, [value, duration]);

  return <>{count.toLocaleString()}</>;
};

const MiniStat = ({ label, value, color }: any) => (
    <div className="flex flex-col border-l border-white/5 pl-3">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
        <span className={`text-xs font-black text-${color}`}>{value}</span>
    </div>
);

const StatCard = ({ title, value, icon: Icon, color, delay, trend }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay }}
    className="glass-card p-4 border border-white/5 hover:border-white/10 transition-all group overflow-hidden relative"
  >
    <div className={`absolute -right-4 -top-4 w-20 h-20 blur-2xl opacity-5 rounded-full bg-${color}`} />
    
    <div className="flex items-center gap-3 mb-2">
      <div className={`p-2 rounded-lg bg-${color}/10 border border-${color}/20 text-${color}`}>
        <Icon className="w-4 h-4" />
      </div>
      <h3 className="text-slate-400 text-[9px] font-black uppercase tracking-widest">{title}</h3>
    </div>
    
    <div className="flex items-end justify-between">
      <p className="text-2xl font-black text-white leading-none tracking-tight">
        <AnimatedCounter value={value} />
      </p>
      {trend && (
        <div className={`flex items-center gap-0.5 text-[8px] font-black ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {trend > 0 ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  </motion.div>
);

const ThreatIntelRow = ({ type, source, time }: any) => (
    <div className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0 group/row">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
        <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-white uppercase truncate">{type}</p>
            <p className="text-[8px] font-medium text-slate-500 uppercase truncate">Source: {source} • {time}</p>
        </div>
        <div className="p-1 rounded bg-white/5 opacity-0 group-hover/row:opacity-100 transition-opacity">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
        </div>
    </div>
);

const ActivityRow = ({ type, risk, score, date, content }: any) => {
  const riskColor = 
    risk === "HIGH" ? "text-red-400 bg-red-500/10 border-red-500/30" :
    risk === "MEDIUM" ? "text-amber-400 bg-amber-400/10 border-amber-400/20" :
    "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";

  return (
    <div className="flex items-center justify-between p-3 border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
      <div className="flex items-center gap-3 flex-1 overflow-hidden">
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 shrink-0">
          {type === "URL" ? <Globe className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-white uppercase tracking-tight truncate pr-4">{content || `${type} PROTOCOL`}</p>
          <p className="text-[9px] font-bold text-slate-600 flex items-center gap-1">
            <Clock className="w-2.5 h-2.5" /> {new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 shrink-0">
        <div className={`text-[9px] font-black px-2 py-1 rounded border ${riskColor} tracking-widest`}>
          {risk}
        </div>
        <div className="text-right min-w-[40px]">
          <p className="text-xs font-black text-white">{score}%</p>
        </div>
        <ChevronRight className="w-3 h-3 text-slate-700 group-hover:text-white transition-colors" />
      </div>
    </div>
  );
};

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

// --- Page Component ---

export default function DashboardPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 1284,
    high: 42,
    medium: 156,
    safe: 1082
  });

  const [radarData] = useState([
    { subject: 'Persistence', A: 120, fullMark: 150 },
    { subject: 'Encryption', A: 98, fullMark: 150 },
    { subject: 'Anonymity', A: 86, fullMark: 150 },
    { subject: 'Threats', A: 45, fullMark: 150 },
    { subject: 'Integrity', A: 140, fullMark: 150 },
    { subject: 'Neural', A: 110, fullMark: 150 },
  ]);

  const fetchLogs = async () => {
    try {
      const response = await fetch('/api/user/logs');
      if (response.ok) {
        const data = await response.json();
        setLogs(data);
        
        if (data.length > 0) {
            const s = {
                total: data.length + 1280,
                high: data.filter((l: any) => l.is_fraud || l.risk_score < 30).length + 42,
                medium: data.filter((l: any) => !l.is_fraud && l.risk_score >= 30 && l.risk_score < 70).length + 156,
                safe: data.filter((l: any) => l.risk_score >= 70).length + 1082
              };
              setStats(s);
        }
      } else {
        console.warn("Logs API returned status:", response.status);
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 45000);
    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => [
    { name: '00:00', threats: 12, safe: 45 },
    { name: '04:00', threats: 18, safe: 52 },
    { name: '08:00', threats: 15, safe: 48 },
    { name: '12:00', threats: 25, safe: 61 },
    { name: '16:00', threats: 32, safe: 55 },
    { name: '20:00', threats: 45, safe: 70 },
    { name: '23:59', threats: 38, safe: 65 },
  ], []);

  return (
    <div className="space-y-6 pb-12 overflow-x-hidden">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent1/20 border border-accent1/30 rounded-2xl flex items-center justify-center neon-glow">
                <ShieldCheck className="w-6 h-6 text-accent1" />
            </div>
            <div>
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase leading-tight">Neural Control</h1>
                <div className="flex items-center gap-3 mt-0.5">
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Core Active</span>
                    </div>
                    <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">•</span>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Node: AP-SOUTH-1A</span>
                </div>
            </div>
        </div>
        
        <div className="grid grid-cols-4 gap-4 p-2 bg-black/20 border border-white/5 rounded-2xl">
            <MiniStat label="Latency" value="24ms" color="emerald-500" />
            <MiniStat label="Uptime" value="99.9%" color="accent1" />
            <MiniStat label="Nodes" value="128" color="purple-500" />
            <MiniStat label="threats" value="0.04s" color="red-500" />
        </div>
      </div>

      {/* Stats Density Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="System Operations" value={stats.total} icon={Cpu} color="accent1" delay={0.1} trend={12} />
        <StatCard title="Critical Breaches" value={stats.high} icon={Skull} color="red-500" delay={0.2} trend={-4} />
        <StatCard title="Suspicious Link" value={stats.medium} icon={Wifi} color="amber-500" delay={0.3} trend={8} />
        <StatCard title="Verified Safe" value={stats.safe} icon={Lock} color="emerald-500" delay={0.4} trend={15} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Main Intelligence Section */}
        <div className="xl:col-span-3 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Visual Radar */}
                <div className="glass-card p-5 border border-white/5 flex flex-col items-center justify-center min-h-[300px] relative">
                    <h3 className="absolute top-5 left-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">System Integrity Radar</h3>
                    <div className="flex-1 w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 8, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                <ReRadar
                                    name="System"
                                    dataKey="A"
                                    stroke="#3B82F6"
                                    strokeWidth={2}
                                    fill="#3B82F6"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Threat Analysis Chart */}
                <div className="lg:col-span-2 glass-card p-5 border border-white/5 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-accent1" /> Neural Traffic Analysis
                        </h2>
                        <div className="flex gap-3">
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent1" />
                                <span className="text-[8px] font-bold text-slate-500 uppercase">SAFE</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                <span className="text-[8px] font-bold text-slate-500 uppercase">RISK</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 min-h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="gSafe" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="gRisk" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                                <XAxis dataKey="name" hide />
                                <YAxis hide domain={[0, 100]} />
                                <Tooltip contentStyle={{ backgroundColor: '#0B1120', border: '1px solid #1E293B', fontSize: '9px', borderRadius: '8px' }} />
                                <Area type="monotone" dataKey="safe" stroke="#3B82F6" strokeWidth={2} fill="url(#gSafe)" />
                                <Area type="monotone" dataKey="threats" stroke="#EF4444" strokeWidth={2} fill="url(#gRisk)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Middle Dense Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {/* Recent Activity */}
                <div className="glass-card border border-white/5 flex flex-col min-h-[400px]">
                    <div className="p-4 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                            <Activity className="w-4 h-4 text-accent1" /> Operation Logs
                        </h2>
                        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">LIVE DECRYPTION</span>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-[450px] custom-scrollbar">
                        <AnimatePresence mode="popLayout">
                            {isLoading ? (
                                <div className="p-12 text-center text-slate-600 font-black uppercase tracking-[0.2em] text-[8px]">
                                    <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-4 opacity-20" />
                                    SYNCING PROTOCOLS...
                                </div>
                            ) : logs.length > 0 ? (
                                logs.map((log, i) => (
                                    <motion.div key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                                        <ActivityRow 
                                            type={log.type} 
                                            risk={log.is_fraud ? "HIGH" : log.risk_score < 70 ? "MEDIUM" : "SAFE"} 
                                            score={log.risk_score} 
                                            date={log.created_at}
                                            content={log.content}
                                        />
                                    </motion.div>
                                ))
                            ) : (
                                <div className="p-12 text-center text-slate-600 font-black uppercase tracking-widest text-[8px]">
                                    SILENT SECTOR. NO LOGS DETECTED.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Threat Intel Feed */}
                <div className="glass-card p-5 border border-white/5 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-red-500" /> Global Threat Intel
                        </h2>
                        <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 text-[8px] font-black">CRITICAL</span>
                    </div>
                    <div className="space-y-1">
                        <ThreatIntelRow type="DDoS Inbound" source="RU-MOS-01" time="2s ago" />
                        <ThreatIntelRow type="Bank API Leak" source="IN-MUM-04" time="15s ago" />
                        <ThreatIntelRow type="Phish Cluster" source="US-SFO-02" time="1m ago" />
                        <ThreatIntelRow type="SQLi Surge" source="DE-BER-01" time="3m ago" />
                        <ThreatIntelRow type="Ransom Hunt" source="BR-SAO-08" time="5m ago" />
                        <ThreatIntelRow type="Auth Bypass" source="CN-SHA-01" time="12m ago" />
                        <ThreatIntelRow type="SSH Brute" source="FR-PAR-03" time="18m ago" />
                    </div>
                    <div className="mt-auto pt-4 flex gap-2">
                        <button className="flex-1 py-2 bg-white/5 border border-white/10 rounded-lg text-[8px] font-black text-slate-400 uppercase hover:bg-white/10 transition-all">Export Report</button>
                        <button className="flex-1 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-[8px] font-black text-red-500 uppercase hover:bg-red-500/20 transition-all">Clear Feed</button>
                    </div>
                </div>
            </div>
        </div>

        {/* Dense Sidebar */}
        <div className="space-y-6">
          <PasswordGenerator />
          
          <div className="glass-card p-5 border border-white/5 space-y-5">
            <h3 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center justify-between">
              Live Network Pulse
              <div className="flex gap-0.5">
                  <div className="w-1 h-3 bg-accent1 rounded-full" />
                  <div className="w-1 h-3 bg-accent1/50 rounded-full" />
                  <div className="w-1 h-3 bg-accent1/20 rounded-full" />
              </div>
            </h3>

            <div className="space-y-4">
                <div className="flex items-center justify-between text-[8px] font-black text-slate-500 uppercase">
                    <span>Active Sessions</span>
                    <span className="text-white">1,402</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ width: '85%' }} className="h-full bg-accent1 shadow-[0_0_10px_#3B82F6]" />
                </div>

                <div className="flex items-center justify-between text-[8px] font-black text-slate-500 uppercase">
                    <span>CPU LOAD</span>
                    <span className="text-white">54%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ width: '54%' }} className="h-full bg-purple-500 shadow-[0_0_10px_#A855F7]" />
                </div>

                <div className="flex items-center justify-between text-[8px] font-black text-slate-500 uppercase">
                    <span>Memory Allocation</span>
                    <span className="text-white">8.2 GB</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ width: '62%' }} className="h-full bg-blue-500 shadow-[0_0_10px_#3B82F6]" />
                </div>
            </div>
          </div>

          <div className="glass-card p-5 border border-white/5 bg-gradient-to-br from-red-500/5 to-transparent">
              <div className="flex items-center gap-2 mb-4">
                  <Server className="w-4 h-4 text-red-400" />
                  <h3 className="text-[10px] font-black text-white uppercase tracking-widest leading-none">Vulnerability Log</h3>
              </div>
              <div className="space-y-2">
                  <div className="p-2 border border-white/5 rounded-lg bg-black/20">
                      <p className="text-[8px] font-black text-red-400 uppercase mb-0.5">CVE-2026-X01</p>
                      <p className="text-[7px] font-bold text-slate-600 uppercase">Remote code execution risk detected in edge nodes.</p>
                  </div>
                  <div className="p-2 border border-white/5 rounded-lg bg-black/20">
                      <p className="text-[8px] font-black text-amber-500 uppercase mb-0.5">CVE-2026-L42</p>
                      <p className="text-[7px] font-bold text-slate-600 uppercase">Insecure direct object reference found in API v2.</p>
                  </div>
              </div>
              <button className="w-full mt-4 py-2 border border-white/10 rounded-lg text-[8px] font-black text-slate-400 uppercase tracking-widest hover:bg-white/5 transition-all">Scan All Infrastructure</button>
          </div>
        </div>
      </div>
    </div>
  );
}

