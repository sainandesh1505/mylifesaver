"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Send, 
  ArrowRight,
  RefreshCw,
  Plus,
  Lock,
  Layers
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowingButton } from "@/components/ui/glowing-button";
import { mockDb, Task, CalendarEvent } from "@/utils/mockDb";

export const InteractivePreview: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "demo-task-1",
      title: "Structure Board Pitch Deck Slides",
      description: "Draft 10 slide frameworks, collect financial sheets, and align with design.",
      due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      priority: "critical",
      status: "todo",
      estimated_minutes: 120,
      ai_subtasks: [
        { title: "Outline core message and slide flow", done: true },
        { title: "Incorporate 'Liquid Glass' template elements", done: false },
      ],
      ai_priority_score: 96,
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-task-2",
      title: "Renew commercial liability policy",
      description: "Export corporate payroll documents to brokers before policy expiration.",
      due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      priority: "medium",
      status: "todo",
      estimated_minutes: 45,
      ai_subtasks: [],
      ai_priority_score: 64,
      created_at: new Date().toISOString(),
    }
  ]);
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "demo-event-1",
      title: "1-on-1 Product Alignment",
      start_time: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
      end_time: new Date(new Date().setHours(11, 0, 0, 0)).toISOString(),
      source: "google_calendar",
      is_timeblock: false,
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-event-2",
      title: "Lunch Break",
      start_time: new Date(new Date().setHours(12, 0, 0, 0)).toISOString(),
      end_time: new Date(new Date().setHours(13, 0, 0, 0)).toISOString(),
      source: "native",
      is_timeblock: false,
      created_at: new Date().toISOString(),
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{
    message: string;
    actionable: boolean;
    type: "warning" | "tip" | "urgent";
  } | null>(null);

  // Decoupled from mockDb sync for landing page demo purposes

  // Update AI recommendations based on tasks & events
  useEffect(() => {
    if (tasks.length === 0) return;
    
    const uncompletedCritical = tasks.find(
      (t) => t.status !== "done" && (t.priority === "critical" || t.priority === "high")
    );

    if (uncompletedCritical) {
      // Check if there is an associated calendar timeblock
      const hasTimeblock = events.some((e) => e.associated_task_id === uncompletedCritical.id);
      
      if (!hasTimeblock) {
        setAiSuggestion({
          message: `AI Danger: "${uncompletedCritical.title}" is due soon but has no focused timeblock allocated in your calendar.`,
          actionable: true,
          type: "urgent",
        });
      } else {
        setAiSuggestion({
          message: `Success: Focused block allocated for "${uncompletedCritical.title}". Focus mode will trigger automatically.`,
          actionable: false,
          type: "tip",
        });
      }
    } else {
      setAiSuggestion({
        message: "Your schedule is healthy. No upcoming conflicts detected.",
        actionable: false,
        type: "tip",
      });
    }
  }, [tasks, events]);

  const handleAddTask = (text: string) => {
    if (!text.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate AI parsing delay
    setTimeout(() => {
      const partialTask = mockDb.parsePrompt(text);
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: partialTask.title || "New Task",
        description: "Auto-parsed via AI Natural Language Processing.",
        due_date: partialTask.due_date || new Date().toISOString(),
        priority: partialTask.priority || "medium",
        status: "todo",
        estimated_minutes: partialTask.estimated_minutes || 60,
        ai_subtasks: partialTask.ai_subtasks || [],
        ai_priority_score: partialTask.ai_priority_score || 50,
        created_at: new Date().toISOString(),
      };

      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      
      setInputText("");
      setIsProcessing(false);
    }, 1200);
  };

  const handleAutoSolve = () => {
    // Find first critical task without timeblock and generate one
    const criticalTask = tasks.find(
      (t) => t.status !== "done" && (t.priority === "critical" || t.priority === "high")
    );
    if (!criticalTask) return;

    setIsProcessing(true);
    setTimeout(() => {
      // Find a slot in calendar (e.g., today at 15:00)
      const slotStart = new Date();
      slotStart.setHours(15, 0, 0, 0);
      const slotEnd = new Date(slotStart.getTime() + criticalTask.estimated_minutes * 60 * 1000);

      const newEvent: CalendarEvent = {
        id: `event-${Date.now()}`,
        title: `🎯 Focus Block: ${criticalTask.title}`,
        start_time: slotStart.toISOString(),
        end_time: slotEnd.toISOString(),
        associated_task_id: criticalTask.id,
        source: "native",
        is_timeblock: true,
        created_at: new Date().toISOString(),
      };

      const updatedEvents = [...events, newEvent];
      setEvents(updatedEvents);
      setIsProcessing(false);
    }, 1000);
  };

  const toggleTaskStatus = (id: string) => {
    const updated = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, status: (t.status === "done" ? "todo" : "done") as Task["status"] };
      }
      return t;
    });
    setTasks(updated);
  };

  const toggleSubtask = (taskId: string, subtaskIndex: number) => {
    const updated = tasks.map((t) => {
      if (t.id === taskId) {
        const subtasks = [...t.ai_subtasks];
        subtasks[subtaskIndex] = {
          ...subtasks[subtaskIndex],
          done: !subtasks[subtaskIndex].done,
        };
        return { ...t, ai_subtasks: subtasks };
      }
      return t;
    });
    setTasks(updated);
  };

  const resetAll = () => {
    setTasks([
      {
        id: "demo-task-1",
        title: "Structure Board Pitch Deck Slides",
        description: "Draft 10 slide frameworks, collect financial sheets, and align with design.",
        due_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        priority: "critical",
        status: "todo",
        estimated_minutes: 120,
        ai_subtasks: [
          { title: "Outline core message and slide flow", done: true },
          { title: "Incorporate 'Liquid Glass' template elements", done: false },
        ],
        ai_priority_score: 96,
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-task-2",
        title: "Renew commercial liability policy",
        description: "Export corporate payroll documents to brokers before policy expiration.",
        due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "medium",
        status: "todo",
        estimated_minutes: 45,
        ai_subtasks: [],
        ai_priority_score: 64,
        created_at: new Date().toISOString(),
      }
    ]);
    setEvents([
      {
        id: "demo-event-1",
        title: "1-on-1 Product Alignment",
        start_time: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
        end_time: new Date(new Date().setHours(11, 0, 0, 0)).toISOString(),
        source: "google_calendar",
        is_timeblock: false,
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-event-2",
        title: "Lunch Break",
        start_time: new Date(new Date().setHours(12, 0, 0, 0)).toISOString(),
        end_time: new Date(new Date().setHours(13, 0, 0, 0)).toISOString(),
        source: "native",
        is_timeblock: false,
        created_at: new Date().toISOString(),
      }
    ]);
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "critical": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "high": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "medium": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      case "low": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Input and Tasks (Glass Panel Layout) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Natural Language Parsing Console */}
        <GlassCard className="relative overflow-visible shadow-[0_0_50px_rgba(99,102,241,0.15)]" glow={true} hoverGlow={false}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-accent-indigo animate-ping" />
              <h3 className="text-sm font-semibold tracking-wide uppercase text-indigo-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> AI Task Parser Console
              </h3>
            </div>
            <button 
              onClick={resetAll}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Reset Demo Data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-slate-400 mb-4">
            Type anything (e.g. <span className="text-indigo-300">"Prepare slides tonight high priority"</span>) and watch the AI process it.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="What deadline can we save you from today?"
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all text-white placeholder-slate-500"
              onKeyDown={(e) => e.key === "Enter" && handleAddTask(inputText)}
              disabled={isProcessing}
            />
            <button
              onClick={() => handleAddTask(inputText)}
              disabled={isProcessing || !inputText.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center min-w-10 min-h-10"
            >
              {isProcessing ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </GlassCard>

        {/* Tasks List Container */}
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="font-semibold text-slate-200">Active Task Prioritization</h3>
            </div>
            <span className="text-xs text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20 font-medium">
              Sorted by AI Score
            </span>
          </div>

          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            <AnimatePresence mode="popLayout">
              {tasks
                .sort((a, b) => b.ai_priority_score - a.ai_priority_score)
                .map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={`p-4 rounded-2xl border transition-all duration-300 ${
                      task.status === "done"
                        ? "bg-white/2 border-white/5 opacity-60"
                        : "bg-white/5 border-white/10 hover:border-white/20 shadow-sm"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleTaskStatus(task.id)}
                          className="mt-0.5 text-slate-500 hover:text-indigo-400 transition-colors cursor-pointer"
                        >
                          <CheckCircle2
                            className={`w-5 h-5 ${
                              task.status === "done" ? "text-emerald-500 fill-emerald-500/20" : ""
                            }`}
                          />
                        </button>
                        <div>
                          <h4
                            className={`text-sm font-medium ${
                              task.status === "done" ? "line-through text-slate-500" : "text-white"
                            }`}
                          >
                            {task.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                            {task.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className="text-xs font-bold text-indigo-300 bg-indigo-500/5 px-2 py-0.5 rounded-lg border border-indigo-500/10">
                            {task.ai_priority_score}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {task.estimated_minutes} min
                        </span>
                      </div>
                    </div>

                    {/* Subtasks Section */}
                    {task.ai_subtasks && task.ai_subtasks.length > 0 && task.status !== "done" && (
                      <div className="mt-3 pl-8 border-l border-white/5 space-y-2">
                        {task.ai_subtasks.map((sub, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={sub.done}
                              onChange={() => toggleSubtask(task.id, index)}
                              className="rounded border-white/10 bg-white/5 text-indigo-600 focus:ring-indigo-500/30 w-3.5 h-3.5 cursor-pointer"
                            />
                            <span className={`text-xs ${sub.done ? "line-through text-slate-500" : "text-slate-300"}`}>
                              {sub.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>

      {/* RIGHT COLUMN: Calendar Schedule & AI Proactive Warnings */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* AI Coprocessor & Proactive warnings */}
        {aiSuggestion && (
          <GlassCard 
            className={`border relative overflow-hidden transition-all duration-300 ${
              aiSuggestion.type === "urgent" 
                ? "bg-red-500/5 border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.1)]" 
                : "bg-emerald-500/5 border-emerald-500/15"
            }`}
          >
            <div className="flex gap-3">
              {aiSuggestion.type === "urgent" ? (
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Proactive Companion Alert
                  </h4>
                  <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                    {aiSuggestion.message}
                  </p>
                </div>

                {aiSuggestion.actionable && (
                  <GlowingButton
                    size="sm"
                    variant="primary"
                    onClick={handleAutoSolve}
                    className="w-full gap-1.5"
                  >
                    Resolve with AI Timeblocking <ArrowRight className="w-4 h-4" />
                  </GlowingButton>
                )}
              </div>
            </div>
          </GlassCard>
        )}

        {/* Real-time Schedule Blocks */}
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-indigo-400" />
              <h3 className="font-semibold text-slate-200">Scheduled Timeblocks</h3>
            </div>
            <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
              <Lock className="w-2.5 h-2.5" /> Google Sync Active
            </span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            <AnimatePresence mode="popLayout">
              {events
                .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
                .map((event) => {
                  const startTime = new Date(event.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  const endTime = new Date(event.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`p-3.5 rounded-xl border transition-all duration-300 ${
                        event.is_timeblock
                          ? "bg-indigo-600/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                          : "bg-white/3 border-white/5"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-semibold text-slate-200">
                            {event.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {startTime} - {endTime}
                          </span>
                        </div>
                        <span className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${
                          event.is_timeblock
                            ? "bg-indigo-500/20 text-indigo-300"
                            : "bg-white/5 text-slate-400"
                        }`}>
                          {event.is_timeblock ? "AI Focus" : "Synced"}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>

    </div>
  );
};
