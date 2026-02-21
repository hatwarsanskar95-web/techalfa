"use client";
import React from "react";
import { UserButton, useUser } from "@insforge/nextjs";
import { LogOut, Bell, Search } from "lucide-react";

// Fallback for SignOut if the component is buggy in this SDK version
const LogOutButton = () => {
    return (
        <button 
            onClick={() => window.location.href = '/api/auth/sign-out'} // Standard approach if component fails
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-500 hover:text-red-400 transition-all"
        >
            <LogOut className="w-4 h-4" />
        </button>
    );
}

export const Navbar = () => {
  const { user, isLoaded } = useUser();

  return (
    <header className="h-20 border-b border-white/5 bg-[#0B1120]/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(59,130,246,0.05)] flex items-center justify-between px-8 sticky top-0 z-30 transition-all duration-300">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 transition-all duration-300 group-focus-within:text-accent1 group-focus-within:drop-shadow-[0_0_5px_rgba(59,130,246,0.5)]" />
          <input 
            type="text" 
            placeholder="Search protocol data..." 
            className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-accent1/30 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-white transition-all group">
          <Bell className="w-5 h-5 animate-pulse-soft group-hover:text-accent1" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent1 rounded-full border-2 border-[#0B1120] shadow-[0_0_8px_#3B82F6]" />
        </button>

        <div className="h-10 w-[1px] bg-white/5" />

        <div className="flex items-center gap-4 group cursor-pointer p-1.5 pr-4 rounded-full hover:bg-white/5 transition-all border border-transparent hover:border-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-white uppercase tracking-wider group-hover:text-accent1 transition-colors">{user?.profile?.name || user?.email?.split('@')[0] || 'Operator'}</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{user?.email}</p>
          </div>
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
};
