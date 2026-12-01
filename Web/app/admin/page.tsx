import type { Metadata } from "next";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Panel & CRM | Prigo Enterprises (MK Jantabazar Equipment)",
  description:
    "Frontend Admin Dashboard for Solar product uploads, pricing CRUD, CRM lead pipeline, and registered customer management.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
