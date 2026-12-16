export const ADMIN_TIMEOUT_MS = 215 * 60 * 1000; // 3 hours 35 minutes
export const ADMIN_WARNING_BEFORE_MS = 2 * 60 * 1000; // 2 minutes before logout
export const ADMIN_LAST_ACTIVITY_KEY = "syntrix_admin_last_activity";
export const ADMIN_TAB_SESSION_KEY = "syntrix_admin_tab_session";

export function clearAdminClientStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ADMIN_LAST_ACTIVITY_KEY);
    window.sessionStorage.removeItem(ADMIN_TAB_SESSION_KEY);
    for (let i = window.localStorage.length - 1; i >= 0; i -= 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith("sb-")) {
        window.localStorage.removeItem(key);
      }
    }
  } catch {
    // Ignore storage access errors
  }
}
