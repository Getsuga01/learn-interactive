import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface LessonProgressState {
  watchTime: number;
  lastPosition: number;
  completed: boolean;
  setWatchTime: (time: number) => void;
  setLastPosition: (position: number) => void;
  setCompleted: (completed: boolean) => void;
  reset: () => void;
}

export const useLessonProgress = create<LessonProgressState>()(
  persist(
    (set) => ({
      watchTime: 0,
      lastPosition: 0,
      completed: false,
      setWatchTime: (time) => set({ watchTime: time }),
      setLastPosition: (position) => set({ lastPosition: position }),
      setCompleted: (completed) => set({ completed }),
      reset: () => set({ watchTime: 0, lastPosition: 0, completed: false }),
    }),
    {
      name: "lesson-progress",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

interface SidebarState {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

export const useSidebar = create<SidebarState>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));

interface ToastState {
  toasts: Array<{ id: string; message: string; type: "success" | "error" | "info" | "warning"; duration?: number }>;
  addToast: (toast: Omit<ToastState["toasts"][0], "id">) => void;
  removeToast: (id: string) => void;
}

export const useToast = create<ToastState>((set) => ({
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id: crypto.randomUUID() }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

interface UserPreferences {
  theme: "light" | "dark" | "system";
  autoplay: boolean;
  captions: boolean;
  playbackSpeed: number;
  setTheme: (theme: UserPreferences["theme"]) => void;
  setAutoplay: (autoplay: boolean) => void;
  setCaptions: (captions: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
}

export const usePreferences = create<UserPreferences>()(
  persist(
    (set) => ({
      theme: "system",
      autoplay: true,
      captions: true,
      playbackSpeed: 1,
      setTheme: (theme) => set({ theme }),
      setAutoplay: (autoplay) => set({ autoplay }),
      setCaptions: (captions) => set({ captions }),
      setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
    }),
    {
      name: "user-preferences",
      storage: createJSONStorage(() => localStorage),
    }
  )
);