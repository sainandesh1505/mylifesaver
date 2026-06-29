"use client";

import React from "react";
import { 
  Sparkles, 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  MessageSquareCode, 
  Settings, 
  LogOut,
  User,
  ShieldCheck
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/utils/cn";

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const { user, logout } = useApp();

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "tasks", label: "Task List", icon: CheckSquare },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "ai", label: "AI Companion", icon: MessageSquareCode },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-white/5 h-screen flex flex-col justify-between shrink-0 sticky top-0">
      
      {/* Brand Header */}
      <div>
        <div className="h-20 border-b border-white/5 flex items-center px-6 gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 via-accent-violet to-accent-pink p-[1px]">
            <div className="w-full h-full bg-[#05050a] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>
          </div>
          <span className="font-extrabold text-sm tracking-wider bg-gradient-to-r from-white via-cyan-200 to-pink-300 bg-clip-text text-transparent">
            LIFE SAVER
          </span>
        </div>

        {/* Navigation List */}
        <nav className="p-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={cn(
                  "w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer text-left border relative overflow-hidden",
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-pink-500/10 text-cyan-300 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5 border-transparent"
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-gradient-to-b from-cyan-400 to-pink-400 rounded-r" />
                )}
                <Icon className={cn("w-4.5 h-4.5", isActive ? "text-cyan-400" : "text-slate-400")} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Session Profile details */}
      <div className="p-4 border-t border-white/5 space-y-4">
        {user && (
          <div className="flex items-center gap-3 bg-white/3 p-3 rounded-xl border border-white/5">
            <div className="w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold shrink-0">
              <User className="w-4 h-4 text-indigo-300" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-semibold text-slate-200 truncate leading-none">
                {user.fullName}
              </h4>
              <span className="text-[9px] text-slate-500 truncate mt-1 flex items-center gap-0.5">
                <ShieldCheck className="w-2.5 h-2.5 text-indigo-500/60" /> local-session
              </span>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-semibold transition-all duration-300 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout Session
        </button>
      </div>

    </aside>
  );
};
