"use client";

import { useSyncExternalStore } from "react";

/**
 * Wishlist store — localStorage-backed list of saved treatment IDs.
 * External-store pattern (same as currency.ts) so it works inside any component
 * without prop drilling and survives the React Strict mode double-invoke.
 */

const STORAGE_KEY = "anila-wishlist";
const EVENT = "anila:wishlist-change";

interface WishlistState {
  ids: string[];
}

let state: WishlistState = { ids: [] };
let initialized = false;

function emit() {
  window.dispatchEvent(new Event(EVENT));
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ids));
  } catch {
    /* ignore quota errors */
  }
  emit();
}

export function initWishlistFromStorage() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state = { ids: parsed.filter((x) => typeof x === "string") };
      }
    }
    // Broadcast initial state so any subscriber rendered before init sees the right count.
    emit();
  } catch {
    /* ignore */
  }
}

export function isWishlisted(id: string): boolean {
  return state.ids.includes(id);
}

export function toggleWishlist(id: string): boolean {
  const has = state.ids.includes(id);
  if (has) {
    state = { ids: state.ids.filter((x) => x !== id) };
  } else {
    state = { ids: [...state.ids, id] };
  }
  persist();
  return !has; // returns the new state
}

export function removeFromWishlist(id: string) {
  if (!state.ids.includes(id)) return;
  state = { ids: state.ids.filter((x) => x !== id) };
  persist();
}

export function clearWishlist() {
  if (state.ids.length === 0) return;
  state = { ids: [] };
  persist();
}

export function getWishlistCount(): number {
  return state.ids.length;
}

export function getWishlistIds(): string[] {
  return state.ids;
}

// --- React hook ---

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function onStorage(e: StorageEvent) {
  if (e.key === STORAGE_KEY) {
    try {
      const raw = e.newValue;
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        state = { ids: parsed.filter((x) => typeof x === "string") };
        emit();
      }
    } catch {
      /* ignore */
    }
  }
}

function getSnapshot(): WishlistState {
  return state;
}

function getServerSnapshot(): WishlistState {
  return { ids: [] };
}

export function useWishlist(): WishlistState & {
  toggle: (id: string) => boolean;
  has: (id: string) => boolean;
  remove: (id: string) => void;
  clear: () => void;
} {
  const s = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    ...s,
    toggle: toggleWishlist,
    has: isWishlisted,
    remove: removeFromWishlist,
    clear: clearWishlist,
  };
}
