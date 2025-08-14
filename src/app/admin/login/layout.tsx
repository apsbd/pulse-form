import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Login - Feedback Form",
  description: "Login to view feedback submissions",
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}