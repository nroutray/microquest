import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { cancelReminder, scheduleReminder } from '@/lib/notifications';

export const TASKS_STORAGE_KEY = 'microquest.tasks.v1';

export type Task = {
  id: string;
  title: string;
  dueAt: number | null;
  done: boolean;
  createdAt: number;
  completedAt: number | null;
  notificationId: string | null;
};

type TrackerValue = {
  tasks: Task[];
  hydrated: boolean;
  pending: Task[];
  completed: Task[];
  overdueCount: number;
  addTask: (title: string, dueAt: number | null) => Promise<void>;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  clearCompleted: () => void;
};

const TrackerContext = createContext<TrackerValue | null>(null);

export function isOverdue(task: Task, now: number = Date.now()): boolean {
  return !task.done && task.dueAt !== null && task.dueAt < now;
}

function reviveTasks(raw: unknown): Task[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map((item) => ({
      id: String(item.id ?? `${Date.now()}-${Math.random()}`),
      title: String(item.title ?? '').slice(0, 200),
      dueAt: typeof item.dueAt === 'number' ? item.dueAt : null,
      done: Boolean(item.done),
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
      completedAt: typeof item.completedAt === 'number' ? item.completedAt : null,
      notificationId: typeof item.notificationId === 'string' ? item.notificationId : null,
    }))
    .filter((task) => task.title.length > 0);
}

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
        if (!cancelled && stored) setTasks(reviveTasks(JSON.parse(stored)));
      } catch {
        // Ignore corrupted storage and start with an empty list.
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks)).catch(() => {});
  }, [tasks, hydrated]);

  const addTask = useCallback(async (title: string, dueAt: number | null) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    const notificationId = dueAt ? await scheduleReminder(trimmed, dueAt) : null;
    const task: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: trimmed.slice(0, 200),
      dueAt,
      done: false,
      createdAt: Date.now(),
      completedAt: null,
      notificationId,
    };
    setTasks((prev) => [task, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const done = !task.done;
        // Completing a task should never leave a reminder queued.
        if (done) cancelReminder(task.notificationId);
        return {
          ...task,
          done,
          completedAt: done ? Date.now() : null,
          notificationId: done ? null : task.notificationId,
        };
      })
    );
  }, []);

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => {
      const target = prev.find((task) => task.id === id);
      if (target) cancelReminder(target.notificationId);
      return prev.filter((task) => task.id !== id);
    });
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.done));
  }, []);

  const value = useMemo<TrackerValue>(() => {
    const now = Date.now();
    const sortByDue = (a: Task, b: Task) => {
      if (a.dueAt === null && b.dueAt === null) return b.createdAt - a.createdAt;
      if (a.dueAt === null) return 1;
      if (b.dueAt === null) return -1;
      return a.dueAt - b.dueAt;
    };

    return {
      tasks,
      hydrated,
      pending: tasks.filter((task) => !task.done).sort(sortByDue),
      completed: tasks
        .filter((task) => task.done)
        .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0)),
      overdueCount: tasks.filter((task) => isOverdue(task, now)).length,
      addTask,
      toggleTask,
      removeTask,
      clearCompleted,
    };
  }, [tasks, hydrated, addTask, toggleTask, removeTask, clearCompleted]);

  return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
}

export function useTracker(): TrackerValue {
  const context = useContext(TrackerContext);
  if (!context) throw new Error('useTracker must be used inside <TrackerProvider>');
  return context;
}
