import { AuthForm } from "@/components/auth/auth-form";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Login | AutoTestGen AI"
};

export default async function LoginPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-10 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
      <div className="max-w-xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-emerald-300">Login</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Access your AutoTestGen AI workspace.
        </h1>
        <p className="text-lg leading-8 text-slate-300">
          Sign in with Supabase email/password auth or use the demo credentials from `.env.example` when running locally without Supabase.
        </p>
      </div>
      <AuthForm mode="login" />
    </main>
  );
}
