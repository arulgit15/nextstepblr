import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { AdminWorkspace } from "@/components/admin/AdminWorkspace";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: "noindex, nofollow",
};

export default async function AdminPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/login");
  }
  return <AdminWorkspace user={user} />;
}
