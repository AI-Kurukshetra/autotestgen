"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthForm({ mode = "login" }) {
  const router = useRouter();
  const [email, setEmail] = useState(mode === "login" ? "demo@autotestgen.ai" : "");
  const [password, setPassword] = useState(mode === "login" ? "DemoPass123!" : "");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        fullName
      })
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      toast.error(payload.error || "Authentication failed.");
      return;
    }

    toast.success(mode === "login" ? "Welcome back." : "Account created.");
    router.push(payload.redirectTo || "/dashboard");
    router.refresh();
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>{mode === "login" ? "Login to your workspace" : "Create your workspace"}</CardTitle>
        <CardDescription>
          {mode === "login"
            ? "Use Supabase email/password auth or the demo credentials when Supabase keys are not configured."
            : "Sign up to save scans, generated tests, and usage history."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {mode === "signup" ? (
            <div className="space-y-2">
              <Label htmlFor="full-name">Full name</Label>
              <Input
                id="full-name"
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Jane QA Engineer"
                value={fullName}
              />
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="demo@autotestgen.ai"
              required
              type="email"
              value={email}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              required
              type="password"
              value={password}
            />
          </div>

          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            {mode === "login" ? "Need an account?" : "Already have an account?"}{" "}
            <Link className="text-primary hover:underline" href={mode === "login" ? "/signup" : "/login"}>
              {mode === "login" ? "Sign up" : "Login"}
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
