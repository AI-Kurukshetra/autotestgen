import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { demoDashboardData } from "@/lib/demo-data";

export { hasSupabaseEnv };

export async function getDashboardData() {
  if (!hasSupabaseEnv()) {
    return demoDashboardData;
  }

  try {
    const supabase = createServerSupabaseClient();

    const [projectsResult, coverageResult, activityResult, recommendationsResult] =
      await Promise.all([
        supabase.from("generated_suites").select("*").order("created_at", { ascending: false }).limit(3),
        supabase.from("coverage_items").select("*").order("sort_order", { ascending: true }),
        supabase.from("activity_events").select("*").order("created_at", { ascending: false }).limit(3),
        supabase.from("recommendations").select("*").order("priority", { ascending: true }).limit(3)
      ]);

    if (
      projectsResult.error ||
      coverageResult.error ||
      activityResult.error ||
      recommendationsResult.error
    ) {
      return demoDashboardData;
    }

    return {
      ...demoDashboardData,
      sourceLabel: "Supabase connected",
      projects: projectsResult.data.map((item) => ({
        id: item.id,
        name: item.name,
        url: item.target_url,
        framework: item.framework,
        language: item.language,
        status: item.status
      })),
      coverage: coverageResult.data.map((item) => ({
        label: item.label,
        count: item.count_text,
        detail: item.detail,
        status: item.status
      })),
      activity: activityResult.data.map((item) => ({
        id: item.id,
        title: item.title,
        detail: item.detail,
        when: item.relative_time
      })),
      recommendations: recommendationsResult.data.map((item) => ({
        id: item.id,
        title: item.title,
        owner: item.owner,
        detail: item.detail,
        status: item.status
      }))
    };
  } catch {
    return demoDashboardData;
  }
}
