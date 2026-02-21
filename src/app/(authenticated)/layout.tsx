"use client";
import React, { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-darkBg text-white flex">
      <Sidebar />

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col min-h-screen ml-[80px] lg:ml-[280px] relative">
         <Navbar />
         <main className="flex-1 p-4 lg:p-8">
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: 10 }}
             transition={{ duration: 0.4, ease: "easeOut" }}
           >
             {children}
           </motion.div>
         </main>
      </div>
    </div>
  );
}
