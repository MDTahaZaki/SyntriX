"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  UserCheck,
  Users,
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
  members: unknown;
  ppt_link: string;
  video_link: string;
  status: TeamStatus | string;
  created_at: string;
}

function parseMembers(raw: unknown): TeamMember[] {
  let list: unknown = raw;
  if (typeof raw === "string") {
    try {
      list = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(list)) return [];

  return list
    .filter(
      (item): item is Record<string, unknown> =>
        typeof item === "object" && item !== null
    )
    .map((item) => ({
      name: typeof item.name === "string" ? item.name.trim() : "",
      email: typeof item.email === "string" ? item.email.trim() : "",
      phone: typeof item.phone === "string" ? item.phone.trim() : "",
    }))
    .filter((m) => m.name !== "" || m.phone !== "" || m.email !== "");
}

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export function AdminDashboard() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const [teams, setTeams] = useState<TeamRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<
    "all" | "cybersecurity" | "agentic-ai"
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "shortlisted" | "rejected"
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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTeams = teams.filter((team) => {
    const matchesDomain =
      domainFilter === "all" || team.domain === domainFilter;
    const teamStatus = (team.status || "pending").toLowerCase();
    const matchesStatus =
      statusFilter === "all" || teamStatus === statusFilter;
    const matchesQuery =
      normalizedQuery === "" ||
      team.team_name.toLowerCase().includes(normalizedQuery) ||
      team.college_name.toLowerCase().includes(normalizedQuery) ||
      team.lead_name.toLowerCase().includes(normalizedQuery);

    return matchesDomain && matchesStatus && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-[#00e5ff]">
            {"// Organizer Console — Round 1 Screening"}
          </span>
          <h1 className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            Round 1 Evaluation Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Showing all registered teams with no cap. The 25-team-per-domain
            limit applies when shortlisted teams advance to Round 2.
            {adminEmail ? ` • Signed in as ${adminEmail}` : ""}
          </p>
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
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4 rounded-2xl glass-panel p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by team name, college, or lead..."
            className="w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/80 dark:bg-[#0a0b10]/80 py-2.5 pl-10 pr-4 font-mono text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 dark:focus:border-[#00e5ff] focus:outline-none focus:ring-1 focus:ring-cyan-500/40 dark:focus:ring-[#00e5ff]/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { key: "all", label: "All Domains" },
              { key: "cybersecurity", label: "Cybersecurity" },
              { key: "agentic-ai", label: "Agentic AI" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setDomainFilter(tab.key)}
              className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                domainFilter === tab.key
                  ? "border-cyan-500/60 dark:border-[#00e5ff]/60 bg-cyan-500/15 dark:bg-[#00e5ff]/15 text-cyan-800 dark:text-[#00e5ff]"
                  : "border-slate-200/80 dark:border-white/10 glass-panel text-slate-600 dark:text-slate-300 hover:border-cyan-500/35"
              }`}
            >
              {tab.label}
            </button>
          ))}

          <span
            aria-hidden="true"
            className="mx-1 hidden h-5 w-px bg-slate-300 dark:bg-white/15 sm:inline-block"
          />

          {(
            [
              { key: "all", label: "All Status" },
              { key: "pending", label: "Pending" },
              { key: "shortlisted", label: "Shortlisted" },
              { key: "rejected", label: "Rejected" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === tab.key
                  ? "border-purple-500/60 dark:border-[#b100ff]/60 bg-purple-500/15 dark:bg-[#b100ff]/15 text-purple-800 dark:text-[#b100ff]"
                  : "border-slate-200/80 dark:border-white/10 glass-panel text-slate-600 dark:text-slate-300 hover:border-purple-500/35"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {fetchError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-5 py-4 font-mono text-xs text-rose-700 dark:text-rose-300"
        >
          Supabase Error: {fetchError}
        </div>
      )}

      {/* Results Count */}
      {!loading && teams.length > 0 && (
        <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Displaying {filteredTeams.length} of {teams.length} team
          {teams.length === 1 ? "" : "s"}
        </div>
      )}

      {/* Detailed Team Cards */}
      {loading && teams.length === 0 ? (
        <div className="flex items-center justify-center rounded-3xl glass-panel p-14 font-mono text-sm text-slate-500 dark:text-slate-400">
          <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-[#00e5ff]" />
          Loading all team submissions...
        </div>
      ) : filteredTeams.length === 0 ? (
        <div className="rounded-3xl glass-panel p-12 text-center font-mono text-sm text-slate-500 dark:text-slate-400">
          No team submissions match your current search or filter.
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredTeams.map((team) => {
            const isCyber = team.domain === "cybersecurity";
            const status = (team.status || "pending").toLowerCase();
            const isUpdating = updatingId === team.id;
            const membersList = parseMembers(team.members);

            const statusBadgeClass =
              status === "shortlisted"
                ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                : status === "rejected"
                ? "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-400"
                : "border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300";

            return (
              <article
                key={team.id}
                className={`rounded-3xl glass-panel-elevated p-6 sm:p-7 transition-all duration-200 ${
                  isCyber
                    ? "border-cyan-500/20 hover:border-cyan-500/45 dark:hover:border-[#00e5ff]/45"
                    : "border-purple-500/20 hover:border-purple-500/45 dark:hover:border-[#b100ff]/45"
                }`}
              >
                {/* Card Header */}
                <div className="flex flex-col gap-3 border-b border-slate-200/80 dark:border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-mono text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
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
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-100">
                        <Building2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                        {team.college_name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {formatTimestamp(team.created_at)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider ${statusBadgeClass}`}
                  >
                    {status === "shortlisted"
                      ? "Shortlisted"
                      : status === "rejected"
                      ? "Rejected"
                      : "Pending"}
                  </span>
                </div>

                {/* Card Body: Lead Info + Members List */}
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {/* Lead Info */}
                  <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.025] dark:bg-white/[0.025] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-[#00e5ff]">
                      <UserCheck className="h-4 w-4" />
                      <span>Team Lead</span>
                    </div>
                    <div className="font-mono text-base font-bold text-slate-900 dark:text-white">
                      {team.lead_name}
                    </div>
                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <a
                        href={`mailto:${team.lead_email}`}
                        className="inline-flex items-center gap-2 font-mono hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors break-all"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{team.lead_email}</span>
                      </a>
                      <a
                        href={`tel:${team.lead_phone}`}
                        className="inline-flex items-center gap-2 font-mono hover:text-cyan-700 dark:hover:text-[#00e5ff] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{team.lead_phone}</span>
                      </a>
                    </div>
                  </div>

                  {/* Members List */}
                  <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-900/[0.025] dark:bg-white/[0.025] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-purple-700 dark:text-[#b100ff]">
                      <Users className="h-4 w-4" />
                      <span>Team Members ({membersList.length})</span>
                    </div>

                    {membersList.length === 0 ? (
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        No additional members listed.
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {membersList.map((member, idx) => (
                          <li
                            key={`${member.name}-${member.phone}-${idx}`}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/70 dark:border-white/[0.08] bg-white/60 dark:bg-[#0a0b10]/50 px-3 py-2 text-xs sm:text-sm"
                          >
                            <span className="font-medium text-slate-800 dark:text-slate-100">
                              <span className="mr-2 font-mono text-xs text-slate-400">
                                Member {idx + 2}:
                              </span>
                              {member.name || "Unnamed"}
                            </span>
                            <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                              {member.phone || "No phone"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Card Footer: Submission Links + Coordinator Actions */}
                <div className="mt-5 flex flex-col gap-4 border-t border-slate-200/80 dark:border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {/* Prominent PPT & Video Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={team.ppt_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/45 dark:border-[#00e5ff]/45 bg-cyan-500/15 dark:bg-[#00e5ff]/15 px-4 py-2.5 font-mono text-xs sm:text-sm font-bold text-cyan-800 dark:text-[#00e5ff] shadow-[0_0_18px_-6px_rgba(0,229,255,0.45)] hover:bg-cyan-500/25 transition-colors"
                    >
                      <span>📄 View PPT</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={team.video_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-500/45 dark:border-[#b100ff]/45 bg-purple-500/15 dark:bg-[#b100ff]/15 px-4 py-2.5 font-mono text-xs sm:text-sm font-bold text-purple-800 dark:text-[#b100ff] shadow-[0_0_18px_-6px_rgba(177,0,255,0.45)] hover:bg-purple-500/25 transition-colors"
                    >
                      <span>🎥 View Video</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Shortlist / Reject Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={isUpdating || status === "shortlisted"}
                      onClick={() =>
                        void handleStatusChange(team.id, "shortlisted")
                      }
                      className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/20 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/30 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      {isUpdating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4" />
                      )}
                      Shortlist
                    </button>

                    <button
                      type="button"
                      disabled={isUpdating || status === "rejected"}
                      onClick={() =>
                        void handleStatusChange(team.id, "rejected")
                      }
                      className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-rose-500/50 bg-rose-500/20 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/30 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      {isUpdating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      Reject
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
