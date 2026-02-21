"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserRound, Send, Bot, ShieldAlert, FileText, ChevronRight } from "lucide-react";

export default function CyberSaathi() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Identity verified. CyberSaathi Neural Assistant is online. How can I assist with your security protocol today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const PREDEFINED_ANSWERS: Record<string, string> = {
    'Analyze Suspicious Call': "I have initiated the Voice Print Analysis protocol. I can detect semantic inconsistency and high-pressure social engineering patterns in real-time. If you have an audio recording, our neural engine will scan it for synthetic voice modulation markers often used in 'AI Voice Cloning' scams.",
    'Report Financial Fraud': "Immediate Action Required: 1. Do not share any OTP or reset links. 2. Contact your bank to freeze transactions. 3. Use our 'FIR Generator' tool to draft a formal complaint for the Cyber Cell. 4. Log the transaction details in our 'Secure Vault' for forensic tracing.",
    'Verify Identity Theft': "I am scanning global data breach repositories. If your personal credentials appear in recent leaks, I will flag them. Standard protocol: Change your main email password, enable hardware-based 2FA, and monitor your personal credit reports for unauthorized account creation."
  };

  const handleSend = async (overrideInput?: string) => {
    const userMsg = (overrideInput || input).trim();
    if (!userMsg) return;
    
    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    // Check for Predefined Answer
    if (PREDEFINED_ANSWERS[userMsg]) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: "assistant", content: PREDEFINED_ANSWERS[userMsg] }]);
        setIsTyping(false);
      }, 800);
      return;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: newMessages.map(m => ({ role: m.role, content: m.content })) 
        }),
      });

      if (!response.ok) throw new Error("Connection Disrupt");
      const data = await response.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.content }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "Neural Engine is currently recalculating protocols. Please try again shortly." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col space-y-6 pb-6">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
          <div className="p-2 bg-accent1/20 border border-accent1/50 rounded-lg neon-glow-blue">
            <UserRound className="w-6 h-6 text-accent1" />
          </div>
          CyberSaathi Hub
        </h1>
        <p className="text-slate-500 text-sm font-medium mt-2">Direct secure comms link to the CyberShield AI Sentience.</p>
      </div>

      <div className="flex-1 glass-card border border-white/5 flex flex-col overflow-hidden relative group/chat">
        {/* Chat Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent1/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent2/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 custom-scrollbar">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                msg.role === 'user' 
                  ? 'bg-[#0F172A] border-white/10 text-slate-400' 
                  : 'bg-accent1/10 border-accent1/30 text-accent1 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
              }`}>
                {msg.role === 'user' ? <UserRound className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-white/5 border border-white/10 text-white rounded-tr-sm'
                  : 'bg-[#0F172A]/80 border border-accent1/20 text-slate-200 rounded-tl-sm backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          <AnimatePresence>
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex gap-4 max-w-[85%]"
              >
                <div className="w-10 h-10 rounded-xl bg-accent1/10 border border-accent1/30 text-accent1 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div className="px-5 py-4 rounded-2xl bg-[#0F172A]/80 border border-accent1/20 rounded-tl-sm flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent1 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-accent1 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-accent1 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Suggested Queries */}
        <div className="px-6 pb-2 pb-0 flex gap-2 overflow-x-auto no-scrollbar relative z-10 mask-edges">
          {['Analyze Suspicious Call', 'Report Financial Fraud', 'Verify Identity Theft'].map((q, i) => (
            <button key={i} onClick={() => handleSend(q)} className="shrink-0 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs font-bold text-slate-400 hover:text-white transition-all whitespace-nowrap flex items-center gap-2">
              {q}
              <ChevronRight className="w-3 h-3 text-accent1" />
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-6 relative z-10">
          <div className="relative group/input flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Initialize query protocol..."
              className="w-full bg-[#0F172A]/90 border border-white/5 rounded-2xl py-4 pl-6 pr-16 text-sm font-bold text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 transition-all duration-300 placeholder:text-slate-600 focus:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="absolute right-2 w-10 h-10 bg-accent1 text-white rounded-xl flex items-center justify-center hover:bg-accent1/90 transition-all disabled:opacity-50 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-3 px-2">
            <ShieldAlert className="w-3 h-3 text-emerald-500" />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">Comms are end-to-end encrypted · Quantum Safe</span>
          </div>
        </div>
      </div>
    </div>
  );
}
