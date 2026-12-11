"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Building2,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Loader2,
  LogOut,
  Mail,
  PartyPopper,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";
import { sendStatusEmail } from "@/app/actions/sendStatusEmail";
import type { TeamMember } from "@/components/registration/types";

type TeamStatus = "pending" | "shortlisted" | "rejected";

interface TeamRecord {
  id: string;
  team_name: string;
  college_name: string;
  state?: string | null;
  district?: string | null;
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
  const [domainFullNotice, setDomainFullNotice] = useState<string | null>(null);
  const [emailNotice, setEmailNotice] = useState<{
    type: "success" | "warning";
    message: string;
  } | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<
    "all" | "cybersecurity" | "agentic-ai"
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "shortlisted" | "rejected"
  >("all");

  const fetchTeams = useCallback(async () => {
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
    const targetTeam = teams.find((t) => t.id === teamId);
    setUpdatingId(teamId);
    setFetchError(null);
    setEmailNotice(null);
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

      const updatedTeams = teams.map((team) =>
        team.id === teamId ? { ...team, status: nextStatus } : team
      );
      setTeams(updatedTeams);

      if (nextStatus === "shortlisted" && targetTeam) {
        const domainShortlistedCount = updatedTeams.filter(
          (t) =>
            t.domain === targetTeam.domain &&
            (t.status || "").toLowerCase() === "shortlisted"
        ).length;

        if (domainShortlistedCount === 25) {
          setDomainFullNotice(
            targetTeam.domain === "cybersecurity"
              ? "Cybersecurity & Blockchain"
              : "Agentic AI"
          );
        }
      }

      if (targetTeam) {
        try {
          console.log("Attempting to send email to:", targetTeam.lead_email);
          const emailRes = await sendStatusEmail({
            leadEmail: targetTeam.lead_email,
            teamName: targetTeam.team_name,
            status: nextStatus,
          });

          if (emailRes.success) {
            setEmailNotice({
              type: "success",
              message: `Status updated and notification email sent to ${targetTeam.lead_email}.`,
            });
          } else {
            setEmailNotice({
              type: "warning",
              message: `Status updated, but email could not be sent: ${
                emailRes.error ?? "Unknown error"
              }`,
            });
          }
        } catch {
          setEmailNotice({
            type: "warning",
            message:
              "Status updated, but the notification email failed to send.",
          });
        }
      }
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "Failed to update team status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportPdf = () => {
    const shortlistedTeams = teams.filter(
      (t) => (t.status || "").toLowerCase() === "shortlisted"
    );

    if (shortlistedTeams.length === 0) {
      window.alert("No teams shortlisted yet.");
      return;
    }

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const cyberCount = shortlistedTeams.filter(
      (t) => t.domain === "cybersecurity"
    ).length;
    const aiCount = shortlistedTeams.filter(
      (t) => t.domain === "agentic-ai"
    ).length;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text("SYNTRIX 2027 - Round 1 Shortlisted Teams", 14, 16);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `Exported: ${new Date().toLocaleString("en-IN")} | Total Shortlisted: ${shortlistedTeams.length} (Cybersecurity & Blockchain: ${cyberCount}, Agentic AI: ${aiCount})`,
      14,
      23
    );

    autoTable(doc, {
      startY: 28,
      head: [
        [
          "Domain",
          "Team Name",
          "College",
          "Lead Name",
          "Lead Email",
          "Lead Phone",
        ],
      ],
      body: shortlistedTeams.map((team) => [
        team.domain === "cybersecurity"
          ? "Cybersecurity & Blockchain"
          : "Agentic AI",
        team.team_name,
        team.college_name,
        team.lead_name,
        team.lead_email,
        team.lead_phone,
      ]),
      styles: {
        fontSize: 9,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [10, 11, 16],
        textColor: [0, 229, 255],
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [244, 247, 251],
      },
    });

    doc.save("syntrix-2027-shortlisted-teams.pdf");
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
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-4 py-2.5 font-mono text-xs font-bold text-white shadow-[0_0_22px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Export Shortlisted to PDF
          </button>
          <button
            type="button"
            onClick={() => void fetchTeams()}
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

      {/* 25-Team Limit Notification Modal */}
      {domainFullNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-full-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-r from-[#00e5ff] via-[#6e6bff] to-[#b100ff] p-[1.5px] shadow-[0_0_50px_-8px_rgba(0,229,255,0.6)]">
            <div className="relative rounded-[22px] bg-white dark:bg-[#0d1018] p-7 sm:p-8 text-center">
              <button
                type="button"
                onClick={() => setDomainFullNotice(null)}
                aria-label="Close notification"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-900/5 dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <PartyPopper className="h-7 w-7" />
              </div>

              <h2
                id="domain-full-title"
                className="font-mono text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl"
              >
                Domain Quota Reached (25/25)
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                🎉 Domain Full! You have successfully shortlisted 25 teams for{" "}
                <span className="font-mono font-bold text-cyan-700 dark:text-[#00e5ff]">
                  {domainFullNotice}
                </span>
                . Please export the PDF and send out the Round 2 invites.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => {
                    handleExportPdf();
                    setDomainFullNotice(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00e5ff] to-[#b100ff] px-5 py-2.5 font-mono text-xs sm:text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Export Shortlisted to PDF
                </button>
                <button
                  type="button"
                  onClick={() => setDomainFullNotice(null)}
                  className="inline-flex items-center justify-center rounded-xl glass-panel px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Continue Reviewing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
              Cyber &amp; Blockchain Shortlisted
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
              { key: "cybersecurity", label: "Cyber & Blockchain" },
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

      {emailNotice && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 font-mono text-xs ${
            emailNotice.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"
          }`}
        >
          <span>{emailNotice.message}</span>
          <button
            type="button"
            onClick={() => setEmailNotice(null)}
            aria-label="Dismiss notification"
            className="shrink-0 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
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
                        {isCyber ? "Cybersecurity & Blockchain" : "Agentic AI"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-100">
                        <Building2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00e5ff]" />
                        {team.college_name}
                        {(team.district || team.state) && (
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            ({[team.district, team.state].filter(Boolean).join(", ")})
                          </span>
                        )}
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

                  {/* Shortlist / Reject Actions (Mutually Exclusive) */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={isUpdating || status !== "pending"}
                      onClick={() =>
                        void handleStatusChange(team.id, "shortlisted")
                      }
                      className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border px-5 py-2.5 font-mono text-xs sm:text-sm font-bold transition-colors ${
                        status === "shortlisted"
                          ? "border-emerald-400 bg-emerald-500/30 text-emerald-700 dark:text-emerald-200 ring-2 ring-emerald-400/50 cursor-default"
                          : status === "rejected"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 opacity-30 cursor-not-allowed"
                          : "border-emerald-500/50 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/30 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      }`}
                    >
                      {isUpdating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4" />
                      )}
                      {status === "shortlisted" ? "Shortlisted" : "Shortlist"}
                    </button>

                    <button
                      type="button"
                      disabled={isUpdating || status !== "pending"}
                      onClick={() =>
                        void handleStatusChange(team.id, "rejected")
                      }
                      className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border px-5 py-2.5 font-mono text-xs sm:text-sm font-bold transition-colors ${
                        status === "rejected"
                          ? "border-rose-400 bg-rose-500/30 text-rose-700 dark:text-rose-200 ring-2 ring-rose-400/50 cursor-default"
                          : status === "shortlisted"
                          ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 opacity-30 cursor-not-allowed"
                          : "border-rose-500/50 bg-rose-500/20 text-rose-700 dark:text-rose-300 hover:bg-rose-500/30 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                      }`}
                    >
                      {isUpdating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      {status === "rejected" ? "Rejected" : "Reject"}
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
