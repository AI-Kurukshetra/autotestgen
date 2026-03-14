"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function LogoutButton({ className }) {
  const router = useRouter();

  async function handleLogout() {
    const response = await fetch("/api/auth/logout", { method: "POST" });

    if (!response.ok) {
      toast.error("Unable to log out right now.");
      return;
    }

    toast.success("Logged out successfully.");
    router.push("/login");
    router.refresh();
  }

  return (
    <Button className={className} onClick={handleLogout} type="button" variant="secondary">
      <LogOut className="h-4 w-4" />
      Logout
    </Button>
  );
}
