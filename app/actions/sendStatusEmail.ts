"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isAllowedAdminEmail } from "@/lib/admin/allowlist";

export interface SendStatusEmailParams {
  teamId: string;
  status: "shortlisted" | "rejected";
}

export interface SendStatusEmailResult {
  success: boolean;
  error?: string;
}

interface TeamEmailRow {
  team_name: string | null;
  lead_email: string | null;
  shortlist_id: string | null;
  status: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendStatusEmail({
  teamId,
  status,
}: SendStatusEmailParams): Promise<SendStatusEmailResult> {
  try {
    if (
      typeof teamId !== "string" ||
      teamId.trim() === "" ||
      (status !== "shortlisted" && status !== "rejected")
    ) {
      return {
        success: false,
        error: "Invalid request parameters.",
      };
    }

    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || !isAllowedAdminEmail(user.email)) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const { data: teamData, error: teamError } = await supabase
      .from("teams")
      .select("team_name, lead_email, shortlist_id, status")
      .eq("id", teamId.trim())
      .single();

    if (teamError || !teamData) {
      return {
        success: false,
        error: "Team record not found.",
      };
    }

    const team = teamData as TeamEmailRow;
    const teamName = team.team_name?.trim() || "";
    const leadEmail = team.lead_email?.trim() || "";
    const dbStatus = (team.status || "").trim().toLowerCase();

    if (!teamName || !leadEmail) {
      return {
        success: false,
        error: "Team record is missing required contact details.",
      };
    }

    if (dbStatus !== status) {
      return {
        success: false,
        error: "Team status in database does not match requested notification.",
      };
    }

    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      console.error("BREVO_API_KEY is not configured on the server.");
      return {
        success: false,
        error: "BREVO_API_KEY is not configured on the server.",
      };
    }

    const isShortlisted = status === "shortlisted";
    const safeTeamName = escapeHtml(teamName);
    const trimmedShortlistId = isShortlisted
      ? team.shortlist_id?.trim().toUpperCase() || ""
      : "";
    const safeShortlistId = trimmedShortlistId
      ? escapeHtml(trimmedShortlistId)
      : "";

    const subject = isShortlisted
      ? "🎉 You are shortlisted for SYNTRIX 2027!"
      : "Update regarding your SYNTRIX 2027 Application";

    const text = isShortlisted
      ? [
          `Dear Team ${teamName},`,
          "",
          "Congratulations!",
          ...(trimmedShortlistId
            ? ["", `Your Official Team ID: ${trimmedShortlistId}`]
            : []),
          "",
          "We are pleased to inform you that your team has been shortlisted for Round 2 of SYNTRIX 2027, the National-Level Hackathon organized by Yenepoya Institute of Technology, Moodbidri.",
          "",
          "Your submission stood out during the evaluation process, and we appreciate the effort, creativity, and innovation demonstrated by your team.",
          "",
          "We are excited to have you progress to the next stage of the competition. Further details regarding Round 2, including the schedule, guidelines, and other important instructions, will be communicated to you shortly.",
          "",
          "We encourage your team to continue building on your ideas and prepare for the upcoming round.",
          "",
          "Once again, congratulations on this achievement!",
          "",
          "We look forward to seeing your innovation in the next round.",
          "",
          "Warm regards,",
          "Team SYNTRIX 2027",
          "National-Level Hackathon",
          "Yenepoya Institute of Technology, Moodbidri",
        ].join("\n")
      : [
          `Dear Team ${teamName},`,
          "",
          "Thank you for participating in SYNTRIX 2027 and for taking the time to submit your project.",
          "",
          "After careful evaluation of the submissions, we regret to inform you that your team has not been shortlisted for Round 2 of the hackathon.",
          "",
          "We received an impressive number of applications, and the selection process was highly competitive. While your team has not progressed to the next round, we sincerely appreciate the effort, creativity, and dedication demonstrated through your submission.",
          "",
          "We encourage you to continue developing your ideas, exploring new opportunities, and participating in future events. We hope to see your team participate in our upcoming initiatives.",
          "",
          "Thank you once again for being a part of SYNTRIX 2027.",
          "",
          "We wish you all the very best in your future endeavors!",
          "",
          "Warm regards,",
          "Team SYNTRIX 2027",
          "National-Level Hackathon",
          "Yenepoya Institute of Technology, Moodbidri",
        ].join("\n");

    const bodyHtml = isShortlisted
      ? `
        <p style="margin: 0 0 16px;">Dear Team ${safeTeamName},</p>
        <p style="margin: 0 0 16px;"><strong>Congratulations!</strong></p>
        ${
          safeShortlistId
            ? `<p style="margin: 0 0 16px; padding: 12px 16px; border-radius: 12px; background: rgba(0, 229, 255, 0.1); border: 1px solid rgba(0, 229, 255, 0.35); color: #38bdf8; font-family: monospace; font-size: 15px;">Your Official Team ID: <strong style="color: #f8fafc; letter-spacing: 0.06em; text-transform: uppercase;">${safeShortlistId}</strong></p>`
            : ""
        }
        <p style="margin: 0 0 16px;">We are pleased to inform you that your team has been shortlisted for Round 2 of SYNTRIX 2027, the National-Level Hackathon organized by Yenepoya Institute of Technology, Moodbidri.</p>
        <p style="margin: 0 0 16px;">Your submission stood out during the evaluation process, and we appreciate the effort, creativity, and innovation demonstrated by your team.</p>
        <p style="margin: 0 0 16px;">We are excited to have you progress to the next stage of the competition. Further details regarding Round 2, including the schedule, guidelines, and other important instructions, will be communicated to you shortly.</p>
        <p style="margin: 0 0 16px;">We encourage your team to continue building on your ideas and prepare for the upcoming round.</p>
        <p style="margin: 0 0 16px;">Once again, congratulations on this achievement!</p>
        <p style="margin: 0 0 24px;">We look forward to seeing your innovation in the next round.</p>
        <p style="margin: 0;">
          Warm regards,<br />
          <strong>Team SYNTRIX 2027</strong><br />
          National-Level Hackathon<br />
          Yenepoya Institute of Technology, Moodbidri
        </p>
      `
      : `
        <p style="margin: 0 0 16px;">Dear Team ${safeTeamName},</p>
        <p style="margin: 0 0 16px;">Thank you for participating in SYNTRIX 2027 and for taking the time to submit your project.</p>
        <p style="margin: 0 0 16px;">After careful evaluation of the submissions, we regret to inform you that your team has not been shortlisted for Round 2 of the hackathon.</p>
        <p style="margin: 0 0 16px;">We received an impressive number of applications, and the selection process was highly competitive. While your team has not progressed to the next round, we sincerely appreciate the effort, creativity, and dedication demonstrated through your submission.</p>
        <p style="margin: 0 0 16px;">We encourage you to continue developing your ideas, exploring new opportunities, and participating in future events. We hope to see your team participate in our upcoming initiatives.</p>
        <p style="margin: 0 0 16px;">Thank you once again for being a part of SYNTRIX 2027.</p>
        <p style="margin: 0 0 24px;">We wish you all the very best in your future endeavors!</p>
        <p style="margin: 0;">
          Warm regards,<br />
          <strong>Team SYNTRIX 2027</strong><br />
          National-Level Hackathon<br />
          Yenepoya Institute of Technology, Moodbidri
        </p>
      `;

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #06070b; color: #f8fafc; border: 1px solid rgba(255,255,255,0.14); border-radius: 24px; padding: 32px;">
        <h2 style="margin: 0 0 20px; color: ${
          isShortlisted ? "#38bdf8" : "#e2e8f0"
        }; font-size: 20px;">
          ${subject}
        </h2>
        <div style="line-height: 1.65; color: #cbd5e1; font-size: 15px;">
          ${bodyHtml}
        </div>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.12); margin: 24px 0;" />
        <p style="margin: 0; font-size: 12px; color: #94a3b8;">
          SYNTRIX 2027 • National-Level Hackathon • Yenepoya Institute of Technology, Moodbidri
        </p>
      </div>
    `;

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "SYNTRIX Team",
          email: "hackathonsyntrix@gmail.com",
        },
        to: [{ email: leadEmail }],
        subject,
        htmlContent,
        textContent: text,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      console.error("Brevo API error:", response.status, errorBody);
      return {
        success: false,
        error: `Brevo API error (${response.status}).`,
      };
    }

    return { success: true };
  } catch (err) {
    console.error("Failed to send status email via Brevo:", err);
    return {
      success: false,
      error:
        err instanceof Error ? err.message : "Failed to send status email.",
    };
  }
}
