"use server";

import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isAllowedAdminEmail } from "@/lib/admin/allowlist";

export interface VerifyAdminSessionResult {
  authorized: boolean;
  email: string | null;
}

/**
 * Verifies the caller has an active Supabase session belonging to an allowlisted admin email.
 */
export async function verifyAdminSession(): Promise<VerifyAdminSessionResult> {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user || !isAllowedAdminEmail(user.email)) {
      return { authorized: false, email: null };
    }

    return { authorized: true, email: user.email ?? null };
  } catch {
    return { authorized: false, email: null };
  }
}

/**
 * Revokes the Supabase session server-side and clears all Supabase SSR auth cookies.
 */
export async function signOutAdmin(): Promise<{ success: boolean }> {
  try {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  } catch {
    // Continue clearing SSR cookies even if upstream signOut fails
  }

  try {
    const cookieStore = await cookies();
    for (const cookie of cookieStore.getAll()) {
      if (cookie.name.startsWith("sb-")) {
        cookieStore.delete(cookie.name);
      }
    }
  } catch {
    // Ignore cookie store cleanup failures
  }

  return { success: true };
}
