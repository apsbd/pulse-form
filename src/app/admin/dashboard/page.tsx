"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Feedback {
  id: string
  name: string
  email: string
  satisfaction: string
  technicalSkills: number
  communication: number
  requirements: number
  timeliness: string
  liked: string
  improvements: string
  recommend: string
  comments: string
  createdAt: string
}

export default function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    fetchFeedback()
  }, [])

  const fetchFeedback = async () => {
    try {
      const token = localStorage.getItem("auth-token")
      
      if (!token) {
        router.push("/admin/login")
        return
      }

      const response = await fetch("/api/feedback", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        if (response.status === 401) {
          router.push("/admin/login")
          return
        }
        throw new Error("Failed to fetch feedback")
      }

      const data = await response.json()
      setFeedbacks(data)
    } catch (err) {
      setError("Failed to load feedback")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    localStorage.removeItem("auth-token")
    router.push("/admin/login")
  }

  const getSatisfactionLabel = (value: string) => {
    const labels: Record<string, string> = {
      "very-satisfied": "⭐⭐⭐⭐⭐ Very Satisfied",
      "satisfied": "⭐⭐⭐⭐ Satisfied",
      "neutral": "⭐⭐⭐ Neutral",
      "dissatisfied": "⭐⭐ Dissatisfied",
      "very-dissatisfied": "⭐ Very Dissatisfied",
    }
    return labels[value] || value
  }

  const getRecommendLabel = (value: string) => {
    const labels: Record<string, string> = {
      "yes-definitely": "Yes, definitely",
      "maybe": "Maybe",
      "no-recommend": "No",
    }
    return labels[value] || value
  }

  const getTimelinessLabel = (value: string) => {
    const labels: Record<string, string> = {
      "yes": "Yes",
      "mostly": "Mostly",
      "no": "No",
    }
    return labels[value] || value
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-lg">Loading feedback...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-red-500">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Feedback Dashboard</h1>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => router.push("/")}
            >
              View Form
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="mb-4 text-muted-foreground">
          Total Responses: {feedbacks.length}
        </div>

        {feedbacks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No feedback received yet
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {feedbacks.map((feedback, index) => (
              <Card key={feedback.id}>
                <CardHeader>
                  <CardTitle className="text-lg flex justify-between">
                    <span>Response #{feedbacks.length - index}</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {new Date(feedback.createdAt).toLocaleString()}
                    </span>
                  </CardTitle>
                  <div className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium">{feedback.name}</span> • {feedback.email}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Overall Satisfaction
                      </div>
                      <div>{getSatisfactionLabel(feedback.satisfaction)}</div>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Would Recommend
                      </div>
                      <div>{getRecommendLabel(feedback.recommend)}</div>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Technical Skills
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{feedback.technicalSkills}</span>
                        <span className="text-muted-foreground">/ 5</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Communication
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{feedback.communication}</span>
                        <span className="text-muted-foreground">/ 5</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Met Requirements
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{feedback.requirements}</span>
                        <span className="text-muted-foreground">/ 5</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Delivered on Time
                      </div>
                      <div>{getTimelinessLabel(feedback.timeliness)}</div>
                    </div>
                  </div>

                  {feedback.liked && (
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        What they liked
                      </div>
                      <div className="bg-accent/10 p-3 rounded-md border border-accent">
                        {feedback.liked}
                      </div>
                    </div>
                  )}

                  {feedback.improvements && (
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Suggested Improvements
                      </div>
                      <div className="bg-muted/50 p-3 rounded-md border border-muted">
                        {feedback.improvements}
                      </div>
                    </div>
                  )}

                  {feedback.comments && (
                    <div>
                      <div className="font-semibold text-sm text-muted-foreground mb-1">
                        Additional Comments
                      </div>
                      <div className="bg-secondary/30 p-3 rounded-md border border-secondary">
                        {feedback.comments}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}