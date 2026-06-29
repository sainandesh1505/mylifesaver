"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { mockDb, Task, CalendarEvent } from "@/utils/mockDb";

interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  aiPersonality: string;
  timezone: string;
}

interface AppContextType {
  user: UserProfile | null;
  tasks: Task[];
  events: CalendarEvent[];
  aiPersonality: string;
  isLoading: boolean;
  login: (fullName: string, email: string) => void;
  logout: () => void;
  addTask: (title: string, priority: Task["priority"], estMinutes: number, dateStr?: string) => Task;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addEvent: (title: string, startTime: string, endTime: string, taskId?: string, isTimeblock?: boolean) => CalendarEvent;
  deleteEvent: (id: string) => void;
  setAiPersonality: (personality: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [aiPersonality, setAiPersonalityState] = useState("supportive");
  const [isLoading, setIsLoading] = useState(true);

  // Load state on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("lifesaver_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    const storedPersonality = localStorage.getItem("lifesaver_personality");
    if (storedPersonality) {
      setAiPersonalityState(storedPersonality);
    }

    setTasks(mockDb.getTasks());
    setEvents(mockDb.getEvents());
    setIsLoading(false);
  }, []);

  const login = (fullName: string, email: string) => {
    const newUser: UserProfile = {
      id: "user-1",
      fullName,
      email,
      aiPersonality,
      timezone: "UTC-5",
    };
    setUser(newUser);
    localStorage.setItem("lifesaver_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("lifesaver_user");
  };

  const addTask = (title: string, priority: Task["priority"], estMinutes: number, dateStr?: string) => {
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 1); // tomorrow
    const finalDate = dateStr ? new Date(dateStr).toISOString() : defaultDate.toISOString();
    
    // Heuristic subtask generation
    const ai_subtasks = [
      { title: `Initialize research on "${title}"`, done: false },
      { title: `Draft first outline and review context`, done: false },
      { title: `Execute final delivery`, done: false },
    ];

    let score = 50;
    if (priority === "critical") score = 95;
    else if (priority === "high") score = 80;
    else if (priority === "medium") score = 60;
    else score = 30;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      description: "Custom user task, AI optimized.",
      due_date: finalDate,
      priority,
      status: "todo",
      estimated_minutes: estMinutes,
      ai_subtasks,
      ai_priority_score: score,
      created_at: new Date().toISOString(),
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    mockDb.saveTasks(updatedTasks);
    return newTask;
  };

  const updateTask = (updatedTask: Task) => {
    const updated = tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t));
    setTasks(updated);
    mockDb.saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    mockDb.saveTasks(updated);
  };

  const addEvent = (title: string, startTime: string, endTime: string, taskId?: string, isTimeblock = false) => {
    const newEvent: CalendarEvent = {
      id: `event-${Date.now()}`,
      title,
      start_time: startTime,
      end_time: endTime,
      associated_task_id: taskId,
      source: isTimeblock ? "native" : "google_calendar",
      is_timeblock: isTimeblock,
      created_at: new Date().toISOString(),
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    mockDb.saveEvents(updatedEvents);
    return newEvent;
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    mockDb.saveEvents(updated);
  };

  const setAiPersonality = (personality: string) => {
    setAiPersonalityState(personality);
    localStorage.setItem("lifesaver_personality", personality);
    if (user) {
      const updatedUser = { ...user, aiPersonality: personality };
      setUser(updatedUser);
      localStorage.setItem("lifesaver_user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        tasks,
        events,
        aiPersonality,
        isLoading,
        login,
        logout,
        addTask,
        updateTask,
        deleteTask,
        addEvent,
        deleteEvent,
        setAiPersonality,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
