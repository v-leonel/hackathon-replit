import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "promessa-tracker:followed-politicians";

function readFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === "string");
    }
    return [];
  } catch {
    return [];
  }
}

let cache: string[] = readFromStorage();
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function persist(next: string[]) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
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

function getSnapshot(): string[] {
  return cache;
}

function getServerSnapshot(): string[] {
  return cache;
}

export function useFollowedPoliticians() {
  const followedIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const isFollowing = useCallback(
    (id: string) => cache.includes(id),
    [],
  );

  const follow = useCallback((id: string) => {
    if (cache.includes(id)) return;
    persist([...cache, id]);
  }, []);

  const unfollow = useCallback((id: string) => {
    if (!cache.includes(id)) return;
    persist(cache.filter((x) => x !== id));
  }, []);

  const toggleFollow = useCallback((id: string) => {
    if (cache.includes(id)) {
      persist(cache.filter((x) => x !== id));
    } else {
      persist([...cache, id]);
    }
  }, []);

  return { followedIds, isFollowing, follow, unfollow, toggleFollow };
}
