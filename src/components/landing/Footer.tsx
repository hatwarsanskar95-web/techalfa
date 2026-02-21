"use client";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-sm">
          <div className="text-2xl font-black mb-6">
            CyberShield<span className="text-accent1">AI</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Advanced neural defense for the modern digital landscape. 
            Sovereign intelligence built for scale, speed, and absolute 
            scam prevention.
          </p>
          <div className="text-[10px] font-black tracking-widest text-slate-600 uppercase">
            © 2026 CYBERSHIELD PROTOCOL · ALL RIGHTS RESERVED
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="text-xs font-black tracking-widest text-white uppercase mb-6">INTELLIGENCE</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><Link href="/" className="hover:text-accent1 transition-colors">Neural Engine</Link></li>
              <li><Link href="/" className="hover:text-accent1 transition-colors">Threat Database</Link></li>
              <li><Link href="/" className="hover:text-accent1 transition-colors">API Docs</Link></li>
            </ul>
          </div>
          <div>
             <h4 className="text-xs font-black tracking-widest text-white uppercase mb-6">SUPPORT</h4>
             <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><Link href="/" className="hover:text-accent1 transition-colors">CyberSaathi</Link></li>
                <li><Link href="/" className="hover:text-accent1 transition-colors">Incident Hub</Link></li>
                <li><Link href="/" className="hover:text-accent1 transition-colors">Reporting Tool</Link></li>
             </ul>
          </div>
          <div>
             <h4 className="text-xs font-black tracking-widest text-white uppercase mb-6">LEGAL</h4>
             <ul className="space-y-4 text-slate-500 text-sm font-medium">
                <li><Link href="/" className="hover:text-accent1 transition-colors">Privacy Neural</Link></li>
                <li><Link href="/" className="hover:text-accent1 transition-colors">Terms of Op</Link></li>
                <li><Link href="/" className="hover:text-accent1 transition-colors">Data Protocol</Link></li>
             </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
