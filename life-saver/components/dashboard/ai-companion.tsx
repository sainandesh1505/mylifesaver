"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  RefreshCw, 
  Zap, 
  Calendar,
  Layers,
  HelpCircle
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/ui/glass-card";
import { mockDb } from "@/utils/mockDb";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: Date;
}

export const AICompanion: React.FC = () => {
  const { tasks, events, aiPersonality, addTask, addEvent } = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize companion greeting
  useEffect(() => {
    let greeting = "";
    if (aiPersonality === "drill-sergeant") {
      greeting = "ATTENTION! Time is running out. Stop procrastinating and let's get your calendar locked down. What are we fixing immediately?";
    } else if (aiPersonality === "minimalist") {
      greeting = "Focus. What is the single most important task today?";
    } else {
      greeting = "Hello! I'm your scheduling companion. Tell me what needs to get done (e.g. 'Schedule slide prep high priority'), and I'll parse it and lock in focus blocks.";
    }

    setMessages([
      {
        id: "greet",
        sender: "ai",
        text: greeting,
        timestamp: new Date(),
      },
    ]);
  }, [aiPersonality]);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: inputText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulated AI response
    setTimeout(() => {
      let replyText = "";
      const textLower = userMsg.text.toLowerCase();

      // HEURISTIC NLP TRIGGERS
      if (textLower.includes("schedule") || textLower.includes("parse") || textLower.includes("todo")) {
        const parsed = mockDb.parsePrompt(userMsg.text);
        if (parsed.title) {
          const newTask = addTask(parsed.title, parsed.priority || "medium", parsed.estimated_minutes || 60);
          replyText = `Parsed Task: "${newTask.title}" [Priority: ${newTask.priority}]. I've generated AI execution subtasks and assigned an AI Priority Score of ${newTask.ai_priority_score}. Check your Task List!`;
        } else {
          replyText = "I couldn't extract a valid task. Make sure to name what you want to achieve.";
        }
      } else if (textLower.includes("focus") || textLower.includes("block") || textLower.includes("calendar")) {
        // Auto block
        const unallocated = tasks.filter((t) => t.status !== "done" && (t.priority === "critical" || t.priority === "high"));
        if (unallocated.length > 0) {
          const target = unallocated[0];
          const start = new Date();
          start.setHours(16, 0, 0, 0);
          const end = new Date(start.getTime() + target.estimated_minutes * 60 * 1000);
          addEvent(`🎯 Focus Block: ${target.title}`, start.toISOString(), end.toISOString(), target.id, true);
          replyText = `I scanned your agenda and auto-scheduled a dedicated focus block for: "${target.title}" today at 4:00 PM. Lock in and execute!`;
        } else {
          replyText = "Your high-priority schedule is already fully optimized. No need for extra focus blocks right now.";
        }
      } else if (textLower.includes("status") || textLower.includes("health")) {
        const pending = tasks.filter((t) => t.status !== "done").length;
        replyText = `Schedule Health Sync: You have ${pending} pending items. Your calendar sync is active. Overall focus score is estimated at 92%.`;
      } else {
        // Personality customized fallbacks
        if (aiPersonality === "drill-sergeant") {
          replyText = "Stop chatting, start executing! Unless you want to schedule a task or request a focus block, drop and give me 100 words of documentation.";
        } else if (aiPersonality === "minimalist") {
          replyText = "Cut the clutter. Tell me a task. I will schedule it. Simple.";
        } else {
          replyText = "I can help you schedule tasks or allocate focus blocks. Try saying: 'schedule board slides tonight' or 'create focus block for pitch prep'.";
        }
      }

      const aiMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: "ai",
        text: replyText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fadeIn h-[560px] flex flex-col">
      
      {/* HEADER */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-indigo-300 bg-clip-text text-transparent flex items-center gap-2">
            AI Scheduling Companion <Zap className="w-5 h-5 text-cyan-400" />
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Conversational scheduling, calendar resolving, and agenda parsing.
          </p>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 min-h-0">
        
        {/* Messages Console */}
        <GlassCard className="md:col-span-8 flex flex-col justify-between p-5 min-h-0 h-full relative" hoverGlow={false}>
          
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-thin scrollbar-thumb-white/10">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isAi = msg.sender === "ai";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 max-w-[85%] ${isAi ? "" : "ml-auto flex-row-reverse"}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 ${
                      isAi 
                        ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-300"
                        : "bg-pink-500/10 border-pink-500/20 text-pink-300"
                    }`}>
                      {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    <div className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                      isAi 
                        ? "bg-white/3 border-white/5 text-slate-200 rounded-tl-sm"
                        : "bg-gradient-to-tr from-cyan-950/20 to-indigo-950/20 border-cyan-500/25 text-cyan-100 rounded-tr-sm"
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isTyping && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-full flex items-center justify-center border border-cyan-500/15 bg-cyan-500/5 text-cyan-300 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-white/3 border border-white/5 rounded-2xl rounded-tl-sm flex items-center justify-center">
                  <RefreshCw className="w-4.5 h-4.5 text-cyan-400 animate-spin" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Form Input */}
          <div className="flex gap-2 border-t border-white/5 pt-3 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Query task parse, request focus block, check calendar health..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 text-white placeholder-slate-500"
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isTyping}
            />
            <button
              onClick={handleSendMessage}
              disabled={isTyping || !inputText.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white p-3 rounded-xl transition-all cursor-pointer min-w-10 min-h-10 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </GlassCard>

        {/* Shortcuts / Suggested Commands */}
        <div className="md:col-span-4 space-y-4">
          <GlassCard className="p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Quick Commands
            </h3>

            <div className="space-y-2">
              {[
                { text: 'schedule Board Slides tonight high priority', desc: 'Add task via NLP parser' },
                { text: 'allocate a calendar focus block', desc: 'Auto-scheduler timeblock' },
                { text: 'check calendar status', desc: 'Sync health dashboard digest' },
              ].map((cmd, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputText(cmd.text)}
                  className="w-full text-left p-3 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 transition-all text-xs cursor-pointer group"
                >
                  <span className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors block">{cmd.text}</span>
                  <span className="text-[10px] text-slate-500 block mt-1">{cmd.desc}</span>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

      </div>

    </div>
  );
};
