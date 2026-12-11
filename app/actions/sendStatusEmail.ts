"use server";

import nodemailer from "nodemailer";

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
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      return {
        success: false,
        error:
          "Email credentials (EMAIL_USER / EMAIL_PASS) are not configured on the server.",
      };
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const isShortlisted = status === "shortlisted";

    const subject = isShortlisted
      ? "🎉 You are shortlisted for SYNTRIX 2027!"
      : "Update regarding your SYNTRIX 2027 Application";

    const text = isShortlisted
      ? `Congratulations! Your team, ${teamName}, has been shortlisted for Round 2 of SYNTRIX 2027. We were highly impressed by your idea and presentation. Keep an eye on your inbox for the link to the on-spot coding challenge and payment details. Get ready to build!`
      : `Dear ${teamName}, thank you for applying to SYNTRIX 2027. Unfortunately, your team was not shortlisted for Round 2. We received many impressive submissions. We appreciate your effort and wish you the best. Better luck next time!`;

    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0b10; color: #f1f5f9; border: 1px solid ${
        isShortlisted ? "#00e5ff" : "#b100ff"
      }; border-radius: 16px; padding: 32px;">
        <h2 style="margin: 0 0 16px; color: ${
          isShortlisted ? "#00e5ff" : "#e2e8f0"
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

    await transporter.sendMail({
      from: `"SYNTRIX 2027" <${emailUser}>`,
      to: leadEmail,
      subject,
      text,
      html,
    });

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
