"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  CheckCircle2, 
  CalendarRange, 
  Flame, 
  Sparkles, 
  AlertCircle,
  ArrowRight,
  Plus
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowingButton } from "@/components/ui/glowing-button";

interface OverviewProps {
  setCurrentView: (view: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ setCurrentView }) => {
  const { tasks, events } = useApp();

  // Stats derivation
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "done").length;
    const pending = total - completed;
    
    const criticalPending = tasks.filter(
      (t) => t.status !== "done" && (t.priority === "critical" || t.priority === "high")
    ).length;

    // Time calculations
    const estimatedMinutes = tasks
      .filter((t) => t.status !== "done")
      .reduce((acc, t) => acc + (t.estimated_minutes || 0), 0);
    const estimatedHours = (estimatedMinutes / 60).toFixed(1);

    const timeblocksCount = events.filter((e) => e.is_timeblock).length;
    
    // AI Efficiency Score
    const score = total > 0 ? Math.round((completed / total) * 100) : 100;

    return {
      total,
      completed,
      pending,
      criticalPending,
      estimatedHours,
      timeblocksCount,
      score,
    };
  }, [tasks, events]);

  const urgentTasks = useMemo(() => {
    return tasks
      .filter((t) => t.status !== "done")
      .sort((a, b) => b.ai_priority_score - a.ai_priority_score)
      .slice(0, 3);
  }, [tasks]);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* 1. WELCOME BANNER / HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-2">
            Workspace Hub <Sparkles className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Real-time proactive scheduling dashboard. AI companion active.
          </p>
        </div>
        <GlowingButton 
          variant="primary" 
          size="sm"
          onClick={() => setCurrentView("tasks")}
          className="self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Task
        </GlowingButton>
      </div>

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: "Completed Rate", 
            value: `${stats.score}%`, 
            desc: `${stats.completed} of ${stats.total} resolved`, 
            icon: CheckCircle2, 
            color: "text-emerald-400",
            style: "shadow-[0_0_20px_rgba(16,185,129,0.08)] border-emerald-500/20 hover:border-emerald-500/40"
          },
          { 
            label: "AI Focus Blocks", 
            value: stats.timeblocksCount, 
            desc: "Auto-allocated time", 
            icon: CalendarRange, 
            color: "text-cyan-400",
            style: "shadow-[0_0_20px_rgba(6,182,212,0.08)] border-cyan-500/20 hover:border-cyan-500/40"
          },
          { 
            label: "Outstanding Work", 
            value: `${stats.estimatedHours} hrs`, 
            desc: `${stats.pending} pending tasks`, 
            icon: TrendingUp, 
            color: "text-pink-400",
            style: "shadow-[0_0_20px_rgba(236,72,153,0.08)] border-pink-500/20 hover:border-pink-500/40"
          },
          { 
            label: "Critical Risks", 
            value: stats.criticalPending, 
            desc: "Requires focus blocks", 
            icon: Flame, 
            color: "text-red-400 font-bold",
            style: "shadow-[0_0_20px_rgba(239,68,68,0.08)] border-red-500/20 hover:border-red-500/40"
          },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <GlassCard key={index} hoverGlow={false} className={`p-5 flex items-center justify-between ${item.style}`}>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold tracking-wide uppercase">{item.label}</span>
                <h3 className={`text-2xl font-black ${item.color}`}>{item.value}</h3>
                <p className="text-[10px] text-slate-400 font-medium">{item.desc}</p>
              </div>
              <div className={`p-3 rounded-xl bg-white/3 border border-white/5 ${item.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* 3. PROACTIVE ALERT & MAIN COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Action Items */}
        <div className="lg:col-span-7 space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                <Flame className="w-4.5 h-4.5 text-red-400 animate-pulse" /> Immediate AI Actions
              </h3>
              <button 
                onClick={() => setCurrentView("tasks")}
                className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer font-medium"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {urgentTasks.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400/50 mx-auto" />
                <p className="text-sm text-slate-400">All caught up! No urgent tasks pending.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {urgentTasks.map((task) => (
                  <div 
                    key={task.id}
                    className="p-4 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all duration-300 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/15">
                          {task.priority}
                        </span>
                        <h4 className="text-xs font-semibold text-white truncate">
                          {task.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {task.description}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-cyan-300 block">
                        AI Score: {task.ai_priority_score}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {task.estimated_minutes} min est.
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Right Column: AI Warning Widget */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="bg-gradient-to-br from-cyan-500/5 via-transparent to-pink-500/5 border border-cyan-500/15 space-y-4 shadow-[0_0_30px_rgba(6,182,212,0.05)]">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-cyan-400 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                  Proactive Assistant Digest
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {stats.criticalPending > 0 
                    ? `You have ${stats.criticalPending} critical deadlines remaining without confirmed focus timeblocks. We recommend running AI Auto-Scheduler to lock in focus sessions.`
                    : "Excellent schedule management. You have completed the bulk of your critical deadlines for the current cycle."
                  }
                </p>
                <GlowingButton
                  size="sm"
                  variant="primary"
                  onClick={() => setCurrentView("calendar")}
                  className="w-full mt-2"
                >
                  Manage Calendar Schedule
                </GlowingButton>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>

    </div>
  );
};
