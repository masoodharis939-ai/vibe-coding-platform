"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Loader2 } from "lucide-react"

export function WebinarForm({ className }: { className?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className={`flex flex-col items-center justify-center py-12 text-center ${className}`}>
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald/10 mb-4">
          <CheckCircle2 className="size-8 text-emerald" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">You&apos;re Registered!</h3>
        <p className="mt-2 text-muted-foreground max-w-md">
          Thank you for registering. We&apos;ll send you details about the upcoming webinar session to your email.
        </p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Register Another Email
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="webinar-name">Full Name *</Label>
          <Input id="webinar-name" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="webinar-email">Email Address *</Label>
          <Input id="webinar-email" type="email" placeholder="john@example.com" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="webinar-phone">Phone Number</Label>
        <Input id="webinar-phone" type="tel" placeholder="(555) 123-4567" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="webinar-experience">Experience Level *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Select your experience level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner - Just starting out</SelectItem>
            <SelectItem value="some">Some Experience - 1-2 years</SelectItem>
            <SelectItem value="intermediate">Intermediate - 2-5 years</SelectItem>
            <SelectItem value="experienced">Experienced - 5+ years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="webinar-learn">What do you want to learn? *</Label>
        <Textarea 
          id="webinar-learn" 
          placeholder="Tell us what topics you're most interested in learning about..."
          className="min-h-[100px] resize-none"
          required
        />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Registering...
          </>
        ) : (
          "Register for Webinar"
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        By registering, you agree to receive webinar information and related communications from Suissio Holdings.
      </p>
    </form>
  )
}
