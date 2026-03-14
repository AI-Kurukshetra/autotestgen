import { headers } from "next/headers";
import { GenerateForm } from "@/components/dashboard/generate-form";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getDashboardData } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Dashboard | AutoTestGen AI"
};

export default async function DashboardPage() {
  const user = await requireUser();
  const data = await getDashboardData(user);
  const currentPath = (await headers()).get("x-pathname") || "/dashboard";

  return (
    <DashboardShell
      currentPath={currentPath}
      heading="Dashboard"
      subheading="Scan URLs, generate automation suites, and review seeded workspace activity in a polished SaaS dashboard."
      user={{ ...user, plan: data.profile.plan }}
    >
      <div className="space-y-6">
        <GenerateForm recentTests={data.generatedTests} />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {data.stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="mt-2 text-3xl font-semibold">{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.detail}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <Card>
            <CardHeader>
              <CardTitle>Recent scans</CardTitle>
              <CardDescription>Stored scans with detected element summaries.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.scans.map((scan) => (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4" key={scan.id}>
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="font-medium text-foreground">{scan.url}</div>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span>{scan.framework}</span>
                        <span>•</span>
                        <span>{scan.language}</span>
                        <span>•</span>
                        <span>{scan.detected_elements.buttons} buttons</span>
                        <span>•</span>
                        <span>{scan.detected_elements.inputs} inputs</span>
                      </div>
                    </div>
                    <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {formatDate(scan.created_at)}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workspace summary</CardTitle>
              <CardDescription>Profile and product usage snapshot.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Current user</div>
                <div className="mt-2 font-medium text-foreground">{data.profile.full_name || data.profile.email}</div>
                <div className="text-sm text-muted-foreground">{data.profile.email}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Plan</div>
                <div className="mt-2 text-2xl font-semibold">{data.profile.plan || "Pro Trial"}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Usage</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  {data.profile.scans_used || data.scans.length} scans used this month. API usage placeholder: {data.profile.api_usage || 0}.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
