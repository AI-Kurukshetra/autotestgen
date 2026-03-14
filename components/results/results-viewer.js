"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Editor from "@monaco-editor/react";
import { Copy, Download, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ResultsViewer({ result }) {
  const router = useRouter();
  const [code, setCode] = useState(result.generatedTest.generated_code);
  const [loading, setLoading] = useState(false);

  const elementStats = useMemo(() => {
    const elements = result.scan.detected_elements || {};
    return [
      { label: "Buttons", value: elements.buttons || 0 },
      { label: "Inputs", value: elements.inputs || 0 },
      { label: "Forms", value: elements.forms || 0 },
      { label: "Links", value: elements.links || 0 },
      { label: "Dropdowns", value: elements.dropdowns || 0 },
      { label: "Navigation", value: elements.navigation || 0 }
    ];
  }, [result.scan.detected_elements]);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    toast.success("Generated test code copied.");
  }

  function handleDownload() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `autotestgen.${result.generatedTest.extension}`;
    link.click();
    URL.revokeObjectURL(link.href);
    toast.success("Code downloaded.");
  }

  async function handleRegenerate() {
    setLoading(true);
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: result.scan.url,
        framework: result.generatedTest.framework,
        language: result.generatedTest.language
      })
    });
    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      toast.error(payload.error || "Unable to regenerate tests.");
      return;
    }

    toast.success("New test suite generated.");
    router.push(payload.redirectTo);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.55fr)]">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <CardTitle>Generated test suite</CardTitle>
              <CardDescription>{result.generatedTest.summary}</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>{result.generatedTest.framework}</Badge>
              <Badge>{result.generatedTest.language}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleCopy} type="button" variant="secondary">
                <Copy className="h-4 w-4" />
                Copy Code
              </Button>
              <Button onClick={handleDownload} type="button" variant="secondary">
                <Download className="h-4 w-4" />
                Download File
              </Button>
              <Button disabled={loading} onClick={handleRegenerate} type="button">
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                Regenerate
              </Button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Editor
                defaultLanguage={result.generatedTest.language === "python" ? "python" : result.generatedTest.language === "java" ? "java" : result.generatedTest.language === "csharp" ? "csharp" : "javascript"}
                height="620px"
                onChange={(value) => setCode(value || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  wordWrap: "on",
                  padding: { top: 20 }
                }}
                theme="vs-dark"
                value={code}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detected elements</CardTitle>
              <CardDescription>Structured summary from the scanned DOM.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {elementStats.map((item) => (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4" key={item.label}>
                  <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.label}</div>
                  <div className="mt-2 text-2xl font-semibold">{item.value}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Highlights</CardTitle>
              <CardDescription>Interactive elements prioritized by the scanner.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {(result.scan.detected_elements?.highlights || []).length ? (
                result.scan.detected_elements.highlights.map((highlight) => (
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm" key={highlight}>
                    {highlight}
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm text-muted-foreground">
                  No explicit labels detected. The generated suite still includes page load and action coverage.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
