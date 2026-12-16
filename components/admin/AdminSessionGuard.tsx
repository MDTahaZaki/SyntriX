"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Clock, Loader2, LogOut, ShieldCheck } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  ADMIN_LAST_ACTIVITY_KEY,
  ADMIN_TAB_SESSION_KEY,
  ADMIN_TIMEOUT_MS,
  ADMIN_WARNING_BEFORE_MS,
  clearAdminClientStorage,
} from "@/lib/admin/sessionConstants";

const ACTIVITY_THROTTLE_MS = 5000;

function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AdminSessionGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [sessionReady, setSessionReady] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(120);

  const isLoggingOutRef = useRef(false);
  const showWarningRef = useRef(false);
  const lastWriteRef = useRef(0);

  useEffect(() => {
    showWarningRef.current = showWarning;
  }, [showWarning]);

  const performLocalLogout = useCallback(async () => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;

    clearAdminClientStorage();
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.signOut({ scope: "local" });
    } catch {
      // Proceed to login redirect even if client sign-out errors
    } finally {
      router.replace("/admin");
    }
  }, [router]);

  const handleStayLoggedIn = useCallback(() => {
    const now = Date.now();
    lastWriteRef.current = now;
    try {
      window.localStorage.setItem(ADMIN_LAST_ACTIVITY_KEY, String(now));
      window.sessionStorage.setItem(ADMIN_TAB_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setShowWarning(false);
    setRemainingSeconds(120);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const validateSession = async () => {
      try {
        const hasTabSession =
          window.sessionStorage.getItem(ADMIN_TAB_SESSION_KEY) === "1";
        const rawLastActivity = window.localStorage.getItem(
          ADMIN_LAST_ACTIVITY_KEY
        );
        const lastActivity = rawLastActivity ? Number(rawLastActivity) : NaN;
        const isTimestampExpired =
          !Number.isFinite(lastActivity) ||
          Date.now() - lastActivity >= ADMIN_TIMEOUT_MS;

        if (!hasTabSession || isTimestampExpired) {
          await performLocalLogout();
          return;
        }

        const supabase = getSupabaseClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (cancelled) return;

        if (!session) {
          await performLocalLogout();
          return;
        }

        const now = Date.now();
        lastWriteRef.current = now;
        window.localStorage.setItem(ADMIN_LAST_ACTIVITY_KEY, String(now));
        setSessionReady(true);
      } catch {
        if (!cancelled) {
          await performLocalLogout();
        }
      }
    };

    void validateSession();

    return () => {
      cancelled = true;
    };
  }, [performLocalLogout]);

  useEffect(() => {
    if (!sessionReady) return;

    const recordActivity = () => {
      if (isLoggingOutRef.current || showWarningRef.current) return;
      const now = Date.now();
      if (now - lastWriteRef.current < ACTIVITY_THROTTLE_MS) return;

      lastWriteRef.current = now;
      try {
        window.localStorage.setItem(ADMIN_LAST_ACTIVITY_KEY, String(now));
      } catch {
        // Ignore storage errors
      }
    };

    const events: (keyof WindowEventMap)[] = [
      "mousemove",
      "keydown",
      "click",
      "scroll",
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, recordActivity, { passive: true })
    );

    const intervalId = window.setInterval(() => {
      if (isLoggingOutRef.current) return;

      const raw = window.localStorage.getItem(ADMIN_LAST_ACTIVITY_KEY);
      const lastActivity = raw ? Number(raw) : NaN;
      if (!Number.isFinite(lastActivity)) {
        void performLocalLogout();
        return;
      }

      const elapsed = Date.now() - lastActivity;
      const timeLeftMs = ADMIN_TIMEOUT_MS - elapsed;

      if (timeLeftMs <= 0) {
        setShowWarning(false);
        void performLocalLogout();
        return;
      }

      if (timeLeftMs <= ADMIN_WARNING_BEFORE_MS) {
        setRemainingSeconds(Math.ceil(timeLeftMs / 1000));
        setShowWarning(true);
      } else if (showWarningRef.current) {
        setShowWarning(false);
      }
    }, 1000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, recordActivity));
      window.clearInterval(intervalId);
    };
  }, [performLocalLogout, sessionReady]);

  if (!sessionReady) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-full spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow px-5 py-3 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-cyan-500 dark:text-[#00e5ff]" />
          Validating secure admin session...
        </div>
      </div>
    );
  }

  return (
    <>
      {children}

      {showWarning && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="session-expiring-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
        >
          <div className="relative w-full max-w-md rounded-[32px] spatial-window dark:bg-[#0a0b10]/90 backdrop-blur-xl neon-border-glow p-7 sm:p-9 text-center">
            <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[20px] border border-amber-500/35 bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {formatCountdown(remainingSeconds)} remaining
            </span>

            <h2
              id="session-expiring-title"
              className="mt-4 font-heading text-xl font-semibold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl"
            >
              Inactivity Warning
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] tabular-nums">
              Session expiring soon — you will be logged out in{" "}
              <span className="font-mono font-bold text-cyan-700 dark:text-[#00e5ff]">
                {formatCountdown(remainingSeconds)}
              </span>{" "}
              due to inactivity.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleStayLoggedIn}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#06070B] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_28px_-6px_rgba(0,229,255,0.38)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                Stay Logged In
              </button>
              <button
                type="button"
                onClick={() => void performLocalLogout()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/10 px-5 py-2.5 text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Log Out Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminSessionGuard;
