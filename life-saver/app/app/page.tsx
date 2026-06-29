"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, UserPlus, Lock, KeyRound, Mail, User, ShieldAlert } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Overview } from "@/components/dashboard/overview";
import { TaskListView } from "@/components/dashboard/task-list-view";
import { CalendarView } from "@/components/dashboard/calendar-view";
import { AICompanion } from "@/components/dashboard/ai-companion";
import { SettingsView } from "@/components/dashboard/settings-view";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowingButton } from "@/components/ui/glowing-button";

export default function AppPage() {
  const { user, login, isLoading } = useApp();
  const [currentView, setCurrentView] = useState("overview");

  // Auth Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      login(name, email);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case "overview":
        return <Overview setCurrentView={setCurrentView} />;
      case "tasks":
        return <TaskListView />;
      case "calendar":
        return <CalendarView />;
      case "ai":
        return <AICompanion />;
      case "settings":
        return <SettingsView />;
      default:
        return <Overview setCurrentView={setCurrentView} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-[#030307] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent-indigo via-accent-violet to-accent-pink p-[1px] animate-spin">
            <div className="w-full h-full bg-[#030307] rounded-[10px]" />
          </div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
            Syncing Session...
          </span>
        </div>
      </div>
    );
  }

  // 1. UNAUTHENTICATED LOGIN FLOW
  if (!user) {
    return (
      <div className="min-h-screen w-full bg-[#030307] relative overflow-hidden flex items-center justify-center px-6">
        
        {/* Glow blobs */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] rounded-full bg-pink-500/15 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md z-10"
        >
          <GlassCard className="p-8 space-y-6 shadow-[0_0_50px_rgba(6,182,212,0.2)] border-cyan-500/20" hoverGlow={false}>
            
            {/* Header info */}
            <div className="text-center space-y-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 via-accent-violet to-accent-pink p-[1px] mx-auto shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <div className="w-full h-full bg-[#05050a] rounded-[15px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-pink-200 bg-clip-text text-transparent">
                Enter Your Workspace
              </h2>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Sign in to synchronize your local database and activate your AI assistant.
              </p>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <User className="w-4 h-4 text-cyan-500/70" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 text-white placeholder-slate-500 transition-all"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 text-white placeholder-slate-500 transition-all"
                  />
                </div>
              </div>

              {/* Notification Pill */}
              <div className="p-3 bg-white/3 border border-white/5 rounded-xl flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-[10px] text-slate-400 leading-normal">
                  Privacy-first: No password required. Your data is stored locally in your browser's secure cache.
                </span>
              </div>

              {/* Submit CTA */}
              <GlowingButton type="submit" variant="primary" size="md" className="w-full mt-2">
                Launch Space Workspace <UserPlus className="w-4 h-4 ml-1" />
              </GlowingButton>

            </form>

          </GlassCard>
        </motion.div>

      </div>
    );
  }

  // 2. AUTHENTICATED DASHBOARD WORKSPACE
  return (
    <div className="min-h-screen w-full bg-[#030307] flex items-stretch">
      
      {/* Sidebar Navigation */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-8 py-10 max-h-screen">
        
        {/* Decorative ambient glowing lines */}
        <div className="absolute top-0 right-10 w-[500px] h-[500px] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

    </div>
  );
}
