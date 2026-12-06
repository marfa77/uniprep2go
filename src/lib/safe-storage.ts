/**
 * Web Storage access that survives Safari private mode, blocked cookies, and
 * in-app browsers where reading `window.localStorage` throws SecurityError.
 */

function accessLocalStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function accessSessionStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/** Returns `window.localStorage` or null if unavailable or blocked. */
export function getLocalStorage(): Storage | null {
  return accessLocalStorage();
}

/** Returns `window.sessionStorage` or null if unavailable or blocked. */
export function getSessionStorage(): Storage | null {
  return accessSessionStorage();
}

export function safeLocalGet(key: string): string | null {
  const storage = accessLocalStorage();
  if (!storage) {
    return null;
  }
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeLocalSet(key: string, value: string): void {
  const storage = accessLocalStorage();
  if (!storage) {
    return;
  }
  try {
    storage.setItem(key, value);
  } catch {
    // no-op
  }
}

export function safeLocalRemove(key: string): void {
  const storage = accessLocalStorage();
  if (!storage) {
    return;
  }
  try {
    storage.removeItem(key);
  } catch {
    // no-op
  }
}

export function safeSessionGet(key: string): string | null {
  const storage = accessSessionStorage();
  if (!storage) {
    return null;
  }
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSessionSet(key: string, value: string): void {
  const storage = accessSessionStorage();
  if (!storage) {
    return;
  }
  try {
    storage.setItem(key, value);
  } catch {
    // no-op
  }
}

export function safeSessionRemove(key: string): void {
  const storage = accessSessionStorage();
  if (!storage) {
    return;
  }
  try {
    storage.removeItem(key);
  } catch {
    // no-op
  }
}

export function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}