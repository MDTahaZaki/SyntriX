import React from "react";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminSessionGuard } from "@/components/admin/AdminSessionGuard";

export default function AdminDashboardPage() {
  return (
    <section className="relative min-h-[calc(100vh-14rem)] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <AdminSessionGuard>
        <AdminDashboard />
      </AdminSessionGuard>
    </section>
  );
}
