const DEFAULT_ADMIN_EMAILS = ["hackathonsyntrix@gmail.com"];

/**
 * Parses allowed admin emails from ADMIN_EMAILS (comma-separated) with fallback
 * to default organizer emails when unset.
 */
export function getAdminAllowlist(): string[] {
  const raw = process.env.ADMIN_EMAILS;
  if (!raw || raw.trim() === "") {
    return DEFAULT_ADMIN_EMAILS;
  }

  const parsed = raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter((entry) => entry.length > 0);

  return parsed.length > 0 ? parsed : DEFAULT_ADMIN_EMAILS;
}

/**
 * Checks whether the supplied user email belongs to the server admin allowlist.
 */
export function isAllowedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  return getAdminAllowlist().includes(normalized);
}
