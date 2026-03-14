import Link from "next/link";
import { LayoutDashboard, LogOut, ScanSearch, Sparkles, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LogoutButton } from "@/components/logout-button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/results?mode=demo&url=https%3A%2F%2Fapp.example.com%2Fcheckout&framework=playwright&language=javascript", label: "Results", icon: Sparkles },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export function DashboardShell({ user, currentPath, children, heading, subheading }) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 lg:flex-row lg:px-6">
        <aside className="glass sticky top-4 flex h-fit w-full flex-col gap-6 rounded-3xl p-5 lg:w-80">
          <Link className="flex items-center gap-3" href="/dashboard">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-sky-500 font-mono text-sm font-bold text-slate-950">
              ATG
            </div>
            <div>
              <div className="font-semibold">AutoTestGen AI</div>
              <div className="text-xs text-muted-foreground">Production-ready QA generation</div>
            </div>
          </Link>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{user.full_name || user.email}</div>
                <div className="text-sm text-muted-foreground">{user.email}</div>
              </div>
              <Badge>{user.plan || "Demo"}</Badge>
            </div>
          </div>

          <nav className="grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentPath.startsWith(item.href.split("?")[0]);

              return (
                <Link
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                  href={item.href}
                  key={item.label}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <ScanSearch className="h-4 w-4" />
              Live scan pipeline
            </div>
            <p className="text-emerald-50/80">
              Fetch HTML, inspect the DOM, generate tests, and send users directly into the code editor workflow.
            </p>
          </div>

          <LogoutButton className="mt-auto" />
        </aside>

        <div className="flex-1 rounded-[2rem] border border-white/10 bg-slate-950/50 p-6 shadow-2xl shadow-black/20">
          <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">{heading}</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{subheading}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <LogOut className="h-4 w-4" />
              Fully responsive, dark-mode SaaS workspace
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
