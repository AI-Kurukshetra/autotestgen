import { headers } from "next/headers";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ResultsViewer } from "@/components/results/results-viewer";
import { requireUser } from "@/lib/auth";
import { getResultData } from "@/lib/data";

export const metadata = {
  title: "Results | AutoTestGen AI"
};

export default async function ResultsPage({ searchParams }) {
  const params = await searchParams;
  const user = await requireUser();
  const currentPath = (await headers()).get("x-pathname") || "/results";
  const result = await getResultData({
    user,
    scanId: params.scanId,
    url: params.url,
    framework: params.framework,
    language: params.language
  });

  return (
    <DashboardShell
      currentPath={currentPath}
      heading="Results"
      subheading="Review the generated code in Monaco, inspect the detected element summary, and copy, download, or regenerate as needed."
      user={user}
    >
      <ResultsViewer result={result} />
    </DashboardShell>
  );
}
