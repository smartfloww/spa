import { useSyncExternalStore, useCallback } from "react";

// ============================================================
// ANILA — Recently viewed treatments (localStorage-backed)
// ============================================================

const STORAGE_KEY = "anila-recently-viewed";
const MAX_ITEMS = 6;

let items: string[] = [];
const listeners = new Set<() => void>();

function readFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string").slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return items;
}

/** Initialise from localStorage — call once on app mount (client-side). */
export function initRecentlyViewedFromStorage() {
  if (typeof window === "undefined") return;
  items = readFromStorage();
  for (const l of listeners) l();
}

export interface UseRecentlyViewed {
  /** Treatment IDs in most-recently-viewed-first order. */
  ids: string[];
  /** Track a treatment as viewed (deduplicates and moves to front). */
  track: (treatmentId: string) => void;
  /** Clear the recently-viewed list. */
  clear: () => void;
}

export function useRecentlyViewed(): UseRecentlyViewed {
  const ids = useSyncExternalStore(subscribe, getSnapshot, () => [] as string[]);

  const track = useCallback((treatmentId: string) => {
    if (!treatmentId) return;
    // Read fresh from storage in case other tabs updated it
    const current = readFromStorage();
    const filtered = current.filter((id) => id !== treatmentId);
    filtered.unshift(treatmentId);
    items = filtered.slice(0, MAX_ITEMS);
    persist();
  }, []);

  const clear = useCallback(() => {
    items = [];
    persist();
  }, []);

  return { ids, track, clear };
}
