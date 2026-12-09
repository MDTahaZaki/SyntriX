"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { TeamMember } from "@/components/registration/types";

type TeamStatus = "pending" | "shortlisted" | "rejected";

interface TeamRecord {
  id: string;
  team_name: string;
  college_name: string;
  domain: string;
  lead_name: string;
  lead_email: string;
  lead_phone: string;
  members: TeamMember[] | null;
  ppt_link: string;
  video_link: string;
  status: TeamStatus | string;
  created_at: string;
}

export function AdminDashboard() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const [teams, setTeams] = useState<TeamRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [domainFilter, setDomainFilter] = useState<
    "all" | "cybersecurity" | "agentic-ai"
  >("all");

  const loadTeams = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("teams")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setFetchError(error.message);
        return;
      }

      setTeams((data as TeamRecord[]) ?? []);
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "Failed to fetch teams."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    const initDashboard = async () => {
      try {
        const supabase = getSupabaseClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (cancelled) return;

        if (!session) {
          router.replace("/admin");
          return;
        }

        setAdminEmail(session.user.email ?? null);
        setAuthChecking(false);

        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          if (!nextSession) {
            router.replace("/admin");
          }
        });
        unsubscribe = () => subscription.unsubscribe();

        setLoading(true);
        setFetchError(null);
        const { data, error } = await supabase
          .from("teams")
          .select("*")
          .order("created_at", { ascending: false });

        if (cancelled) return;
        if (error) {
          setFetchError(error.message);
        } else {
          setTeams((data as TeamRecord[]) ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setFetchError(
            err instanceof Error
              ? err.message
              : "Failed to verify admin session."
          );
          setAuthChecking(false);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void initDashboard();

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [router]);

  const handleSignOut = async () => {
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.signOut();
    } finally {
      router.replace("/admin");
    }
  };

  const handleStatusChange = async (
    teamId: string,
    nextStatus: "shortlisted" | "rejected"
  ) => {
    setUpdatingId(teamId);
    setFetchError(null);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("teams")
        .update({ status: nextStatus })
        .eq("id", teamId);

      if (error) {
        setFetchError(error.message);
        return;
      }

      setTeams((prev) =>
        prev.map((team) =>
          team.id === teamId ? { ...team, status: nextStatus } : team
        )
      );
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "Failed to update team status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (authChecking) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-2xl glass-panel px-5 py-3 font-mono text-xs text-slate-500 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-[#00e5ff]" />
          Verifying admin session...
        </div>
      </div>
    );
  }

  const totalSubmissions = teams.length;
  const cyberShortlisted = teams.filter(
    (t) => t.domain === "cybersecurity" && t.status === "shortlisted"
  ).length;
  const aiShortlisted = teams.filter(
    (t) => t.domain === "agentic-ai" && t.status === "shortlisted"
  ).length;

  const filteredTeams =
    domainFilter === "all"
      ? teams
      : teams.filter((t) => t.domain === domainFilter);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// Organizer Console"}
          </span>
          <h1 className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Round 1 Evaluation Dashboard
          </h1>
          {adminEmail && (
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              Signed in as {adminEmail}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void loadTeams()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl glass-panel px-4 py-2.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 dark:hover:border-[#00e5ff]/50 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 font-mono text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Top Stats Bar */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl glass-panel-elevated glow-cyan p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Submissions
            </span>
            <Users className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
            {totalSubmissions}
          </div>
        </div>

        <div className="rounded-2xl glass-panel-elevated glow-cyan p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Cyber Shortlisted
            </span>
            <ShieldAlert className="h-4 w-4 text-cyan-600 dark:text-[#00e5ff]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-cyan-700 dark:text-[#00e5ff]">
            {cyberShortlisted}
            <span className="ml-1.5 text-sm font-medium text-slate-400">
              / 25
            </span>
          </div>
        </div>

        <div className="rounded-2xl glass-panel-elevated glow-purple p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              AI Shortlisted
            </span>
            <CheckCircle2 className="h-4 w-4 text-purple-600 dark:text-[#b100ff]" />
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-purple-700 dark:text-[#b100ff]">
            {aiShortlisted}
            <span className="ml-1.5 text-sm font-medium text-slate-400">
              / 25
            </span>
          </div>
        </div>
      </div>

      {/* Domain Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: "all", label: "All Teams" },
            { key: "cybersecurity", label: "Cybersecurity" },
            { key: "agentic-ai", label: "Agentic AI" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setDomainFilter(tab.key)}
            className={`rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
              domainFilter === tab.key
                ? "border-cyan-500/60 dark:border-[#00e5ff]/60 bg-cyan-500/15 dark:bg-[#00e5ff]/15 text-cyan-800 dark:text-[#00e5ff]"
                : "border-slate-200/80 dark:border-white/10 glass-panel text-slate-600 dark:text-slate-300 hover:border-cyan-500/35"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {fetchError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-5 py-4 font-mono text-xs text-rose-700 dark:text-rose-300"
        >
          Supabase Error: {fetchError}
        </div>
      )}

      {/* Teams List */}
      {loading && teams.length === 0 ? (
        <div className="flex items-center justify-center rounded-3xl glass-panel p-14 font-mono text-sm text-slate-500 dark:text-slate-400">
          <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-[#00e5ff]" />
          Loading submissions...
        </div>
      ) : filteredTeams.length === 0 ? (
        <div className="rounded-3xl glass-panel p-12 text-center font-mono text-sm text-slate-500 dark:text-slate-400">
          No team submissions found for this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTeams.map((team) => {
            const isCyber = team.domain === "cybersecurity";
            const status = (team.status || "pending").toLowerCase();
            const isUpdating = updatingId === team.id;

            const statusBadgeClass =
              status === "shortlisted"
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                : status === "rejected"
                ? "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-400"
                : "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300";

            const membersList = Array.isArray(team.members) ? team.members : [];

            return (
              <div
                key={team.id}
                className="rounded-2xl glass-panel-elevated p-5 sm:p-6 transition-all duration-200 hover:border-cyan-500/35 dark:hover:border-white/25"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  {/* Left: Team + Lead Info */}
                  <div className="space-y-2.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-mono text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                        {team.team_name}
                      </h2>

                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono text-xs font-semibold ${
                          isCyber
                            ? "border-cyan-500/40 dark:border-[#00e5ff]/40 bg-cyan-500/10 dark:bg-[#00e5ff]/10 text-cyan-800 dark:text-[#00e5ff]"
                            : "border-purple-500/40 dark:border-[#b100ff]/40 bg-purple-500/10 dark:bg-[#b100ff]/10 text-purple-800 dark:text-[#b100ff]"
                        }`}
                      >
                        {isCyber ? "Cybersecurity" : "Agentic AI"}
                      </span>

                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono text-xs font-semibold uppercase ${statusBadgeClass}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {team.college_name}
                      </span>
                      <span className="mx-2 text-slate-400">•</span>
                      <span>
                        Lead:{" "}
                        <span className="font-medium text-slate-800 dark:text-white">
                          {team.lead_name}
                        </span>
                      </span>
                      <span className="mx-2 text-slate-400">•</span>
                      <span className="font-mono text-xs">{team.lead_email}</span>
                      <span className="mx-2 text-slate-400">•</span>
                      <span className="font-mono text-xs">{team.lead_phone}</span>
                    </div>

                    {membersList.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {membersList.map((m, i) => (
                          <span
                            key={`${m.email}-${i}`}
                            className="rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-600 dark:text-slate-300"
                          >
                            {m.name} ({m.phone})
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Drive Links + Action Buttons */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={team.ppt_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 dark:border-[#00e5ff]/35 bg-cyan-500/10 dark:bg-[#00e5ff]/10 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-800 dark:text-[#00e5ff] hover:bg-cyan-500/20 transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        PPT Deck
                        <ExternalLink className="h-3 w-3" />
                      </a>

                      <a
                        href={team.video_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/35 dark:border-[#b100ff]/35 bg-purple-500/10 dark:bg-[#b100ff]/10 px-3.5 py-2 font-mono text-xs font-semibold text-purple-800 dark:text-[#b100ff] hover:bg-purple-500/20 transition-colors"
                      >
                        <Video className="h-3.5 w-3.5" />
                        Video Pitch
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isUpdating || status === "shortlisted"}
                        onClick={() =>
                          void handleStatusChange(team.id, "shortlisted")
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        {isUpdating ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                        Shortlist
                      </button>

                      <button
                        type="button"
                        disabled={isUpdating || status === "rejected"}
                        onClick={() =>
                          void handleStatusChange(team.id, "rejected")
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/25 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        {isUpdating ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
