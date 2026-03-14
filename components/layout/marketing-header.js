import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function MarketingHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <Link className="flex items-center gap-3" href="/">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-sky-500 font-mono text-sm font-bold text-slate-950">
          ATG
        </div>
        <div>
          <div className="font-semibold tracking-tight">AutoTestGen AI</div>
          <div className="text-xs text-muted-foreground">AI-Powered Automated Test Suite Generator</div>
        </div>
      </Link>

      <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#cta">Try now</a>
      </div>

      <div className="flex items-center gap-3">
        <Badge className="hidden md:inline-flex">Vercel ready</Badge>
        <Link className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-white/5 hover:text-foreground" href="/login">
          Login
        </Link>
        <Link className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-emerald-500/20 transition hover:bg-primary/90" href="/signup">
          Try now
        </Link>
      </div>
    </header>
  );
}
