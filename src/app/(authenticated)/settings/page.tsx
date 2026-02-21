"use client";
import { Shield } from "lucide-react";

const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen bg-darkBg text-white flex flex-col items-center justify-center p-6 text-center">
    <div className="mb-8 p-4 bg-accent1/10 rounded-2xl border border-accent1/20">
      <Shield className="w-16 h-16 text-accent1" />
    </div>
    <h1 className="text-4xl font-black mb-4 tracking-tight uppercase">{title}</h1>
    <p className="text-slate-400 max-w-md leading-relaxed">
      Neural processing active. This module is protected by CyberShield AI Sentience.
    </p>
  </div>
);

export default function Settings() { return <Placeholder title="SYSTEM CONFIGURATION" />; }
