import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession, hasAnyAdminUser } from "@/lib/db";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const configured = await hasAnyAdminUser();
  if (!configured) {
    redirect("/admin/setup");
  }

  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-[75dvh] items-center justify-center px-4 py-12 sm:px-6">
      <AdminLoginForm />
    </div>
  );
}
