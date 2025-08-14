"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function FeedbackForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [satisfaction, setSatisfaction] = useState("")
  const [technicalSkills, setTechnicalSkills] = useState(0)
  const [communication, setCommunication] = useState(0)
  const [requirements, setRequirements] = useState(0)
  const [timeliness, setTimeliness] = useState("")
  const [liked, setLiked] = useState("")
  const [improvements, setImprovements] = useState("")
  const [recommend, setRecommend] = useState("")
  const [comments, setComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!name || !email || !satisfaction || technicalSkills === 0 || communication === 0 || 
        requirements === 0 || !timeliness || !recommend) {
      alert("Please fill in all required fields")
      return
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address")
      return
    }
    
    setIsSubmitting(true)
    
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          satisfaction,
          technicalSkills,
          communication,
          requirements,
          timeliness,
          liked,
          improvements,
          recommend,
          comments
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to submit feedback")
      }

      const data = await response.json()
      
      if (data.success) {
        // Reset form
        setName("")
        setEmail("")
        setSatisfaction("")
        setTechnicalSkills(0)
        setCommunication(0)
        setRequirements(0)
        setTimeliness("")
        setLiked("")
        setImprovements("")
        setRecommend("")
        setComments("")
        
        // Show success message
        alert("Thank you for your feedback! Your response has been submitted successfully.")
      }
    } catch (error) {
      console.error("Error submitting feedback:", error)
      alert("Failed to submit feedback. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const RatingScale = ({ value, onChange, label }: { value: number; onChange: (val: number) => void; label: string }) => (
    <div className="space-y-3">
      <Label className="text-base font-medium">
        {label} <span className="text-red-500">*</span>
      </Label>
      <div className="flex items-center gap-6">
        <span className="text-sm text-muted-foreground min-w-[40px]">Poor</span>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                value === num
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-muted-foreground/30 hover:border-primary/50"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">Excellent</span>
      </div>
    </div>
  )

  const satisfactionOptions = [
    { value: "very-satisfied", label: "⭐⭐⭐⭐⭐ Very Satisfied" },
    { value: "satisfied", label: "⭐⭐⭐⭐ Satisfied" },
    { value: "neutral", label: "⭐⭐⭐ Neutral" },
    { value: "dissatisfied", label: "⭐⭐ Dissatisfied" },
    { value: "very-dissatisfied", label: "⭐ Very Dissatisfied" }
  ]

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Feedback</CardTitle>
        <CardDescription>
          Fields marked with <span className="text-red-500">*</span> are required
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Reviewer Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">
                Your Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-medium">
                Your Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>
          </div>

          <div className="border-t border-border my-8"></div>

          {/* Overall Satisfaction */}
          <div className="space-y-3">
            <Label className="text-base font-medium">
              Overall, how satisfied are you with my work? <span className="text-red-500">*</span>
            </Label>
            <RadioGroup value={satisfaction} onValueChange={setSatisfaction}>
              <div className="space-y-2">
                {satisfactionOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label 
                      htmlFor={option.value} 
                      className="font-normal cursor-pointer text-base py-1"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Technical Skills Rating */}
          <RatingScale
            value={technicalSkills}
            onChange={setTechnicalSkills}
            label="How would you rate my technical skills?"
          />

          {/* Communication Rating */}
          <RatingScale
            value={communication}
            onChange={setCommunication}
            label="How would you rate my communication and responsiveness?"
          />

          {/* Requirements Rating */}
          <RatingScale
            value={requirements}
            onChange={setRequirements}
            label="How well did I understand and meet your project requirements?"
          />

          {/* Timeliness */}
          <div className="space-y-3">
            <Label className="text-base font-medium">
              Was the project delivered on time and within the agreed scope? <span className="text-red-500">*</span>
            </Label>
            <RadioGroup value={timeliness} onValueChange={setTimeliness}>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="yes" />
                  <Label htmlFor="yes" className="font-normal cursor-pointer">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mostly" id="mostly" />
                  <Label htmlFor="mostly" className="font-normal cursor-pointer">Mostly</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="no" />
                  <Label htmlFor="no" className="font-normal cursor-pointer">No</Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* What they liked */}
          <div className="space-y-3">
            <Label htmlFor="liked" className="text-base font-medium">
              What did you like most about working with me?
            </Label>
            <Textarea
              id="liked"
              value={liked}
              onChange={(e) => setLiked(e.target.value)}
              placeholder="Your feedback is valuable..."
              className="min-h-[100px] resize-none"
            />
          </div>

          {/* Improvements */}
          <div className="space-y-3">
            <Label htmlFor="improvements" className="text-base font-medium">
              What can I improve on?
            </Label>
            <Textarea
              id="improvements"
              value={improvements}
              onChange={(e) => setImprovements(e.target.value)}
              placeholder="Your suggestions help me grow..."
              className="min-h-[100px] resize-none"
            />
          </div>

          {/* Recommendation */}
          <div className="space-y-3">
            <Label className="text-base font-medium">
              Would you recommend me to others? <span className="text-red-500">*</span>
            </Label>
            <RadioGroup value={recommend} onValueChange={setRecommend}>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes-definitely" id="yes-definitely" />
                  <Label htmlFor="yes-definitely" className="font-normal cursor-pointer">
                    Yes, definitely
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="maybe" id="maybe" />
                  <Label htmlFor="maybe" className="font-normal cursor-pointer">Maybe</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no-recommend" id="no-recommend" />
                  <Label htmlFor="no-recommend" className="font-normal cursor-pointer">No</Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Additional Comments */}
          <div className="space-y-3">
            <Label htmlFor="comments" className="text-base font-medium">
              Any additional comments or suggestions?
            </Label>
            <Textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Feel free to share any other thoughts..."
              className="min-h-[120px] resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full py-6 text-base" 
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Send Feedback"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}