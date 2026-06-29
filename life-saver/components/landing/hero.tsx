"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Calendar, BellRing, ArrowRight, ShieldAlert, Cpu } from "lucide-react";
import { GlowingButton } from "@/components/ui/glowing-button";
import { InteractivePreview } from "./interactive-preview";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#030307]">
      
      {/* 1. FLUID BACKGROUND GLOW BLOBS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[15%] w-[350px] h-[350px] rounded-full bg-accent-indigo/15 blur-[120px] animate-fluid-blob-1" />
        <div className="absolute top-[40%] right-[10%] w-[400px] h-[400px] rounded-full bg-accent-violet/15 blur-[130px] animate-fluid-blob-2" />
        <div className="absolute bottom-[10%] left-[25%] w-[300px] h-[300px] rounded-full bg-accent-pink/10 blur-[100px] animate-fluid-blob-3" />
      </div>

      {/* 2. HEADER / NAVIGATION */}
      <header className="relative z-50 w-full border-b border-white/5 bg-background/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-indigo via-accent-violet to-accent-pink p-[1px] shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              <div className="w-full h-full bg-[#05050a] rounded-[11px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
            </div>
            <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
              LIFE SAVER
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#schema" className="hover:text-white transition-colors">Database Schema</a>
            <a href="#api" className="hover:text-white transition-colors">API Architecture</a>
            <span className="h-4 w-[1px] bg-white/10" />
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Docs</a>
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/app">
              <GlowingButton variant="glass" size="sm">
                Sign In
              </GlowingButton>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* 3. HERO CONTENT & MAIN INTERACTIVE SECTION */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 py-12 md:py-20 flex flex-col justify-center gap-16">
        
        {/* Typography & Call to Actions */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          
          {/* Accent Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel border-indigo-500/20 text-xs font-semibold text-indigo-300 mx-auto"
          >
            <Cpu className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
            Active AI Agent Scheduling Companion
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-gradient"
          >
            Stop missing deadlines. <br />
            Let AI <span className="text-gradient-purple font-black">save your day.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-base md:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed"
          >
            Life Saver goes beyond static, passive calendar reminders. It proactively prioritizes your tasklist, resolves schedule conflicts, and books focus blocks before it's too late.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <Link href="/app">
              <GlowingButton variant="primary" size="md">
                Start Free Trial <ArrowRight className="w-4 h-4 ml-1" />
              </GlowingButton>
            </Link>
            <Link href="/app">
              <GlowingButton variant="secondary" size="md">
                Integrate Google Calendar
              </GlowingButton>
            </Link>
          </motion.div>
        </div>

        {/* Dynamic Dashboard Console Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="w-full relative"
        >
          {/* Decorative subtle gradient background frame behind console */}
          <div className="absolute inset-0 bg-indigo-500/5 rounded-[40px] blur-3xl -z-10 transform scale-95" />
          <InteractivePreview />
        </motion.div>

      </main>

      {/* 4. FOOTER */}
      <footer className="relative z-10 w-full border-t border-white/5 bg-background/20 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Life Saver Inc. Designed in Liquid Glass aesthetics. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><ShieldAlert className="w-3.5 h-3.5 text-indigo-400/70" /> Enterprise Encrypted</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>

    </section>
  );
};
