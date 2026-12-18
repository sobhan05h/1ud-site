import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdminStudio from "@/admin/AdminStudio";

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_ADMIN_ENABLED === "true" ? "Content Studio | 1UD" : "Page not found | 1UD",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * The studio is available only when NEXT_PUBLIC_ADMIN_ENABLED=true at build or dev time.
 * It has no login and no server writes. Public builds (Netlify) leave the flag unset, so /admin returns 404.
 */
export default function AdminPage() {
  if (process.env.NEXT_PUBLIC_ADMIN_ENABLED !== "true") notFound();
  return <AdminStudio />;
}
