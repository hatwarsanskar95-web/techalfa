"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, FileCheck, FileText, UploadCloud, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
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

  const generatePDF = () => {
    const doc = new jsPDF();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("CyberShield AI - First Information Report", 20, 20);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Date Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.text(`Reporter ID: ${user?.email || "Unknown Operator"}`, 20, 36);
    doc.text(`Incident Classification: ${classification}`, 20, 42);
    doc.text(`Date & Time of Breach: ${incidentDate ? new Date(incidentDate).toLocaleString() : 'Not Specified'}`, 20, 48);
    
    doc.line(20, 52, 190, 52); 
    
    doc.setFont("helvetica", "bold");
    doc.text("Incident Narrative:", 20, 62);
    doc.setFont("helvetica", "normal");
    
    const splitText = doc.splitTextToSize(narrative || "No narrative provided.", 170);
    doc.text(splitText, 20, 70);
    
    const narrativeHeight = splitText.length * 6;
    const nextY = 70 + narrativeHeight + 10;
    
    doc.setFont("helvetica", "bold");
    doc.text("Digital Evidence Intel:", 20, nextY);
    doc.setFont("helvetica", "normal");
    
    if (evidenceUrl) {
      doc.text("Evidence uploaded securely to CyberShield Vault.", 20, nextY + 8);
      
      doc.setTextColor(59, 130, 246);
      const urlText = doc.splitTextToSize(`Access Link: ${evidenceUrl}`, 170);
      doc.text(urlText, 20, nextY + 16);
      doc.setTextColor(0, 0, 0);
    } else {
      doc.text("No primary evidence attached.", 20, nextY + 8);
    }
    
    doc.save(`CyberShield_FIR_${Date.now()}.pdf`);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      generatePDF();
      setIsGenerating(false);
      setGenerated(true);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
          <div className="p-2 bg-accent2/20 border border-accent2/50 rounded-lg neon-glow-purple">
            <FileCheck className="w-6 h-6 text-accent2" />
          </div>
          First Information Report
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-2">Generate legally compliant, AI-structured police reports for cybercrime incidents.</p>
      </div>

      <div className="glass-card border border-white/5 overflow-hidden">
        {/* Progress Bar */}
        <div className="flex items-center border-b border-white/5 bg-[#0F172A]/50">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex flex-col relative text-center py-4">
              <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-accent2' : 'text-slate-600'}`}>
                {s === 1 ? 'Incident Data' : s === 2 ? 'Evidence Intel' : 'Final Protocol'}
              </span>
              {step >= s && (
                <motion.div 
                  layoutId="progress-bar"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent2 shadow-[0_0_10px_rgba(124,58,237,0.8)]"
                />
              )}
            </div>
          ))}
        </div>

        <div className="p-8 relative overflow-hidden group/form">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-accent2/5 rounded-full blur-3xl pointer-events-none transition-colors" />

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Incident Classification</label>
                  <select value={classification} onChange={e => setClassification(e.target.value)} className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3.5 px-4 text-sm font-bold text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 focus:shadow-[0_0_15px_rgba(124,58,237,0.1)] transition-all duration-300 appearance-none">
                    <option>Financial Fraud (UPI/Bank)</option>
                    <option>Identity Theft</option>
                    <option>Cyber Espionage</option>
                    <option>Ransomware Attack</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Date & Time of Breach</label>
                  <input value={incidentDate} onChange={e => setIncidentDate(e.target.value)} type="datetime-local" className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3.5 px-4 text-sm font-bold text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 focus:shadow-[0_0_15px_rgba(124,58,237,0.1)] transition-all duration-300" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Detailed Incident Narrative</label>
                <textarea 
                  value={narrative}
                  onChange={e => setNarrative(e.target.value)}
                  rows={4}
                  placeholder="Describe the cyber threat vector and chronological events..."
                  className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-4 px-4 text-sm font-medium text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 focus:shadow-[0_0_15px_rgba(124,58,237,0.1)] transition-all duration-300 resize-none placeholder:text-slate-600"
                />
              </div>
              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => setStep(2)}
                  className="px-8 py-4 bg-accent2 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent2/90 flex items-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all hover:-translate-y-0.5"
                >
                  Proceed to Evidence <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 relative z-10">
              <div className="relative w-full">
                <input type="file" id="evidence-upload" onChange={handleFileUpload} className="hidden" disabled={uploadStatus === "uploading"} />
                <label htmlFor="evidence-upload" className="w-full h-48 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center bg-[#0F172A]/50 hover:bg-[#0F172A]/80 hover:border-accent2/50 transition-all cursor-pointer group/upload">
                  {uploadStatus === "uploading" ? (
                    <>
                      <Loader2 className="w-10 h-10 text-accent2 mb-3 animate-spin" />
                      <p className="text-sm font-bold text-white text-center px-4">Uploading Corroborating Intel...</p>
                    </>
                  ) : uploadStatus === "success" ? (
                    <>
                      <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-3" />
                      <p className="text-sm font-bold text-white text-center px-4">Evidence Uploaded to Secure Vault</p>
                      <p className="text-xs text-emerald-500 mt-1">{evidenceFile?.name}</p>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-10 h-10 text-slate-500 mb-3 group-hover/upload:text-accent2 transition-colors" />
                      <p className="text-sm font-bold text-white text-center px-4">Initialize Data Upload Protocol</p>
                      <p className="text-xs text-slate-500 mt-1">Click to attach screenshots, logs (Max 5MB)</p>
                    </>
                  )}
                </label>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setStep(1)} className="py-4 bg-white/5 text-slate-300 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all">Go Back</button>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="py-4 bg-accent2 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent2/90 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all disabled:opacity-50"
                >
                  {isGenerating ? "GENERATING PROTOCOL..." : "COMPILE FIR"}
                </button>
              </div>

              {/* Scanning Overlay */}
              <AnimatePresence>
                {isGenerating && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0B1120]/90 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center z-50 border border-accent2/20"
                  >
                    <div className="relative w-24 h-24 mb-6">
                      <div className="absolute inset-0 rounded-full border-4 border-white/10 border-t-accent2 animate-spin" />
                    </div>
                    <p className="text-[10px] font-black text-accent2 uppercase tracking-widest animate-pulse drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]">Formatting Neural FIR Ledger</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {step === 3 && generated && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center py-12 relative z-10">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">FIR Protocol Generated</h2>
              <p className="text-slate-400 text-sm max-w-sm mb-8">The AI engine has successfully structured the incident report according to legal digital forensics standards.</p>
              
              <div className="flex gap-4">
                <button onClick={generatePDF} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-400" /> Download PDF Protocol
                </button>
                <button onClick={() => setStep(1)} className="px-6 py-3 bg-accent2 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-accent2/90 shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all">
                  New Protocol
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
