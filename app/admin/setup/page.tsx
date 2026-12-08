import React from "react";
import { redirect } from "next/navigation";
import { hasAnyAdminUser } from "@/lib/db";
import { AdminSetupForm } from "@/components/admin/AdminSetupForm";

export const dynamic = "force-dynamic";

export default async function AdminSetupPage() {
  const configured = await hasAnyAdminUser();
  if (configured) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-[75dvh] items-center justify-center px-4 py-12 sm:px-6">
      <AdminSetupForm />
    </div>
  );
}
