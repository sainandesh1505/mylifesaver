"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  Sparkles, 
  Trash2, 
  Plus, 
  X,
  AlertTriangle,
  MapPin,
  RefreshCw,
  Info
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowingButton } from "@/components/ui/glowing-button";
import { CalendarEvent } from "@/utils/mockDb";

export const CalendarView: React.FC = () => {
  const { tasks, events, addEvent, deleteEvent } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);

  // Form state
  const [eventTitle, setEventTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isFocusBlock, setIsFocusBlock] = useState(false);

  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8:00 to 18:00

  // Unallocated tasks
  const unallocatedTasks = useMemo(() => {
    return tasks.filter((t) => {
      const isPending = t.status !== "done";
      const isCriticalOrHigh = t.priority === "critical" || t.priority === "high";
      const hasTimeblock = events.some((e) => e.associated_task_id === t.id);
      return isPending && isCriticalOrHigh && !hasTimeblock;
    });
  }, [tasks, events]);

  const handleResolveTimeblock = () => {
    if (unallocatedTasks.length === 0) return;
    
    setIsScheduling(true);
    
    // Simulate AI scheduler thinking delay
    setTimeout(() => {
      const taskToSchedule = unallocatedTasks[0];
      
      // Heuristically find an open slot. Let's look for 15:00 today.
      const start = new Date();
      start.setHours(15, 0, 0, 0);
      const end = new Date(start.getTime() + taskToSchedule.estimated_minutes * 60 * 1000);

      addEvent(
        `🎯 Focus Block: ${taskToSchedule.title}`,
        start.toISOString(),
        end.toISOString(),
        taskToSchedule.id,
        true // isTimeblock
      );

      setIsScheduling(false);
    }, 1200);
  };

  const handleAddCustomEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !startTime || !endTime) return;

    addEvent(
      eventTitle,
      new Date(startTime).toISOString(),
      new Date(endTime).toISOString(),
      undefined,
      isFocusBlock
    );

    // Reset Form
    setEventTitle("");
    setStartTime("");
    setEndTime("");
    setIsFocusBlock(false);
    setIsModalOpen(false);
  };

  // Check if an event overlaps with an hour slot for positioning
  const getEventsForHour = (hour: number) => {
    return events.filter((e) => {
      const start = new Date(e.start_time);
      const eventHour = start.getHours();
      return eventHour === hour;
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-2">
            Intelligent Focus Schedule <Calendar className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Resolve conflicts, book deep work focus sessions, and sync calendars.
          </p>
        </div>
        <div className="flex gap-3">
          <GlowingButton variant="glass" size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" /> Add Event
          </GlowingButton>
          <GlowingButton 
            variant="primary" 
            size="sm" 
            onClick={handleResolveTimeblock}
            disabled={unallocatedTasks.length === 0 || isScheduling}
          >
            {isScheduling ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Auto-Schedule AI Focus
              </>
            )}
          </GlowingButton>
        </div>
      </div>

      {/* 2. PROACTIVE COMPANION ALERT WIDGET */}
      {unallocatedTasks.length > 0 && (
        <GlassCard className="bg-red-500/5 border-red-500/20 py-4 px-5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 animate-pulse" />
            <div>
              <h4 className="text-xs font-bold text-red-300 uppercase tracking-wider">Unscheduled Risk</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Critical tasks like <span className="text-white font-semibold">"{unallocatedTasks[0].title}"</span> have no allocated focus timeblocks.
              </p>
            </div>
          </div>
          <GlowingButton variant="glass" size="sm" onClick={handleResolveTimeblock} className="text-red-400 border-red-500/10 hover:border-red-500/20 hover:bg-red-500/10 bg-transparent text-xs py-2 px-4">
            Resolve Now
          </GlowingButton>
        </GlassCard>
      )}

      {/* 3. TIMELINE LAYOUT */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="border-b border-white/5 p-4 bg-white/2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Daily Timeline View</span>
          <span className="text-[10px] text-slate-500 flex items-center gap-1">
            <Info className="w-3 h-3 text-slate-600" /> Focus events auto-trigger Focus Mode
          </span>
        </div>

        <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto">
          {hours.map((hour) => {
            const hourEvents = getEventsForHour(hour);
            const displayHour = hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 ${hour === 12 ? 'PM' : 'AM'}`;

            return (
              <div key={hour} className="grid grid-cols-12 min-h-[64px] items-stretch">
                
                {/* Time Indicator */}
                <div className="col-span-3 sm:col-span-2 border-r border-white/5 flex items-center justify-center p-3 text-slate-500 text-[10px] font-bold tracking-wider">
                  {displayHour}
                </div>

                {/* Event Area */}
                <div className="col-span-9 sm:col-span-10 p-2 flex flex-col justify-center gap-2 relative bg-white/1">
                  {hourEvents.length === 0 ? (
                    <span className="text-[11px] text-slate-600 italic pl-3 select-none">Open slot</span>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <AnimatePresence mode="popLayout">
                        {hourEvents.map((evt) => (
                          <motion.div
                            key={evt.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs ${
                              evt.is_timeblock
                                ? "bg-cyan-600/10 border-cyan-500/35 shadow-[0_0_15px_rgba(6,182,212,0.15)] text-cyan-300 font-semibold"
                                : "bg-white/3 border-white/5 text-slate-200"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                {evt.is_timeblock && <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
                                <h4 className="truncate">{evt.title}</h4>
                              </div>
                              <span className="text-[9px] text-slate-500 mt-1 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(evt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(evt.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>

                            <button
                              onClick={() => deleteEvent(evt.id)}
                              className="text-slate-500 hover:text-red-400 transition-colors cursor-pointer p-1 rounded-md hover:bg-white/5"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* 4. ADD EVENT MODAL POPUP */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg glass-panel p-6 rounded-3xl z-10 shadow-[0_0_50px_rgba(99,102,241,0.2)]"
            >
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Calendar className="w-4.5 h-4.5 text-indigo-400" /> Create Custom Calendar Event
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddCustomEvent} className="space-y-4">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Event Title</label>
                  <input
                    type="text"
                    required
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="e.g. Sync with product lead"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all text-white placeholder-slate-500"
                  />
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Start time */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase">Start Date/Time</label>
                    <input
                      type="datetime-local"
                      required
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-[#050508]/80 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 text-slate-200"
                    />
                  </div>

                  {/* End time */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase">End Date/Time</label>
                    <input
                      type="datetime-local"
                      required
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full bg-[#050508]/80 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 text-slate-200"
                    />
                  </div>

                </div>

                {/* Is focus block toggle */}
                <div className="flex items-center gap-3 bg-white/3 p-3.5 rounded-2xl border border-white/5 mt-2">
                  <input
                    type="checkbox"
                    checked={isFocusBlock}
                    onChange={(e) => setIsFocusBlock(e.target.checked)}
                    className="rounded border-white/10 bg-white/5 text-indigo-600 focus:ring-indigo-500/30 w-4 h-4 cursor-pointer"
                  />
                  <div>
                    <label className="text-xs font-bold text-white uppercase block cursor-pointer">AI Focus Block</label>
                    <span className="text-[10px] text-slate-500 leading-none">Auto-allocates deep work, sets status to focus mode</span>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="flex justify-end gap-3 pt-3 border-t border-white/5 mt-6">
                  <GlowingButton
                    type="button"
                    variant="glass"
                    size="sm"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </GlowingButton>
                  <GlowingButton
                    type="submit"
                    variant="primary"
                    size="sm"
                  >
                    Schedule Event
                  </GlowingButton>
                </div>

              </form>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
