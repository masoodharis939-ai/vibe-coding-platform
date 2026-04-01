"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Loader2 } from "lucide-react"

export function ApplicationForm({ className }: { className?: string }) {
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
        <h3 className="text-xl font-semibold text-foreground">Application Received!</h3>
        <p className="mt-2 text-muted-foreground max-w-md">
          Thank you for your interest in joining Suissio Holdings. Our team will review your application and reach out if there&apos;s a potential fit.
        </p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Submit Another Application
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app-name">Full Name *</Label>
          <Input id="app-name" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="app-email">Email Address *</Label>
          <Input id="app-email" type="email" placeholder="john@example.com" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app-phone">Phone Number *</Label>
          <Input id="app-phone" type="tel" placeholder="(555) 123-4567" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="app-location">City / State *</Label>
          <Input id="app-location" placeholder="New York, NY" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app-area">Area of Interest *</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select area" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="acquisitions">Acquisition Manager</SelectItem>
              <SelectItem value="analyst">Deal Analyst</SelectItem>
              <SelectItem value="sales">Sales Representative</SelectItem>
              <SelectItem value="investor-relations">Investor Relations</SelectItem>
              <SelectItem value="broker-relations">Broker Relations</SelectItem>
              <SelectItem value="market-research">Market Researcher</SelectItem>
              <SelectItem value="operations">Operations Support</SelectItem>
              <SelectItem value="deal-finder">Deal Finder</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="app-experience">Experience Level</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
              <SelectItem value="mid">Mid Level (2-5 years)</SelectItem>
              <SelectItem value="senior">Senior (5-10 years)</SelectItem>
              <SelectItem value="executive">Executive (10+ years)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="app-linkedin">LinkedIn Profile URL</Label>
        <Input id="app-linkedin" placeholder="https://linkedin.com/in/yourprofile" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="app-why">Why do you want to work with us? *</Label>
        <Textarea 
          id="app-why" 
          placeholder="Tell us about your background, what interests you about Suissio Holdings, and what you can bring to the team..."
          className="min-h-[120px] resize-none"
          required
        />
      </div>

      <div className="space-y-4">
  <div className="flex items-start space-x-3">
    <input
      id="sms-consent"
      type="checkbox"
      required
      className="mt-1 h-4 w-4 rounded border-gray-300"
    />
    <Label htmlFor="sms-consent" className="text-sm leading-6 text-muted-foreground">
      I agree to receive SMS messages from Suissio Holdings related to my application,
      customer care, appointment reminders, transaction updates, and service-related
      communications. Message frequency may vary. Message and data rates may apply.
      Reply STOP to opt out and HELP for help. Consent is not a condition of purchase.
    </Label>
  </div>

  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
    {isSubmitting ? (
      <>
        <Loader2 className="size-4 animate-spin" />
        Submitting...
      </>
    ) : (
      "Submit Application"
    )}
  </Button>

  <p className="text-xs text-muted-foreground text-center">
    By submitting this application, your information will be reviewed by Suissio Holdings
    for hiring-related purposes.
  </p>
</div>
    </form>
  )
}
