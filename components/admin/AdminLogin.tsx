"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";
import { verifyAdminSession } from "@/app/actions/auth";
import { performFullAdminLogout } from "@/lib/admin/clientLogout";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  ADMIN_LAST_ACTIVITY_KEY,
  ADMIN_TAB_SESSION_KEY,
  ADMIN_TIMEOUT_MS,
} from "@/lib/admin/sessionConstants";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        const { authorized } = await verifyAdminSession();

        if (!cancelled && authorized) {
          const hasTabSession =
            window.sessionStorage.getItem(ADMIN_TAB_SESSION_KEY) === "1";
          const rawLast = window.localStorage.getItem(ADMIN_LAST_ACTIVITY_KEY);
          const lastActivity = rawLast ? Number(rawLast) : NaN;
          const isValid =
            hasTabSession &&
            Number.isFinite(lastActivity) &&
            Date.now() - lastActivity < ADMIN_TIMEOUT_MS;

          if (isValid) {
            router.replace("/admin/dashboard");
            return;
          }

          await performFullAdminLogout();
        }
      } catch {
        // Ignore missing env / session check errors on login screen
      } finally {
        if (!cancelled) {
          setCheckingSession(false);
        }
      }
    };

    void checkSession();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = getSupabaseClient();
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError || !data.session) {
        setError("Invalid credentials");
        return;
      }

      const { authorized } = await verifyAdminSession();
      if (!authorized) {
        await performFullAdminLogout();
        setError("Access denied: this account is not an authorized admin.");
        return;
      }

      try {
        window.localStorage.setItem(
          ADMIN_LAST_ACTIVITY_KEY,
          String(Date.now())
        );
        window.sessionStorage.setItem(ADMIN_TAB_SESSION_KEY, "1");
      } catch {
        // Ignore storage write failures
      }

      router.push("/admin/dashboard");
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-full spatial-window px-5 py-3 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-slate-700 dark:text-slate-200" />
          Checking admin session...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[68vh] max-w-md items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-7 sm:p-10 space-y-7"
      >
        <div className="text-center">
          <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[20px] border border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Lock className="h-6 w-6" />
          </div>
          <span className="inline-flex items-center rounded-full spatial-card px-3.5 py-1 text-[11px] font-medium tracking-wide text-slate-600 dark:text-slate-300">
            Organizer Authentication
          </span>
          <h1 className="mt-3.5 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-[26px]">
            SYNTRIX Admin Login
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
            Sign in with your organizer account to access Round 1 evaluations.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="adminEmail"
              className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <Mail className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              Admin Email
            </label>
            <input
              id="adminEmail"
              type="email"
              required
              disabled={loading}
              placeholder="admin@syntrix.dev"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              className="w-full rounded-2xl spatial-input px-4 py-3 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="adminPassword"
              className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <Lock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              Password
            </label>
            <input
              id="adminPassword"
              type="password"
              required
              disabled={loading}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              className="w-full rounded-2xl spatial-input px-4 py-3 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 disabled:opacity-60"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#06070B] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_10px_28px_-8px_rgba(56,189,248,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_32px_-6px_rgba(6,182,212,0.42),0_0_24px_-6px_rgba(168,85,247,0.38)] cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </>
          ) : (
            "Sign In to Dashboard"
          )}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
