"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";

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
        const supabase = getSupabaseClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!cancelled && session) {
          router.replace("/admin/dashboard");
          return;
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
        <div className="inline-flex items-center gap-2.5 rounded-2xl glass-panel px-5 py-3 font-mono text-xs text-slate-500 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-[#00e5ff]" />
          Checking admin session...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-3xl glass-panel-elevated glow-dual p-7 sm:p-9 space-y-6"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-700 dark:text-[#00e5ff]">
            <Lock className="h-7 w-7" />
          </div>
          <span className="block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-[#b100ff]">
            Supabase Auth Protected
          </span>
          <h1 className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            SYNTRIX Admin Login
          </h1>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Sign in with your organizer account to access Round 1 evaluations.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="adminEmail"
              className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00e5ff]" />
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
              className="w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-[#0a0b10]/80 px-4 py-3 font-mono text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 dark:focus:border-[#00e5ff] focus:outline-none focus:ring-1 focus:ring-cyan-500/40 dark:focus:ring-[#00e5ff]/40 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="adminPassword"
              className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              <Lock className="h-3.5 w-3.5 text-purple-600 dark:text-[#b100ff]" />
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
              className="w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-[#0a0b10]/80 px-4 py-3 font-mono text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 dark:focus:border-[#00e5ff] focus:outline-none focus:ring-1 focus:ring-cyan-500/40 dark:focus:ring-[#00e5ff]/40 disabled:opacity-60"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-600 dark:text-rose-400"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-6 py-3 font-mono text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 hover:scale-[1.02] cursor-pointer disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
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
