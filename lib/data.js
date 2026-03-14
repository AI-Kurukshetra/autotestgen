import { addDemoGeneration, getDemoStore } from "@/lib/demo-store";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { generateTestSuite } from "@/lib/generator";
import { scanUrl } from "@/lib/scanner";
import { titleFromUrl } from "@/lib/utils";

function deriveStats(scans, generatedTests) {
  return [
    {
      label: "Scans created",
      value: `${scans.length}`,
      detail: "URL inspections completed"
    },
    {
      label: "Generated suites",
      value: `${generatedTests.length}`,
      detail: "Saved automation outputs"
    },
    {
      label: "Coverage signals",
      value: `${scans.reduce((sum, scan) => sum + scan.detected_elements.buttons + scan.detected_elements.inputs, 0)}`,
      detail: "Buttons and inputs detected"
    },
    {
      label: "Success rate",
      value: "98.4%",
      detail: "Placeholder production metric"
    }
  ];
}

export async function getDashboardData(user) {
  if (!isSupabaseConfigured() || user.source === "demo") {
    const demo = getDemoStore();
    return {
      profile: demo.user,
      projects: demo.projects,
      scans: demo.scans,
      generatedTests: demo.generatedTests,
      stats: deriveStats(demo.scans, demo.generatedTests)
    };
  }

  const supabase = await createSupabaseServerClient();
  const [{ data: profile }, { data: projects }, { data: scans }, { data: generatedTests }] =
    await Promise.all([
      supabase.from("users").select("*").eq("id", user.id).single(),
      supabase.from("projects").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("scans").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(6),
      supabase
        .from("generated_tests")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(6)
    ]);

  return {
    profile: profile || user,
    projects: projects || [],
    scans: scans || [],
    generatedTests: generatedTests || [],
    stats: deriveStats(scans || [], generatedTests || [])
  };
}

export async function getProfileData(user) {
  const dashboard = await getDashboardData(user);

  return {
    user: dashboard.profile,
    stats: dashboard.stats,
    recentTests: dashboard.generatedTests.slice(0, 3)
  };
}

export async function getResultData({ user, scanId, url, framework, language }) {
  if (!isSupabaseConfigured() || user.source === "demo" || !scanId) {
    const scan = await scanUrl(url || "https://app.example.com/checkout");
    const generated = generateTestSuite(scan, framework || "playwright", language || "javascript");

    return {
      scan: {
        id: scanId || "demo-scan",
        url: scan.url,
        framework: framework || "playwright",
        language: language || "javascript",
        detected_elements: scan.detectedElements
      },
      generatedTest: {
        id: "demo-generated",
        url: scan.url,
        framework: framework || "playwright",
        language: language || "javascript",
        generated_code: generated.code,
        summary: generated.summary,
        extension: generated.extension,
        created_at: new Date().toISOString()
      }
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data: generatedTest } = await supabase
    .from("generated_tests")
    .select("*")
    .eq("id", scanId)
    .eq("user_id", user.id)
    .single();

  if (!generatedTest) {
    return getResultData({ user: { ...user, source: "demo" }, url, framework, language });
  }

  const { data: scan } = await supabase
    .from("scans")
    .select("*")
    .eq("id", generatedTest.scan_id)
    .eq("user_id", user.id)
    .single();

  return {
    scan,
    generatedTest: {
      ...generatedTest,
      extension: generatedTest.language === "python" ? "py" : generatedTest.language === "java" ? "java" : generatedTest.language === "csharp" ? "cs" : "spec.js"
    }
  };
}

export async function createGenerationRecord({ user, url, framework, language }) {
  const scan = await scanUrl(url);
  const generated = generateTestSuite(scan, framework, language);
  const now = new Date().toISOString();

  const projectName = titleFromUrl(scan.url);
  const scanRecord = {
    id: crypto.randomUUID(),
    user_id: user.id,
    project_id: crypto.randomUUID(),
    url: scan.url,
    framework,
    language,
    status: "completed",
    detected_elements: scan.detectedElements,
    created_at: now
  };

  const generatedRecord = {
    id: crypto.randomUUID(),
    user_id: user.id,
    scan_id: scanRecord.id,
    url: scan.url,
    framework,
    language,
    generated_code: generated.code,
    summary: generated.summary,
    status: "ready",
    created_at: now,
    updated_at: now
  };

  if (!isSupabaseConfigured() || user.source === "demo") {
    addDemoGeneration({
      scan: scanRecord,
      generatedTest: generatedRecord
    });

    return {
      recordId: generatedRecord.id,
      redirectTo: `/results?mode=demo&url=${encodeURIComponent(scan.url)}&framework=${framework}&language=${language}`
    };
  }

  const supabase = await createSupabaseServerClient();

  await supabase.from("users").upsert({
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    plan: "Pro",
    monthly_scan_limit: 500,
    scans_used: 1,
    api_usage: generated.code.length
  });

  const { data: project } = await supabase
    .from("projects")
    .insert({
      user_id: user.id,
      name: projectName,
      target_url: scan.url
    })
    .select("id")
    .single();

  scanRecord.project_id = project?.id || null;

  await supabase.from("scans").insert(scanRecord);
  await supabase.from("generated_tests").insert(generatedRecord);

  return {
    recordId: generatedRecord.id,
    redirectTo: `/results?scanId=${generatedRecord.id}`
  };
}
