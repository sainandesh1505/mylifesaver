export interface Task {
  id: string;
  title: string;
  description: string;
  due_date: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "backlog" | "todo" | "in_progress" | "done";
  estimated_minutes: number;
  ai_subtasks: { title: string; done: boolean }[];
  ai_priority_score: number;
  created_at: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start_time: string;
  end_time: string;
  associated_task_id?: string;
  source: string;
  is_timeblock: boolean;
  created_at: string;
}

const STORAGE_KEYS = {
  TASKS: "lifesaver_tasks",
  EVENTS: "lifesaver_events",
};

const getTomorrow = (hour: number) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(hour, 0, 0, 0);
  return tomorrow.toISOString();
};

const getToday = (hour: number, minute: number = 0) => {
  const today = new Date();
  today.setHours(hour, minute, 0, 0);
  return today.toISOString();
};

const getDaysAhead = (days: number, hour: number) => {
  const future = new Date();
  future.setDate(future.getDate() + days);
  future.setHours(hour, 0, 0, 0);
  return future.toISOString();
};

const DEFAULT_TASKS: Task[] = [];

const DEFAULT_EVENTS: CalendarEvent[] = [];

export const mockDb = {
  getTasks: (): Task[] => {
    if (typeof window === "undefined") return DEFAULT_TASKS;
    const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // If there are legacy seeded tasks, clear them out immediately
        const containsLegacy = parsed.some((t: any) => t.id === "task-1" || t.id === "task-2" || t.id === "task-3" || t.title.includes("Prepare Q3"));
        if (containsLegacy) {
          localStorage.removeItem(STORAGE_KEYS.TASKS);
          return DEFAULT_TASKS;
        }
        return parsed;
      } catch (e) {
        return DEFAULT_TASKS;
      }
    }
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(DEFAULT_TASKS));
    return DEFAULT_TASKS;
  },

  saveTasks: (tasks: Task[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }
  },

  getEvents: (): CalendarEvent[] => {
    if (typeof window === "undefined") return DEFAULT_EVENTS;
    const stored = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const containsLegacy = parsed.some((e: any) => e.id === "event-1" || e.id === "event-2" || e.id === "event-3" || e.title.includes("Weekly Engineering"));
        if (containsLegacy) {
          localStorage.removeItem(STORAGE_KEYS.EVENTS);
          return DEFAULT_EVENTS;
        }
        return parsed;
      } catch (err) {
        return DEFAULT_EVENTS;
      }
    }
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(DEFAULT_EVENTS));
    return DEFAULT_EVENTS;
  },

  saveEvents: (events: CalendarEvent[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    }
  },

  parsePrompt: (promptText: string): Partial<Task> => {
    // A heuristic NLP parser simulation to make the UI completely interactive
    const title = promptText.trim();
    let priority: Task["priority"] = "medium";
    let estimated_minutes = 30;
    const now = new Date();
    let due_date = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(); // Default tomorrow

    // Priority Heuristics
    const lowercaseText = title.toLowerCase();
    if (lowercaseText.includes("urgent") || lowercaseText.includes("asap") || lowercaseText.includes("critical") || lowercaseText.includes("immediately")) {
      priority = "critical";
    } else if (lowercaseText.includes("important") || lowercaseText.includes("must") || lowercaseText.includes("high")) {
      priority = "high";
    } else if (lowercaseText.includes("low") || lowercaseText.includes("whenever") || lowercaseText.includes("chill")) {
      priority = "low";
    }

    // Time heuristics
    if (lowercaseText.includes("today")) {
      due_date = getToday(18, 0);
    } else if (lowercaseText.includes("monday")) {
      const nextMon = new Date();
      nextMon.setDate(now.getDate() + ((1 + 7 - now.getDay()) % 7 || 7));
      nextMon.setHours(9, 0, 0, 0);
      due_date = nextMon.toISOString();
    } else if (lowercaseText.includes("tonight")) {
      due_date = getToday(22, 0);
    }

    // Duration estimation
    if (lowercaseText.includes("slides") || lowercaseText.includes("deck") || lowercaseText.includes("presentation")) {
      estimated_minutes = 120;
    } else if (lowercaseText.includes("fix") || lowercaseText.includes("debug") || lowercaseText.includes("patch")) {
      estimated_minutes = 60;
    } else if (lowercaseText.includes("review") || lowercaseText.includes("read")) {
      estimated_minutes = 45;
    }

    // AI score calculation
    let ai_priority_score = 50;
    if (priority === "critical") ai_priority_score = 95;
    else if (priority === "high") ai_priority_score = 80;
    else if (priority === "medium") ai_priority_score = 60;
    else ai_priority_score = 30;

    // Subtasks heuristic
    const ai_subtasks = [
      { title: `Initialize research on "${title}"`, done: false },
      { title: `Draft first outline and review context`, done: false },
      { title: `Execute final delivery`, done: false },
    ];

    return {
      title,
      priority,
      status: "todo",
      estimated_minutes,
      due_date,
      ai_subtasks,
      ai_priority_score,
      created_at: new Date().toISOString(),
    };
  },
};
