import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, FileCode2, Globe2, ScanSearch } from "lucide-react";
import { MarketingHeader } from "@/components/layout/marketing-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { howItWorks, landingFeatures } from "@/lib/site-config";

const outcomes = [
  "Page load test generation",
  "Navigation coverage",
  "Button click and CTA checks",
  "Form submission scenarios",
  "Input validation paths",
  "Negative and edge-case coverage"
];

export default function LandingPage() {
  return (
    <main>
      <MarketingHeader />

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(380px,0.85fr)] lg:px-10 lg:pt-16">
        <div className="space-y-8">
          <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
            AI-Powered Automated Test Suite Generator
          </Badge>
          <div className="space-y-6">
            <h1 className="max-w-4xl text-balance text-5xl font-semibold tracking-tight text-white md:text-6xl">
              AutoTestGen AI turns any web page into a production-ready automation draft.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Scan a live URL, detect the interactive DOM, and generate Selenium, Playwright, or Cypress tests in Python, JavaScript, Java, or C#.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/signup">
                Try now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/login">
                View demo workspace
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Supported frameworks", value: "3" },
              { label: "Supported languages", value: "4" },
              { label: "Time saved", value: "Hours to minutes" }
            ].map((item) => (
              <div className="glass rounded-3xl p-5" key={item.label}>
                <div className="text-3xl font-semibold text-white">{item.value}</div>
                <div className="mt-2 text-sm text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <Card className="hero-gradient overflow-hidden">
          <CardHeader>
            <Badge className="w-fit border-sky-400/30 bg-sky-400/10 text-sky-200">Live generation flow</Badge>
            <CardTitle className="text-2xl">From URL to ready-to-edit code</CardTitle>
            <CardDescription className="text-slate-300">
              The dashboard guides users through scanning, generation, and code export without manual QA scripting.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm text-slate-300">
                <Globe2 className="h-4 w-4 text-emerald-300" />
                Target URL
              </div>
              <div className="font-mono text-sm text-white">https://app.example.com/checkout</div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm text-slate-300">
                  <ScanSearch className="h-4 w-4 text-sky-300" />
                  DOM scan
                </div>
                <p className="text-sm text-slate-400">Buttons, forms, inputs, links, dropdowns, and navigation regions detected.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm text-slate-300">
                  <Code2 className="h-4 w-4 text-indigo-300" />
                  Output
                </div>
                <p className="text-sm text-slate-400">Playwright + JavaScript with page load, CTA, validation, and negative tests.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
              <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-emerald-100">{`test("page loads successfully", async ({ page }) => {
  await page.goto("https://app.example.com/checkout");
  await expect(page.locator("body")).toBeVisible();
});`}</pre>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <div className="space-y-4">
            <Badge>Problem</Badge>
            <h2 className="section-title">Manual UI automation slows releases and creates fragile regression coverage.</h2>
            <p className="section-copy">
              QA engineers and product teams lose time writing boilerplate tests, hunting selectors, and keeping multi-framework suites in sync.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {outcomes.map((item) => (
              <div className="glass rounded-3xl p-5" key={item}>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="font-medium text-white">{item}</div>
                    <div className="mt-1 text-sm text-slate-400">Generated automatically from the detected page structure and interactions.</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10" id="features">
        <div className="mb-10 space-y-4">
          <Badge>Features</Badge>
          <h2 className="section-title">A SaaS interface designed for fast scanning, clean generation, and easy export.</h2>
          <p className="section-copy">
            Built with Next.js App Router, Supabase, TailwindCSS, ShadCN-style components, Monaco Editor, and a Vercel-ready architecture.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {landingFeatures.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10" id="how-it-works">
        <div className="mb-10 space-y-4">
          <Badge>How it works</Badge>
          <h2 className="section-title">A simple four-step product flow.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {howItWorks.map((step, index) => (
            <Card key={step}>
              <CardHeader>
                <Badge className="w-fit">{`0${index + 1}`}</Badge>
                <CardTitle className="text-lg">Step {index + 1}</CardTitle>
                <CardDescription>{step}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-6 lg:px-10" id="cta">
        <Card className="overflow-hidden border-emerald-400/20 bg-gradient-to-br from-emerald-400/12 via-slate-950 to-sky-500/10">
          <CardContent className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div className="space-y-4">
              <Badge className="border-emerald-400/30 bg-emerald-400/10 text-emerald-200">Try Now</Badge>
              <h2 className="section-title max-w-3xl">Launch the dashboard, scan a page, and generate tests in one flow.</h2>
              <p className="section-copy">
                Every required route is included: landing page, login, signup, dashboard, results, and profile, with Supabase auth and seeded data support.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Start generating</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/login">
                  Open demo
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
