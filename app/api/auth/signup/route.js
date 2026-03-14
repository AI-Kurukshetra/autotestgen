import { NextResponse } from "next/server";
import { DEMO_SESSION_COOKIE } from "@/lib/auth";
import { createSupabaseRouteHandlerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request) {
  const body = await request.json();

  if (!body.email || !body.password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    const response = NextResponse.json({ redirectTo: "/dashboard" });
    response.cookies.set(DEMO_SESSION_COOKIE, "demo-session", {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
    });
    return response;
  }

  const cookieBridge = [];
  const supabase = createSupabaseRouteHandlerClient(request, cookieBridge);
  const { data, error } = await supabase.auth.signUp({
    email: body.email,
    password: body.password,
    options: {
      data: {
        full_name: body.fullName || body.email.split("@")[0]
      }
    }
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const response = NextResponse.json({
    redirectTo: data.session ? "/dashboard" : "/login"
  });
  cookieBridge.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options);
  });
  return response;
}
