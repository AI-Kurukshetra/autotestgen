import { AuthForm } from "@/components/auth/auth-form";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Signup | AutoTestGen AI"
};

export default async function SignupPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-10 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
      <div className="max-w-xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-sky-300">Signup</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Create a workspace for automated test generation.
        </h1>
        <p className="text-lg leading-8 text-slate-300">
          Start with a responsive SaaS dashboard, generate tests from URLs, inspect the output in Monaco, and track usage over time.
        </p>
      </div>
      <AuthForm mode="signup" />
    </main>
  );
}
