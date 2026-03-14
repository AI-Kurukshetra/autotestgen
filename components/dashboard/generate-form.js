"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { frameworks, languages } from "@/lib/site-config";

const presets = [
  "https://app.example.com/checkout",
  "https://app.example.com/signup",
  "https://app.example.com/billing"
];

export function GenerateForm({ recentTests = [] }) {
  const router = useRouter();
  const [url, setUrl] = useState(presets[0]);
  const [framework, setFramework] = useState("playwright");
  const [language, setLanguage] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) return undefined;

    const interval = setInterval(() => {
      setProgress((current) => (current >= 92 ? current : current + 8));
    }, 180);

    return () => clearInterval(interval);
  }, [loading]);

  const selectedLabel = useMemo(() => {
    const frameworkLabel = frameworks.find((item) => item.value === framework)?.label;
    const languageLabel = languages.find((item) => item.value === language)?.label;
    return `${frameworkLabel} + ${languageLabel}`;
  }, [framework, language]);

  async function handleGenerate(event) {
    event.preventDefault();
    setLoading(true);
    setProgress(14);

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, framework, language })
    });

    const payload = await response.json();
    setLoading(false);
    setProgress(100);

    if (!response.ok) {
      toast.error(payload.error || "Unable to generate tests.");
      setProgress(0);
      return;
    }

    toast.success("Test suite generated.");
    router.push(payload.redirectTo);
    router.refresh();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.7fr)]">
      <Card className={loading ? "scan-loader" : ""}>
        <CardHeader>
          <CardTitle>Generate automated tests</CardTitle>
          <CardDescription>
            Enter a URL, choose your framework and language, and generate a production-ready automation draft.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleGenerate}>
            <div className="space-y-2">
              <Label htmlFor="target-url">Website URL</Label>
              <Input
                id="target-url"
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://example.com"
                type="url"
                value={url}
              />
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                {presets.map((preset) => (
                  <button
                    className="rounded-full border border-border px-3 py-1 transition hover:bg-white/5"
                    key={preset}
                    onClick={() => setUrl(preset)}
                    type="button"
                  >
                    {preset.replace("https://", "")}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="framework">Testing framework</Label>
                <select
                  className="flex h-11 w-full rounded-xl border border-input bg-white/5 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  id="framework"
                  onChange={(event) => setFramework(event.target.value)}
                  value={framework}
                >
                  {frameworks.map((item) => (
                    <option className="bg-slate-950" key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Programming language</Label>
                <select
                  className="flex h-11 w-full rounded-xl border border-input bg-white/5 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  id="language"
                  onChange={(event) => setLanguage(event.target.value)}
                  value={language}
                >
                  {languages.map((item) => (
                    <option className="bg-slate-950" key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Selected output</span>
                <span className="font-medium text-foreground">{selectedLabel}</span>
              </div>
              <Progress value={progress} />
              <div className="mt-3 text-xs text-muted-foreground">
                {loading
                  ? "Scanning URL, parsing DOM, and generating code..."
                  : "The generator includes page load, navigation, action, validation, and negative test coverage."}
              </div>
            </div>

            <Button className="w-full md:w-auto" disabled={loading} size="lg" type="submit">
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {loading ? "Generating tests..." : "Generate Tests"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent outputs</CardTitle>
          <CardDescription>Seeded data keeps the SaaS experience populated on first visit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentTests.length ? (
            recentTests.slice(0, 4).map((test) => (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4" key={test.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{test.url}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{test.summary}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {test.framework}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 p-5 text-sm text-muted-foreground">
              Your generated test history will appear here.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
