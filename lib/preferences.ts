export type UserPreference = {
  preferredCategory?: "Undergraduate" | "Graduate" | "Distance Learning";
  preferredAudience?: "student" | "professional" | "international";
};

const STORAGE_KEY = "global_uni_preferences_v1";

export function getPreferences(): UserPreference {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as UserPreference;
  } catch {
    return {};
  }
}

export function setPreferences(next: Partial<UserPreference>) {
  if (typeof window === "undefined") return;

  try {
    const current = getPreferences();
    const merged = { ...current, ...next };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // ignore storage failure
  }
}

export function clearPreferences() {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage failure
  }
}