"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  ExternalLink,
  Loader2,
  LogOut,
  Mail,
  PartyPopper,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase/client";
import { verifyAdminSession } from "@/app/actions/auth";
import { performFullAdminLogout } from "@/lib/admin/clientLogout";
import { sendStatusEmail } from "@/app/actions/sendStatusEmail";
import type { TeamMember } from "@/components/registration/types";

type TeamStatus = "pending" | "shortlisted" | "rejected";

interface TeamRecord {
  id: string;
  team_name: string;
  college_name: string;
  is_inhouse?: boolean | null;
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
  shortlist_id?: string | null;
  created_at: string;
}

const DOMAIN_QUOTA = 20;
const OUTSIDE_QUOTA = 18;
const INHOUSE_QUOTA = 2;

const RPC_WARNING_MESSAGES: Record<string, string> = {
  DOMAIN_FULL: "This domain has reached the 20-team limit.",
  OUTSIDE_FULL: "Outside college quota (18/18) is full for this domain.",
  INHOUSE_FULL: "In-house Yenepoya quota (2/2) is full for this domain.",
  TEAM_ALREADY_PROCESSED: "This team has already been shortlisted or rejected.",
};

function isTeamInHouse(team: TeamRecord): boolean {
  if (typeof team.is_inhouse === "boolean") {
    return team.is_inhouse;
  }
  return (team.college_name || "").toLowerCase().includes("yenepoya");
}

interface ShortlistRpcRow {
  shortlist_id?: string | null;
  domain?: string | null;
  team_name?: string | null;
  lead_email?: string | null;
  lead_name?: string | null;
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

const TEAM_SELECT_COLUMNS =
  "id, team_name, college_name, is_inhouse, state, district, domain, lead_name, lead_email, lead_phone, members, ppt_link, video_link, status, shortlist_id, created_at";
const TEAMS_QUERY_LIMIT = 500;

function getSafeHttpUrl(raw: string): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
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
        .select(TEAM_SELECT_COLUMNS)
        .order("created_at", { ascending: false })
        .limit(TEAMS_QUERY_LIMIT);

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
        const { authorized, email } = await verifyAdminSession();

        if (cancelled) return;

        if (!authorized) {
          await performFullAdminLogout();
          router.replace("/admin");
          return;
        }

        const supabase = getSupabaseClient();
        setAdminEmail(email);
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
          .select(TEAM_SELECT_COLUMNS)
          .order("created_at", { ascending: false })
          .limit(TEAMS_QUERY_LIMIT);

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
      await performFullAdminLogout();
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
      let assignedShortlistId: string | null =
        targetTeam?.shortlist_id?.trim().toUpperCase() ?? null;
      let resolvedLeadEmail = targetTeam?.lead_email ?? "";
      let resolvedTeamName = targetTeam?.team_name ?? "";
      let resolvedDomain = targetTeam?.domain ?? "";

      const rpcName =
        nextStatus === "shortlisted" ? "shortlist_team" : "reject_team";
      const { data: rpcData, error } = await supabase.rpc(rpcName, {
        p_team_id: teamId,
      });

      if (error) {
        const msg = error.message || "";
        const matchedCode = Object.keys(RPC_WARNING_MESSAGES).find((code) =>
          msg.includes(code)
        );
        if (matchedCode) {
          await fetchTeams();
          setEmailNotice({
            type: "warning",
            message: RPC_WARNING_MESSAGES[matchedCode],
          });
          return;
        }
        setFetchError(error.message);
        return;
      }

      if (nextStatus === "shortlisted") {
        const rpcRow = Array.isArray(rpcData)
          ? (rpcData[0] as ShortlistRpcRow | undefined)
          : (rpcData as ShortlistRpcRow | null | undefined);

        assignedShortlistId =
          (rpcRow?.shortlist_id ?? assignedShortlistId)?.trim().toUpperCase() ||
          null;
        resolvedLeadEmail = rpcRow?.lead_email || resolvedLeadEmail;
        resolvedTeamName = rpcRow?.team_name || resolvedTeamName;
        resolvedDomain = rpcRow?.domain || resolvedDomain;
      }

      const updatedTeams = teams.map((team) =>
        team.id === teamId
          ? {
              ...team,
              status: nextStatus,
              shortlist_id:
                nextStatus === "shortlisted"
                  ? assignedShortlistId
                  : team.shortlist_id,
            }
          : team
      );
      setTeams(updatedTeams);

      // Re-fetch from Supabase so all coordinators see sequential shortlist IDs immediately
      const { data: refreshedData, error: refreshError } = await supabase
        .from("teams")
        .select(TEAM_SELECT_COLUMNS)
        .order("created_at", { ascending: false })
        .limit(TEAMS_QUERY_LIMIT);

      const latestTeams =
        !refreshError && refreshedData
          ? (refreshedData as TeamRecord[])
          : updatedTeams;
      if (!refreshError && refreshedData) {
        setTeams(latestTeams);
      }

      if (nextStatus === "shortlisted" && resolvedDomain) {
        const domainShortlistedCount = latestTeams.filter(
          (t) =>
            t.domain === resolvedDomain &&
            (t.status || "").toLowerCase() === "shortlisted"
        ).length;

        if (domainShortlistedCount === DOMAIN_QUOTA) {
          setDomainFullNotice(
            resolvedDomain === "cybersecurity"
              ? "Cybersecurity & Blockchain"
              : "Agentic AI"
          );
        }
      }

      if (resolvedLeadEmail && resolvedTeamName) {
        try {
          console.log("Attempting to send email to:", resolvedLeadEmail);
          const emailRes = await sendStatusEmail({
            teamId,
            status: nextStatus,
          });

          if (emailRes.success) {
            setEmailNotice({
              type: "success",
              message: `Status updated${
                nextStatus === "shortlisted" && assignedShortlistId
                  ? ` (${assignedShortlistId.toUpperCase()})`
                  : ""
              } and notification email sent to ${resolvedLeadEmail}.`,
            });
          } else {
            console.error("Status email failed:", emailRes.error);
            setEmailNotice({
              type: "warning",
              message: "Status updated, but email could not be sent.",
            });
          }
        } catch (emailErr) {
          console.error("Status email error:", emailErr);
          setEmailNotice({
            type: "warning",
            message: "Status updated, but email could not be sent.",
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
      `Exported: ${new Date().toLocaleString("en-IN")} | Total Shortlisted: ${shortlistedTeams.length}/40 (Cybersecurity & Blockchain: ${cyberCount}/${DOMAIN_QUOTA}, Agentic AI: ${aiCount}/${DOMAIN_QUOTA})`,
      14,
      23
    );

    autoTable(doc, {
      startY: 28,
      head: [
        [
          "Team ID",
          "Domain",
          "Team Name",
          "College",
          "Lead Name",
          "Lead Email",
          "Lead Phone",
        ],
      ],
      body: shortlistedTeams.map((team) => [
        team.shortlist_id?.toUpperCase() || "—",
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
        fillColor: [15, 23, 42],
        textColor: [248, 250, 252],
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
        <div className="inline-flex items-center gap-2.5 rounded-full spatial-window px-5 py-3 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-slate-700 dark:text-slate-200" />
          Verifying admin session...
        </div>
      </div>
    );
  }

  const totalSubmissions = teams.length;
  const cyberShortlistedList = teams.filter(
    (t) =>
      t.domain === "cybersecurity" &&
      (t.status || "").toLowerCase() === "shortlisted"
  );
  const aiShortlistedList = teams.filter(
    (t) =>
      t.domain === "agentic-ai" &&
      (t.status || "").toLowerCase() === "shortlisted"
  );
  const cyberShortlisted = cyberShortlistedList.length;
  const aiShortlisted = aiShortlistedList.length;
  const cyberInHouse = cyberShortlistedList.filter(isTeamInHouse).length;
  const cyberOutside = cyberShortlisted - cyberInHouse;
  const aiInHouse = aiShortlistedList.filter(isTeamInHouse).length;
  const aiOutside = aiShortlisted - aiInHouse;
  const pendingCount = teams.filter(
    (t) => (t.status || "pending").toLowerCase() === "pending"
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
      team.lead_name.toLowerCase().includes(normalizedQuery) ||
      (team.shortlist_id ?? "").toLowerCase().includes(normalizedQuery);

    return matchesDomain && matchesStatus && matchesQuery;
  });

  const cyberQuotaPct = Math.min(
    100,
    Math.round((cyberShortlisted / DOMAIN_QUOTA) * 100)
  );
  const aiQuotaPct = Math.min(
    100,
    Math.round((aiShortlisted / DOMAIN_QUOTA) * 100)
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Spatial Header Window */}
      <div className="rounded-[32px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full spatial-card px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Organizer Console — Round 1 Screening
            </span>
            <h1 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
              Round 1 Evaluation Dashboard
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
              Showing all registered teams with no cap. The 20-team-per-domain
              limit ({OUTSIDE_QUOTA} Outside + {INHOUSE_QUOTA} In-House) applies
              when shortlisted teams advance to Round 2.
              {adminEmail ? (
                <span className="ml-1.5 font-medium text-slate-700 dark:text-slate-200">
                  Signed in as {adminEmail}
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold text-white dark:text-[#06070B] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_24px_-6px_rgba(56,189,248,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_28px_-6px_rgba(6,182,212,0.4),0_0_20px_-6px_rgba(168,85,247,0.35)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export Shortlisted to PDF
            </button>
            <button
              type="button"
              onClick={() => void fetchTeams()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full spatial-card spatial-card-hover px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Top Metric Widgets */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[22px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                Total Submissions
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/5 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                <Users className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <div className="font-heading text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {totalSubmissions}
              </div>
              <span className="rounded-full bg-slate-900/5 dark:bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                {pendingCount} pending
              </span>
            </div>
            {/* Subtle sparkline visual */}
            <div className="mt-4 flex h-2 items-end gap-1" aria-hidden="true">
              {[35, 55, 42, 70, 60, 88, 76, 100].map((height, idx) => (
                <span
                  key={idx}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-full bg-slate-400/40 dark:bg-white/20"
                />
              ))}
            </div>
          </div>

          <div className="rounded-[22px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                Cyber &amp; Blockchain Shortlisted
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan-500/20 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                <ShieldCheck className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <div className="font-heading text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {cyberShortlisted}
                <span className="ml-1 text-base font-normal text-slate-400 dark:text-slate-500">
                  / {DOMAIN_QUOTA}
                </span>
              </div>
              <span className="text-[11px] font-medium text-cyan-700 dark:text-cyan-300 tabular-nums">
                {cyberQuotaPct}% quota
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] tabular-nums">
              Outside: {cyberOutside}/{OUTSIDE_QUOTA} • In-House: {cyberInHouse}/{INHOUSE_QUOTA}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                style={{ width: `${cyberQuotaPct}%` }}
                className="h-full rounded-full bg-cyan-500/80 dark:bg-cyan-400/85 transition-all duration-500"
              />
            </div>
          </div>

          <div className="rounded-[22px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow hover:-translate-y-0.5 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                AI Shortlisted
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-purple-500/20 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300">
                <Cpu className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <div className="font-heading text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                {aiShortlisted}
                <span className="ml-1 text-base font-normal text-slate-400 dark:text-slate-500">
                  / {DOMAIN_QUOTA}
                </span>
              </div>
              <span className="text-[11px] font-medium text-purple-700 dark:text-purple-300 tabular-nums">
                {aiQuotaPct}% quota
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] tabular-nums">
              Outside: {aiOutside}/{OUTSIDE_QUOTA} • In-House: {aiInHouse}/{INHOUSE_QUOTA}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                style={{ width: `${aiQuotaPct}%` }}
                className="h-full rounded-full bg-purple-500/80 dark:bg-purple-400/85 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 20-Team Limit Notification Modal */}
      {domainFullNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-full-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-md"
        >
          <div className="relative w-full max-w-lg rounded-[32px] spatial-window dark:bg-[#0a0b10]/90 backdrop-blur-xl neon-border-glow p-7 sm:p-9 text-center">
            <button
              type="button"
              onClick={() => setDomainFullNotice(null)}
              aria-label="Close notification"
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full spatial-card text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[20px] border border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
              <PartyPopper className="h-7 w-7" />
            </div>

            <h2
              id="domain-full-title"
              className="font-heading text-xl font-semibold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl"
            >
              Domain Quota Reached ({DOMAIN_QUOTA}/{DOMAIN_QUOTA})
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
              🎉 Domain Full! You have successfully shortlisted {DOMAIN_QUOTA}{" "}
              teams for{" "}
              <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                {domainFullNotice}
              </span>
              . Please export the PDF and send out the Round 2 invites.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  handleExportPdf();
                  setDomainFullNotice(null);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-[#F8FAFC] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Export Shortlisted to PDF
              </button>
              <button
                type="button"
                onClick={() => setDomainFullNotice(null)}
                className="inline-flex items-center justify-center rounded-full spatial-card spatial-card-hover px-6 py-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Continue Reviewing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Glass Search & Segmented Pill Toolbar */}
      <div className="rounded-[28px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative flex-1 xl:max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by team name, college, or lead..."
              className="w-full rounded-full spatial-input py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Domain Segmented Pill Group */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full spatial-card p-1">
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    domainFilter === tab.key
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Status Segmented Pill Group */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full spatial-card p-1">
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    statusFilter === tab.key
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {fetchError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-500/35 bg-rose-500/10 px-5 py-3.5 text-xs font-medium text-rose-700 dark:text-rose-300"
        >
          Supabase Error: {fetchError}
        </div>
      )}

      {emailNotice && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-xs font-medium ${
            emailNotice.type === "success"
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-300"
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
        <div className="px-1 text-xs font-medium text-slate-500 dark:text-[#94A3B8] tabular-nums">
          Displaying {filteredTeams.length} of {teams.length} team
          {teams.length === 1 ? "" : "s"}
        </div>
      )}

      {/* Detailed Layered Spatial Team Cards */}
      {loading && teams.length === 0 ? (
        <div className="flex items-center justify-center rounded-[28px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-14 text-sm font-medium text-slate-500 dark:text-[#94A3B8]">
          <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-slate-700 dark:text-slate-200" />
          Loading all team submissions...
        </div>
      ) : filteredTeams.length === 0 ? (
        <div className="rounded-[28px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-12 text-center text-sm text-slate-500 dark:text-[#94A3B8]">
          No team submissions match your current search or filter.
        </div>
      ) : (
        <div className="grid gap-5">
          {filteredTeams.map((team) => {
            const isCyber = team.domain === "cybersecurity";
            const status = (team.status || "pending").toLowerCase();
            const isUpdating = updatingId === team.id;
            const membersList = parseMembers(team.members);

            const statusBadgeClass =
              status === "shortlisted"
                ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : status === "rejected"
                ? "border-rose-500/35 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                : "border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300";

            return (
              <article
                key={team.id}
                className="rounded-[28px] spatial-window dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-border-glow p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* Card Header */}
                <div className="flex flex-col gap-3 border-b border-slate-200/75 dark:border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-heading text-xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                        {team.team_name}
                      </h2>
                      {status === "shortlisted" && team.shortlist_id && (
                        <span className="inline-flex items-center rounded-full border border-cyan-500/45 dark:border-[#00e5ff]/45 bg-cyan-500/15 px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wide text-cyan-800 dark:text-[#00e5ff] shadow-[0_0_16px_-4px_rgba(0,229,255,0.45)]">
                          {team.shortlist_id.toUpperCase()}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium ${
                          isCyber
                            ? "border-cyan-500/25 dark:border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                            : "border-purple-500/25 dark:border-purple-400/20 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                        }`}
                      >
                        {isCyber ? (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Cpu className="h-3.5 w-3.5" />
                        )}
                        {isCyber ? "Cybersecurity & Blockchain" : "Agentic AI"}
                      </span>
                      {isTeamInHouse(team) ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          In-House
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-300/60 dark:border-white/15 bg-slate-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          Outside
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                        <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
                        {team.college_name}
                        {(team.district || team.state) && (
                          <span className="text-xs font-normal text-slate-500 dark:text-[#94A3B8]">
                            ({[team.district, team.state].filter(Boolean).join(", ")})
                          </span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#94A3B8] tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {formatTimestamp(team.created_at)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold capitalize ${statusBadgeClass}`}
                  >
                    {status === "shortlisted"
                      ? "Shortlisted"
                      : status === "rejected"
                      ? "Rejected"
                      : "Pending"}
                  </span>
                </div>

                {/* Card Body: Nested Glass Lead Info & Members */}
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {/* Lead Info */}
                  <div className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                      <UserCheck className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                      <span>Team Lead</span>
                    </div>
                    <div className="font-heading text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {team.lead_name}
                    </div>
                    <div className="flex flex-col gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <a
                        href={`mailto:${team.lead_email}`}
                        className="inline-flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors break-all"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{team.lead_email}</span>
                      </a>
                      <a
                        href={`tel:${team.lead_phone}`}
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-900/5 dark:bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors tabular-nums"
                      >
                        <Phone className="h-3 w-3 shrink-0 text-slate-400" />
                        <span>{team.lead_phone}</span>
                      </a>
                    </div>
                  </div>

                  {/* Members List */}
                  <div className="rounded-[20px] spatial-card dark:bg-[#0a0b10]/80 backdrop-blur-xl neon-hover-glow p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                      <Users className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                      <span>Team Members ({membersList.length})</span>
                    </div>

                    {membersList.length === 0 ? (
                      <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                        No additional members listed.
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {membersList.map((member, idx) => (
                          <li
                            key={`${member.name}-${member.phone}-${idx}`}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/70 dark:border-white/[0.08] bg-white/55 dark:bg-white/[0.04] px-3.5 py-2 text-xs sm:text-sm"
                          >
                            <span className="font-medium text-slate-800 dark:text-slate-100">
                              <span className="mr-2 text-xs font-normal text-slate-400">
                                Member {idx + 2}:
                              </span>
                              {member.name || "Unnamed"}
                            </span>
                            <span className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                              {member.phone || "No phone"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Card Footer: Tactile Pill Links + Mutually Exclusive Actions */}
                <div className="mt-5 flex flex-col gap-4 border-t border-slate-200/75 dark:border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {/* PPT & Video Glass Pill Buttons */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {(() => {
                      const safePptUrl = getSafeHttpUrl(team.ppt_link);
                      return safePptUrl ? (
                        <a
                          href={safePptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full spatial-card spatial-card-hover px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-[#F8FAFC]"
                        >
                          <span>📄 View PPT</span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex items-center gap-2 rounded-full spatial-card px-4 py-2 text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-500 opacity-60 cursor-not-allowed"
                        >
                          <span>📄 Invalid PPT Link</span>
                        </span>
                      );
                    })()}

                    {(() => {
                      const safeVideoUrl = getSafeHttpUrl(team.video_link);
                      return safeVideoUrl ? (
                        <a
                          href={safeVideoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full spatial-card spatial-card-hover px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-[#F8FAFC]"
                        >
                          <span>🎥 View Video</span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex items-center gap-2 rounded-full spatial-card px-4 py-2 text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-500 opacity-60 cursor-not-allowed"
                        >
                          <span>🎥 Invalid Video Link</span>
                        </span>
                      );
                    })()}
                  </div>

                  {/* Shortlist / Reject Actions (Mutually Exclusive) */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={isUpdating || status !== "pending"}
                      onClick={() =>
                        void handleStatusChange(team.id, "shortlisted")
                      }
                      className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full border px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                        status === "shortlisted"
                          ? "border-emerald-400/60 bg-emerald-500/25 text-emerald-700 dark:text-emerald-200 ring-2 ring-emerald-400/35 cursor-default"
                          : status === "rejected"
                          ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300 opacity-30 cursor-not-allowed"
                          : "border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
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
                      className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full border px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                        status === "rejected"
                          ? "border-rose-400/60 bg-rose-500/25 text-rose-700 dark:text-rose-200 ring-2 ring-rose-400/35 cursor-default"
                          : status === "shortlisted"
                          ? "border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300 opacity-30 cursor-not-allowed"
                          : "border-rose-500/35 bg-rose-500/15 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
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
