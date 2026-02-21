"use client";
import React, { useState, useEffect } from "react";
import { useUser } from "@insforge/nextjs";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Save, 
  Key, 
  ExternalLink,
  Loader2,
  CheckCircle2,
  ChevronRight,
  Lock,
  ArrowRight,
  Camera,
  ShieldCheck,
  LogOut
} from "lucide-react";
import { insforge } from "@/lib/insforge";
import { PasswordGenerator } from "@/components/dashboard/PasswordGenerator";

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");

  // OTP Password Reset State
  const [resetStep, setResetStep] = useState<"idle" | "otp" | "new_password" | "success">("idle");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName((user.profile?.name as string) || "");
      // Fetch mobile from custom profile field if it exists
      setMobile((user.profile?.mobile as string) || "");
      setPhotoPreview((user.profile?.avatar_url as string) || null);
    }
  }, [user]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  const handleUpdate = async () => {
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      let finalAvatarUrl = photoPreview;

      // Handle avatar upload if a new file was selected
      if (photoFile) {
        const { data: uploadData, error: uploadError } = await insforge.storage
          .from("avatars")
          .uploadAuto(photoFile);
          
        if (uploadError) throw uploadError;
        if (uploadData?.url) {
          finalAvatarUrl = uploadData.url;
        }
      }

      // Update the profile permanently using InsForge SDK
      const { error: profileError } = await insforge.auth.setProfile({
        name,
        mobile,
        avatar_url: finalAvatarUrl
      });

      if (profileError) throw profileError;
      
      setSaveStatus("success");
      setPhotoFile(null); // Clear selected file after successful save
    } catch (err) {
      console.error("Profile update failed:", err);
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRequestOTP = async () => {
    if (!user?.email) return;
    setIsResetting(true);
    setResetError(null);
    try {
      const { data, error } = await insforge.auth.sendResetPasswordEmail({ email: user.email });
      if (error) throw error;
      setResetStep("otp");
    } catch (err: any) {
      console.error(err);
      setResetError(err.message || "Failed to request OTP.");
    } finally {
      setIsResetting(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length >= 4 && user?.email) {
      setIsResetting(true);
      setResetError(null);
      try {
        const { data, error } = await insforge.auth.exchangeResetPasswordToken({
          email: user.email,
          code: otp
        });
        if (error) throw error;
        if (data?.token) {
          setResetToken(data.token);
          setResetStep("new_password");
        }
      } catch (err: any) {
        console.error(err);
        setResetError(err.message || "Invalid OTP code.");
      } finally {
        setIsResetting(false);
      }
    }
  };

  const handleSetNewPassword = async () => {
    if (newPassword.length >= 6 && resetToken) {
      setIsResetting(true);
      setResetError(null);
      try {
        const { data, error } = await insforge.auth.resetPassword({
          newPassword,
          otp: resetToken
        });
        if (error) throw error;
        setResetStep("success");
        setTimeout(() => {
          setResetStep("idle");
          setOtp("");
          setNewPassword("");
          setResetToken(null);
        }, 3000);
      } catch (err: any) {
        console.error(err);
        setResetError(err.message || "Failed to reset password.");
      } finally {
        setIsResetting(false);
      }
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-accent1 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Operator Profile</h1>
        <p className="text-slate-500 text-sm font-medium mt-1">Manage your neural identity and contact protocols.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Avatar & Identity Primary */}
        <div className="glass-card p-8 border border-white/5 flex flex-col items-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-accent1/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative mb-6 cursor-pointer group/avatar perspective-[1000px]">
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 10 }}
              className="w-32 h-32 rounded-3xl bg-[#0F172A] border border-white/10 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover/avatar:border-accent1 group-hover/avatar:shadow-[0_0_30px_rgba(59,130,246,0.3)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] relative"
            >
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="absolute inset-0 opacity-0 cursor-pointer z-20" title="Upload new photo" />
              {photoPreview ? (
                <img src={photoPreview} alt="Avatar" className="w-full h-full object-cover relative z-0" />
              ) : (
                <User className="w-16 h-16 text-slate-500 group-hover/avatar:text-accent1 transition-colors relative z-0" />
              )}
              {/* Photo Upload Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 flex flex-col items-center justify-center transition-all duration-300 backdrop-blur-sm pointer-events-none z-10">
                <Camera className="w-8 h-8 text-white mb-2" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Update Photo</span>
              </div>
            </motion.div>
            <div className="absolute -bottom-2 -right-2 p-2.5 bg-emerald-500/20 border border-emerald-500/50 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] animate-pulse-soft z-10 backdrop-blur-md">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          
          <h2 className="text-2xl font-black text-white uppercase tracking-tight relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{name || 'Unknown Operator'}</h2>
          
          <div className="flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 relative z-10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]">Protected Identity</span>
          </div>
          
          <div className="mt-8 w-full space-y-3">
             <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 text-[10px] font-bold text-slate-400">
               <span className="uppercase tracking-widest">Provider</span>
               <span className="text-white flex items-center gap-1">
                 {(user as any)?.providers?.[0] === 'google' ? 'Google Cloud' : 'Standard Auth'}
                 <ExternalLink className="w-3 h-3 text-slate-600" />
               </span>
             </div>
             <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 text-[10px] font-bold text-slate-400">
               <span className="uppercase tracking-widest">Security Level</span>
               <span className="text-accent1 italic">Tier 4</span>
             </div>
          </div>
        </div>

        {/* Right: Settings & Personal Data */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 border border-white/5 space-y-8 relative overflow-hidden group">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent1/5 rounded-full blur-3xl group-hover:bg-accent1/10 transition-colors pointer-events-none" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                  <User className="w-3 h-3 text-accent1" />
                  Full Identity Name
                </label>
                <div className="relative group/input">
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3.5 px-4 text-sm font-bold text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 focus:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all duration-300 placeholder:text-slate-600"
                    placeholder="Enter full name"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent1/50 opacity-0 group-focus-within/input:opacity-100 transition-opacity" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                  <Mail className="w-3 h-3 text-slate-500" />
                  Neural ID (Email)
                </label>
                <div className="relative opacity-50">
                  <input 
                    type="email" 
                    value={user?.email || ""}
                    disabled
                    className="w-full bg-black/40 border border-white/5 rounded-xl py-3.5 px-4 text-sm font-medium text-slate-400 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                  <Phone className="w-3 h-3 text-accent2" />
                  Comms Protocol (Mobile)
                </label>
                <div className="relative group/input">
                  <input 
                    type="tel" 
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3.5 px-4 text-sm font-bold text-white focus:outline-none focus:border-accent2 focus:bg-accent2/5 focus:shadow-[0_0_15px_rgba(124,58,237,0.1)] transition-all duration-300 placeholder:text-slate-600"
                    placeholder="+91 XXXXX XXXXX"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent2/50 opacity-0 group-focus-within/input:opacity-100 transition-opacity" />
                </div>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={handleUpdate}
                  disabled={isSaving}
                  className="w-full h-[50px] bg-accent1 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-accent1/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-accent1/20 disabled:opacity-50"
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : saveStatus === "success" ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {isSaving ? "UPDATING..." : saveStatus === "success" ? "UPDATED" : "UPDATE PROFILE"}
                </button>
              </div>
            </div>
          </div>

          {/* Password Reset Section */}
          <div className="glass-card p-6 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors pointer-events-none" />
            
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-tight">Security Credentials</h4>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Update your neural access key via OTP</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {resetError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl font-bold">
                  {resetError}
                </div>
              )}

              {resetStep === "idle" && (
                <button 
                  onClick={handleRequestOTP}
                  disabled={isResetting}
                  className="w-full sm:w-auto px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black text-white uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  {isResetting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
                  {isResetting ? "GENERATING SECURE OTP..." : "REQUEST PASSWORD RESET OTP"}
                </button>
              )}

              {resetStep === "otp" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-3">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> OTP SENT TO YOUR EMAIL
                  </p>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">ENTER 6-DIGIT OTP</label>
                  <div className="flex gap-2 max-w-sm">
                    <input 
                      type="text" 
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 bg-[#0F172A]/80 border border-white/5 rounded-xl py-3 px-4 text-center text-lg tracking-[0.5em] font-black text-white focus:outline-none focus:border-accent1 focus:bg-accent1/5 transition-all"
                      placeholder="••••••"
                    />
                    <button 
                      onClick={handleVerifyOTP}
                      disabled={isResetting || otp.length < 4}
                      className="px-6 bg-accent1 text-white font-black rounded-xl hover:bg-accent1/90 transition-all flex items-center justify-center disabled:opacity-50"
                    >
                      {isResetting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                    </button>
                  </div>
                </motion.div>
              )}

              {resetStep === "new_password" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4 max-w-md">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> OTP VERIFIED
                  </p>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">NEW PASSWORD</label>
                    <input 
                      type="password" 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#0F172A]/80 border border-white/5 rounded-xl py-3 px-4 font-bold text-white focus:outline-none focus:border-amber-500 focus:bg-amber-500/5 transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                  <button 
                    onClick={handleSetNewPassword}
                    disabled={isResetting || newPassword.length < 6}
                    className="w-full py-3 bg-amber-500/20 text-amber-500 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-amber-500 hover:text-white transition-all flex items-center justify-center gap-2 border border-amber-500/50 disabled:opacity-50"
                  >
                    {isResetting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {isResetting ? "UPDATING PASSWORD..." : "CONFIRM NEW PASSWORD"}
                  </button>
                </motion.div>
              )}

              {resetStep === "success" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-full">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-black text-emerald-400 uppercase tracking-widest">PASSWORD UPDATED</h5>
                    <p className="text-xs text-slate-400">Your neural access key has been successfully changed.</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          <PasswordGenerator />

          <button 
            onClick={() => window.location.href = '/api/auth/sign-out'}
            className="w-full glass-card p-6 border border-red-500/20 flex items-center justify-between group cursor-pointer hover:bg-red-500/5 transition-all shadow-[0_0_15px_rgba(239,68,68,0.05)] hover:shadow-[0_0_20px_rgba(239,68,68,0.1)] rounded-2xl"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="p-3 rounded-xl bg-red-500/10 text-red-500 group-hover:scale-110 transition-transform">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-red-400 uppercase tracking-tight">Sign Out</h4>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Disconnect neural link and clear secure session</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-red-400 transition-colors group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
