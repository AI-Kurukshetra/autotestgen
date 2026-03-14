import { headers } from "next/headers";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ProfileSummary } from "@/components/profile/profile-summary";
import { requireUser } from "@/lib/auth";
import { getProfileData } from "@/lib/data";

export const metadata = {
  title: "Profile | AutoTestGen AI"
};

export default async function ProfilePage() {
  const user = await requireUser();
  const currentPath = (await headers()).get("x-pathname") || "/profile";
  const profile = await getProfileData(user);

  return (
    <DashboardShell
      currentPath={currentPath}
      heading="Profile"
      subheading="Inspect user details, usage stats, and API usage placeholders that are ready for future SaaS billing features."
      user={user}
    >
      <ProfileSummary data={profile} />
    </DashboardShell>
  );
}
