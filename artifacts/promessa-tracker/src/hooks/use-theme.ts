import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "promessa-tracker:theme";

export type Theme = "light" | "dark";

function getSystemPreference(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readFromStorage(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark") return raw;
  } catch {
    // ignore read failures (e.g. storage disabled)
  }
  return getSystemPreference();
}

let cache: Theme = readFromStorage();
const listeners = new Set<() => void>();

function applyToDocument(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

applyToDocument(cache);

function emit() {
  for (const listener of listeners) listener();
}

function persist(next: Theme) {
  cache = next;
  applyToDocument(next);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write failures (e.g. storage disabled)
    }
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = readFromStorage();
      applyToDocument(cache);
      emit();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): Theme {
  return cache;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const setTheme = useCallback((next: Theme) => {
    persist(next);
  }, []);

  const toggleTheme = useCallback(() => {
    persist(cache === "dark" ? "light" : "dark");
  }, []);

  return { theme, setTheme, toggleTheme };
}
