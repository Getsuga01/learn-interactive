import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
}

export function formatXP(xp: number): string {
  if (xp >= 1000000) return (xp / 1000000).toFixed(1) + "M";
  if (xp >= 1000) return (xp / 1000).toFixed(1) + "K";
  return xp.toString();
}

export function calculateLevel(xp: number): { level: number; progress: number; nextLevelXP: number } {
  // Exponential curve: level = floor(sqrt(xp / 100)) + 1
  const level = Math.floor(Math.sqrt(xp / 100)) + 1;
  const currentLevelXP = Math.pow(level - 1, 2) * 100;
  const nextLevelXP = Math.pow(level, 2) * 100;
  const progress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
  return { level, progress: Math.min(100, Math.max(0, progress)), nextLevelXP };
}

export function getStreakMessage(streak: number): string {
  if (streak === 0) return "Start your learning streak today!";
  if (streak === 1) return "1 day streak! Keep it going!";
  if (streak < 7) return `${streak} day streak! 🔥`;
  if (streak < 30) return `${streak} day streak! Incredible! 🚀`;
  if (streak < 100) return `${streak} day streak! Legendary! ⚡`;
  return `${streak} day streak! You're unstoppable! 👑`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
}

export function generateId(prefix = ""): string {
  return `${prefix}${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getRarityColor(rarity: string): string {
  const colors: Record<string, string> = {
    COMMON: "text-muted-foreground",
    UNCOMMON: "text-primary",
    RARE: "text-accent",
    EPIC: "text-purple-500",
    LEGENDARY: "text-warning",
  };
  return colors[rarity] || colors.COMMON;
}

export function getRarityGlow(rarity: string): string {
  const glows: Record<string, string> = {
    COMMON: "shadow-gray-400/20",
    UNCOMMON: "shadow-primary/30",
    RARE: "shadow-accent/30",
    EPIC: "shadow-purple-500/30",
    LEGENDARY: "shadow-warning/30",
  };
  return glows[rarity] || glows.COMMON;
}