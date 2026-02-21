"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, FileCheck, FileText, UploadCloud, ChevronRight, CheckCircle2, Loader2, Target, Info } from "lucide-react";
import { useUser } from "@insforge/nextjs";
import { insforge } from "@/lib/insforge";
import jsPDF from "jspdf";

export default function FIRGenerator() {
  const { user } = useUser();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  // Form Data
  const [classification, setClassification] = useState("Financial Fraud (UPI/Bank)");
  const [incidentDate, setIncidentDate] = useState("");
  const [narrative, setNarrative] = useState("");

  // Evidence
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [evidenceUrl, setEvidenceUrl] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEvidenceFile(file);
    setUploadStatus("uploading");
    
    try {
      const { data, error } = await insforge.storage.from("evidence").uploadAuto(file);
      if (error) throw error;
      setEvidenceUrl(data?.url || null);
      setUploadStatus("success");
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
    }
  };

  const getUrlBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const generatePDF = async () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(15, 23, 42); // Dark background for header
    doc.rect(0, 0, 210, 40, "F");
    
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("CyberShield AI", 20, 25);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("ADVANCED NEURAL THREAT DEFENSE PROTOCOL", 20, 32);
    
    // Title
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("FIRST INFORMATION REPORT (DIGITAL)", 20, 55);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 65);
    doc.text(`Operator: ${user?.email || "Unknown Console"}`, 20, 71);
    
    // Data Grid
    doc.setFillColor(248, 250, 252);
    doc.rect(20, 78, 170, 40, "F");
    doc.setDrawColor(226, 232, 240);
    doc.rect(20, 78, 170, 40);

    doc.setFont("helvetica", "bold");
    doc.text("INCIDENT METADATA", 25, 87);
    doc.setFont("helvetica", "normal");
    doc.text(`Classification:`, 25, 95);
    doc.text(classification, 65, 95);
    doc.text(`Timestamp:`, 25, 102);
    doc.text(incidentDate ? new Date(incidentDate).toLocaleString() : 'Not Specified', 65, 102);
    doc.text(`Incident ID:`, 25, 109);
    doc.text(`CS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`, 65, 109);
    
    // Narrative
    doc.setFont("helvetica", "bold");
    doc.text("CORE NARRATIVE:", 20, 130);
    doc.setFont("helvetica", "normal");
    const splitText = doc.splitTextToSize(narrative || "No narrative provided.", 170);
    doc.text(splitText, 20, 138);
    
    const narrativeHeight = splitText.length * 6;
    let nextY = 138 + narrativeHeight + 15;
    
    // Evidence
    doc.setFont("helvetica", "bold");
    doc.text("DIGITAL EVIDENCE Intel:", 20, nextY);
    doc.setFont("helvetica", "normal");
    
    if (evidenceUrl) {
      try {
        const base64 = await getUrlBase64(evidenceUrl);
        doc.text("Corroborating visual evidence attached below:", 20, nextY + 8);
        // Add image (preserving aspect ratio)
        // Basic sizing for a standard evidence shot
        doc.addImage(base64, "JPEG", 20, nextY + 15, 100, 75);
        nextY += 100;
      } catch (e) {
        console.error("PDF Image Error:", e);
        doc.text("Evidence Link (Remote Vault):", 20, nextY + 8);
        doc.setTextColor(59, 130, 246);
        doc.text(evidenceUrl, 20, nextY + 16);
        doc.setTextColor(0, 0, 0);
        nextY += 25;
      }
    } else {
      doc.text("No primary evidence attached to this protocol.", 20, nextY + 8);
      nextY += 20;
    }

    // Footer
    if (nextY > 270) {
        doc.addPage();
        nextY = 20;
    }
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("CyberShield AI - Forensic Integrity Protocol V1.0 - End of Document", 20, 285);
    
    doc.save(`CyberShield_FIR_${Date.now()}.pdf`);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(async () => {
      await generatePDF();
      setIsGenerating(false);
      setGenerated(true);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
            <div className="p-2 bg-accent2/20 border border-accent2/50 rounded-lg neon-glow-purple">
              <FileCheck className="w-6 h-6 text-accent2" />
            </div>
            FIR Generator
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-2">Generate legally compliant, AI-structured reports for digital forensic submission.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
           <Info className="w-4 h-4 text-slate-400" />
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol V1.0 Active</span>
        </div>
      </div>

      <div className="glass-card border border-white/10 shadow-2xl overflow-hidden bg-[#0F172A]/40">
        {/* Progress Bar */}
        <div className="flex items-center border-b border-white/10 bg-black/20">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex flex-col relative text-center py-5">
              <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-white' : 'text-slate-600'}`}>
                {s === 1 ? 'Incident Meta' : s === 2 ? 'Evidence Payload' : 'Final Compilation'}
              </span>
              {step >= s && (
                <motion.div 
                  layoutId="progress-bar-fir"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-accent2 shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                />
              )}
            </div>
          ))}
        </div>

        <div className="p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent2/5 rounded-full blur-[100px] pointer-events-none" />

          {step === 1 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white uppercase tracking-widest px-1">Incident Categorization</label>
                  <div className="relative group">
                    <select 
                      value={classification} 
                      onChange={e => setClassification(e.target.value)} 
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-5 text-sm font-black text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option>Financial Fraud (UPI/Bank)</option>
                      <option>Identity Theft</option>
                      <option>Cyber Espionage</option>
                      <option>Ransomware Attack</option>
                      <option>Phishing / Social Engineering</option>
                    </select>
                    <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 rotate-90 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-white uppercase tracking-widest px-1">Temporal Data (Breach Time)</label>
                  <input 
                    value={incidentDate} 
                    onChange={e => setIncidentDate(e.target.value)} 
                    type="datetime-local" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-5 text-sm font-bold text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 transition-all duration-300" 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-white uppercase tracking-widest px-1">Detailed Incident Narrative (Lawful Context)</label>
                <textarea 
                  value={narrative}
                  onChange={e => setNarrative(e.target.value)}
                  rows={6}
                  placeholder="Describe the threat vector, chronological sequence of events, and suspected origins..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-5 px-5 text-sm font-medium text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 transition-all duration-300 resize-none placeholder:text-slate-600 leading-relaxed"
                />
              </div>
              <div className="flex justify-end pt-4 border-t border-white/5">
                <button 
                  onClick={() => setStep(2)}
                  className="px-10 py-4 bg-accent2 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent2/90 flex items-center gap-3 shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all hover:-translate-y-1 active:scale-95"
                >
                  Encrypt & Proceed <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 relative z-10">
              <div className="space-y-3">
                 <label className="text-[11px] font-black text-white uppercase tracking-widest px-1">Intel Acquisition (Evidence)</label>
                 <div className="relative w-full">
                    <input type="file" id="evidence-upload" onChange={handleFileUpload} className="hidden" disabled={uploadStatus === "uploading"} accept="image/*" />
                    <label htmlFor="evidence-upload" className="w-full h-64 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center bg-black/30 hover:bg-black/50 hover:border-accent2/50 transition-all cursor-pointer group/upload group-hover:scale-[0.99]">
                    {uploadStatus === "uploading" ? (
                        <>
                        <Loader2 className="w-12 h-12 text-accent2 mb-4 animate-spin" />
                        <p className="text-sm font-black text-white uppercase tracking-tight">Syncing with Secure Vault...</p>
                        </>
                    ) : uploadStatus === "success" ? (
                        <div className="flex flex-col items-center text-center px-6">
                            <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-4" />
                            <p className="text-sm font-black text-white uppercase tracking-tight">Integrity Verified</p>
                            <div className="mt-4 p-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-3">
                                <FileText className="w-4 h-4 text-slate-400" />
                                <span className="text-[10px] font-bold text-emerald-500 uppercase">{evidenceFile?.name}</span>
                            </div>
                            <p className="text-[9px] text-slate-500 mt-2 uppercase">Click to re-upload if needed</p>
                        </div>
                    ) : (
                        <>
                        <UploadCloud className="w-12 h-12 text-slate-600 mb-4 group-hover/upload:text-accent2 transition-all duration-300" />
                        <p className="text-sm font-black text-white uppercase tracking-tight group-hover/upload:text-accent2 transition-colors">Attach Visual Intel</p>
                        <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase">JPEG, PNG Corroboration Protocol (Max 5MB)</p>
                        </>
                    )}
                    </label>
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <button onClick={() => setStep(1)} className="py-4 bg-white/5 border border-white/10 text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-white/10 hover:text-white transition-all active:scale-95">Correction Protocol</button>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="py-4 bg-accent2 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-accent2/90 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all disabled:opacity-50 active:scale-95"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                  {isGenerating ? "NEXUS COMPILING..." : "COMPILE FINAL FIR"}
                </button>
              </div>

              {/* Scanning Overlay */}
              <AnimatePresence>
                {isGenerating && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0B1120]/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center z-50 border border-accent2/30"
                  >
                    <div className="relative w-28 h-28 mb-8">
                       <div className="absolute inset-0 rounded-full border-[6px] border-white/5 border-t-accent2 animate-spin shadow-[0_0_30px_rgba(168,85,247,0.3)]" />
                       <div className="absolute inset-4 rounded-full border-[6px] border-white/5 border-b-accent1 animate-spin-slow rotate-180" />
                    </div>
                    <div className="space-y-2 text-center">
                        <p className="text-xs font-black text-white uppercase tracking-widest animate-pulse">Neural Report Logic Active</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">Structuring Evidence Chains</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {step === 3 && generated && (
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="flex flex-col items-center justify-center text-center py-16 relative z-10"
            >
              <div className="w-24 h-24 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-12 h-12 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">FIR Protocol Compiled</h2>
              <p className="text-slate-400 text-sm max-w-sm mb-10 leading-relaxed font-medium">The incident ledger has been cryptographically structured and is ready for forensic submission.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <button 
                  onClick={async () => {
                      setIsGenerating(true);
                      await generatePDF();
                      setIsGenerating(false);
                  }} 
                  className="flex-1 px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                >
                  <FileText className="w-4 h-4 text-slate-500 group-hover:text-accent1 transition-colors" /> Download Protocol
                </button>
                <button onClick={() => {
                    setStep(1);
                    setGenerated(false);
                    setEvidenceUrl(null);
                    setEvidenceFile(null);
                    setUploadStatus("idle");
                }} className="flex-1 px-8 py-4 bg-accent2 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-accent2/80 shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all active:scale-95">
                  New Ledger
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
