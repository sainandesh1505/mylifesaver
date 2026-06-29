"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Calendar,
  X,
  PlusSquare,
  Layers,
  Filter
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowingButton } from "@/components/ui/glowing-button";
import { Task } from "@/utils/mockDb";

export const TaskListView: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useApp();
  
  // Local UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState<Task["priority"]>("medium");
  const [newMinutes, setNewMinutes] = useState(60);
  const [newDate, setNewDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addTask(newTitle, newPriority, newMinutes, newDate || undefined);
    
    // Reset Form
    setNewTitle("");
    setNewPriority("medium");
    setNewMinutes(60);
    setNewDate("");
    setIsModalOpen(false);
  };

  const handleToggleTask = (task: Task) => {
    const nextStatus = task.status === "done" ? "todo" : "done";
    updateTask({
      ...task,
      status: nextStatus,
    });
  };

  const handleToggleSubtask = (task: Task, subIndex: number) => {
    const updatedSubtasks = [...task.ai_subtasks];
    updatedSubtasks[subIndex] = {
      ...updatedSubtasks[subIndex],
      done: !updatedSubtasks[subIndex].done,
    };
    updateTask({
      ...task,
      ai_subtasks: updatedSubtasks,
    });
  };

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    const matchesStatus = 
      filterStatus === "all" || 
      (filterStatus === "done" && t.status === "done") ||
      (filterStatus === "pending" && t.status !== "done");

    const matchesPriority = 
      filterPriority === "all" || 
      t.priority === filterPriority;

    return matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "critical": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "high": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "medium": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      case "low": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-2">
            Prioritization Center <Layers className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Create, categorize, and execute tasks. AI auto-assigns risk levels.
          </p>
        </div>
        <GlowingButton variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> New Task
        </GlowingButton>
      </div>

      {/* 2. FILTER ACTIONS BAR */}
      <GlassCard className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Filter className="w-4 h-4 text-slate-500" />
          
          {/* Status Filters */}
          <div className="flex bg-white/3 p-0.5 rounded-lg border border-white/5">
            {[
              { id: "all", label: "All Tasks" },
              { id: "pending", label: "Pending" },
              { id: "done", label: "Completed" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  filterStatus === tab.id 
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/15" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Priority:</span>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg text-xs px-3 py-1.5 text-slate-200 outline-none focus:border-indigo-500/30"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </GlassCard>

      {/* 3. TASKS CONTAINER */}
      <GlassCard className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <PlusSquare className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-slate-400 text-sm">No tasks match your selected filters.</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            <AnimatePresence mode="popLayout">
              {filteredTasks
                .sort((a, b) => b.ai_priority_score - a.ai_priority_score)
                .map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={`p-5 rounded-2xl border transition-all duration-300 ${
                      task.status === "done"
                        ? "bg-white/2 border-white/5 opacity-55"
                        : "bg-white/5 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      
                      {/* Check and Title */}
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => handleToggleTask(task)}
                          className="mt-1 text-slate-500 hover:text-indigo-400 transition-colors cursor-pointer"
                        >
                          <CheckCircle2
                            className={`w-5.5 h-5.5 ${
                              task.status === "done" ? "text-emerald-500 fill-emerald-500/20" : ""
                            }`}
                          />
                        </button>
                        
                        <div>
                          <h3
                            className={`font-semibold text-sm tracking-wide ${
                              task.status === "done" ? "line-through text-slate-500" : "text-white"
                            }`}
                          >
                            {task.title}
                          </h3>
                          
                          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                            {task.description}
                          </p>

                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-500/80" />
                              {task.estimated_minutes} min est.
                            </span>
                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-slate-500/80" />
                              Due: {new Date(task.due_date).toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit" })}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Pill & Actions */}
                      <div className="flex flex-col items-end justify-between self-stretch shrink-0 gap-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className="text-xs font-extrabold text-indigo-300 bg-indigo-500/5 px-2 py-0.5 rounded-lg border border-indigo-500/10">
                            {task.ai_priority_score}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-slate-500 hover:text-red-400 transition-colors p-1.5 hover:bg-white/3 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                    {/* Subtasks */}
                    {task.ai_subtasks && task.ai_subtasks.length > 0 && task.status !== "done" && (
                      <div className="mt-4 pl-9 border-l border-white/5 space-y-2.5">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-indigo-400" /> AI Execution Subtasks
                        </span>
                        {task.ai_subtasks.map((sub, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={sub.done}
                              onChange={() => handleToggleSubtask(task, index)}
                              className="rounded border-white/10 bg-white/5 text-indigo-600 focus:ring-indigo-500/30 w-4 h-4 cursor-pointer"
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
        )}
      </GlassCard>

      {/* 4. ADD TASK MODAL POPUP */}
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
                  <Sparkles className="w-4.5 h-4.5 text-indigo-400" /> Auto-Assign AI Task
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Task Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Finish final pitch slide layout"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all text-white placeholder-slate-500"
                  />
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Priority */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase">Priority</label>
                    <select
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as Task["priority"])}
                      className="w-full bg-[#050508]/80 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 text-slate-200"
                    >
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                      <option value="critical">Critical Deadline</option>
                    </select>
                  </div>

                  {/* Estimated minutes */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold uppercase">Est. Minutes</label>
                    <input
                      type="number"
                      required
                      min={5}
                      max={480}
                      value={newMinutes}
                      onChange={(e) => setNewMinutes(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 text-white"
                    />
                  </div>

                </div>

                {/* Due Date */}
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Deadline (Due Date)</label>
                  <input
                    type="datetime-local"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 text-slate-200"
                  />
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
                    Create Task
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
