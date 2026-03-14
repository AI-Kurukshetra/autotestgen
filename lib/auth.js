import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { demoUser } from "@/lib/demo-data";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const DEMO_SESSION_COOKIE = "autotestgen_demo_session";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const demoSession = cookieStore.get(DEMO_SESSION_COOKIE)?.value;

  if (!isSupabaseConfigured()) {
    return demoSession ? { ...demoUser, source: "demo" } : null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return demoSession ? { ...demoUser, source: "demo" } : null;
  }

  return {
    id: user.id,
    email: user.email,
    full_name: user.user_metadata?.full_name || user.email?.split("@")[0] || "AutoTestGen User",
    plan: "Pro",
    source: "supabase"
  };
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}
