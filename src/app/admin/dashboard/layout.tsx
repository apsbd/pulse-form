import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Dashboard - Feedback Form",
  description: "View and manage feedback submissions",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}