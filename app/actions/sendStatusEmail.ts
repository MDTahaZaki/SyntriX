"use server";

import { Resend } from "resend";

export interface SendStatusEmailParams {
  leadEmail: string;
  teamName: string;
  status: "shortlisted" | "rejected";
}

export interface SendStatusEmailResult {
  success: boolean;
  error?: string;
}

export async function sendStatusEmail({
  leadEmail,
  teamName,
  status,
}: SendStatusEmailParams): Promise<SendStatusEmailResult> {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return {
        success: false,
        error: "RESEND_API_KEY is not configured on the server.",
      };
    }

    const resend = new Resend(apiKey);
    const isShortlisted = status === "shortlisted";

    const subject = isShortlisted
      ? "🎉 You are shortlisted for SYNTRIX 2027!"
      : "Update regarding your SYNTRIX 2027 Application";

    const text = isShortlisted
      ? `Congratulations! Your team, ${teamName}, has been shortlisted for Round 2 of SYNTRIX 2027. We were highly impressed by your idea and presentation. Keep an eye on your inbox for the link to the on-spot coding challenge and payment details. Get ready to build!`
      : `Dear ${teamName}, thank you for applying to SYNTRIX 2027. Unfortunately, your team was not shortlisted for Round 2. We received many impressive submissions. We appreciate your effort and wish you the best. Better luck next time!`;

    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #06070b; color: #f8fafc; border: 1px solid rgba(255,255,255,0.14); border-radius: 24px; padding: 32px;">
        <h2 style="margin: 0 0 16px; color: ${
          isShortlisted ? "#38bdf8" : "#e2e8f0"
        }; font-size: 20px;">
          ${subject}
        </h2>
        <p style="margin: 0 0 24px; line-height: 1.6; color: #cbd5e1; font-size: 15px;">
          ${text}
        </p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.12); margin: 24px 0;" />
        <p style="margin: 0; font-size: 12px; color: #94a3b8;">
          SYNTRIX 2027 • National-Level Hackathon • Yenepoya Institute of Technology, Moodbidri
        </p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: "SYNTRIX Team <onboarding@resend.dev>",
      to: leadEmail,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Resend API error:", error);
      return {
        success: false,
        error: error.message || "Failed to send status email via Resend.",
      };
    }

    return { success: true };
  } catch (err) {
    console.error("Failed to send status email:", err);
    return {
      success: false,
      error:
        err instanceof Error ? err.message : "Failed to send status email.",
    };
  }
}
