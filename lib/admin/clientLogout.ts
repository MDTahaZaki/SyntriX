import { signOutAdmin } from "@/app/actions/auth";
import { getSupabaseClient } from "@/lib/supabase/client";
import { clearAdminClientStorage } from "@/lib/admin/sessionConstants";

/**
 * Clears local storage flags, revokes the Supabase session server-side, clears SSR cookies,
 * and cleans up the local browser client session.
 */
export async function performFullAdminLogout(): Promise<void> {
  clearAdminClientStorage();
  await signOutAdmin().catch(() => undefined);
  try {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // Ignore client sign-out failures if cookies/session are already cleared
  }
}
