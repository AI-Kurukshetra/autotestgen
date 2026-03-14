import { NextResponse } from "next/server";
import { DEMO_SESSION_COOKIE } from "@/lib/auth";
import { createSupabaseRouteHandlerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request) {
  if (isSupabaseConfigured()) {
    const cookieBridge = [];
    const supabase = createSupabaseRouteHandlerClient(request, cookieBridge);
    await supabase.auth.signOut();

    const response = NextResponse.json({ ok: true });
    cookieBridge.forEach(({ name, value, options }) => {
      response.cookies.set(name, value, options);
    });
    response.cookies.delete(DEMO_SESSION_COOKIE);
    return response;
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.delete(DEMO_SESSION_COOKIE);
  return response;
}
