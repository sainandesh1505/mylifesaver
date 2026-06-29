"use client";

import React from "react";
import { 
  Settings, 
  Sparkles, 
  Flame, 
  BellRing, 
  Calendar, 
  Heart,
  Target,
  Minus
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/ui/glass-card";

export const SettingsView: React.FC = () => {
  const { aiPersonality, setAiPersonality } = useApp();

  const personalities = [
    {
      id: "supportive",
      label: "Supportive Companion",
      desc: "Warm, encouraging, and guides you kindly to maintain focus.",
      icon: Heart,
      color: "text-emerald-400 border-emerald-500/20",
    },
    {
      id: "drill-sergeant",
      label: "Drill Sergeant",
      desc: "Intense, strict, and demands immediate resolution of task backlogs.",
      icon: Flame,
      color: "text-red-400 border-red-500/20",
    },
    {
      id: "minimalist",
      label: "Focus Minimalist",
      desc: "Highly concise, clean interface focus with minimal distraction.",
      icon: Minus,
      color: "text-slate-400 border-white/10",
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-2">
            Workspace Settings <Settings className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Personalize your AI companion, timezone scheduling, and account details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: AI Personality Picker */}
        <div className="lg:col-span-8 space-y-6">
          <GlassCard className="space-y-4">
            <div className="border-b border-white/5 pb-3">
              <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-cyan-400" /> AI Assistant Tone & Personality
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Customize how the AI assistant talks to you and issues calendar alerts.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {personalities.map((pers) => {
                const Icon = pers.icon;
                const isSelected = aiPersonality === pers.id;

                return (
                  <button
                    key={pers.id}
                    onClick={() => setAiPersonality(pers.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                      isSelected
                        ? "bg-cyan-500/10 border-cyan-500/35 shadow-[0_0_15px_rgba(6,182,212,0.15)] text-cyan-300"
                        : "bg-white/3 border-white/5 hover:bg-white/5 text-slate-300"
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl bg-white/3 border shrink-0 ${pers.color}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                        {pers.label}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {pers.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Simulated Integrations */}
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 border-b border-white/5 pb-3">
              <Calendar className="w-4 h-4 text-cyan-400" /> Synced Calendars
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-slate-300">Google Calendar</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Active Sync</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white/1 border border-white/5 opacity-50">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                  <span className="text-xs text-slate-300">Outlook Calendar</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Link Account</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 border-b border-white/5 pb-3">
              <BellRing className="w-4 h-4 text-cyan-400" /> Digests
            </h3>
            
            <div className="flex items-center justify-between p-1.5">
              <span className="text-xs text-slate-400">Proactive Morning Digest</span>
              <div className="relative inline-flex items-center cursor-pointer">
                <div className="w-9 h-5 bg-cyan-500 rounded-full transition-colors duration-300 relative">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-md transform" />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>

    </div>
  );
};
