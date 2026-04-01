"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Loader2 } from "lucide-react"

interface ContactFormProps {
  variant?: "default" | "investor" | "seller"
  className?: string
}

export function ContactForm({ variant = "default", className }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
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
        <h3 className="text-xl font-semibold text-foreground">Thank You!</h3>
        <p className="mt-2 text-muted-foreground max-w-md">
          We received your information and will be in touch shortly. Our team typically responds within 24-48 business hours.
        </p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Submit Another Inquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input id="email" type="email" placeholder="john@example.com" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">City / State</Label>
          <Input id="location" placeholder="Casper, WY" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="inquiry-type">Inquiry Type *</Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Select inquiry type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="invest">I want to invest</SelectItem>
            <SelectItem value="sell">I want to sell a property</SelectItem>
            <SelectItem value="deal">I have a deal to submit</SelectItem>
            <SelectItem value="career">Career opportunities</SelectItem>
            <SelectItem value="partnership">Partnership inquiry</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea 
          id="message" 
          placeholder="Tell us about your inquiry..."
          className="min-h-[120px] resize-none"
        />
      </div>

     <div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea 
    id="message" 
    placeholder="Tell us about your inquiry..."
    className="min-h-[120px] resize-none"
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
      I agree to receive SMS messages from Suissio Holdings related to my inquiry,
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
      "Submit Inquiry"
    )}
  </Button>

  <p className="text-xs text-muted-foreground text-center">
    By submitting this form, your information will be reviewed by Suissio Holdings for
    customer service and business communication purposes.
  </p>
</div>
    </form>
  )
}
