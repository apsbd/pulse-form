import FeedbackForm from "@/components/FeedbackForm"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <FeedbackForm />
      <div className="text-center mt-8">
        <Link 
          href="/admin/login" 
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          Admin Login
        </Link>
      </div>
    </div>
  )
}