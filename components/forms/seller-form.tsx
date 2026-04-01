"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle2, Loader2 } from "lucide-react"

export function SellerForm({ className }: { className?: string }) {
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
        <h3 className="text-xl font-semibold text-foreground">Property Submitted!</h3>
        <p className="mt-2 text-muted-foreground max-w-md">
          Our acquisitions team will review your property details and reach out within 24-48 business hours to discuss next steps.
        </p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={() => setIsSubmitted(false)}
        >
          Submit Another Property
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="seller-name">Full Name *</Label>
          <Input id="seller-name" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="seller-email">Email Address *</Label>
          <Input id="seller-email" type="email" placeholder="john@example.com" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="seller-phone">Phone Number *</Label>
        <Input id="seller-phone" type="tel" placeholder="(555) 123-4567" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="property-address">Property Address *</Label>
        <Input id="property-address" placeholder="123 Main St, City, State ZIP" required />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="property-type">Property Type *</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single-family">Single Family Home</SelectItem>
              <SelectItem value="multifamily">Multifamily (2-4 Units)</SelectItem>
              <SelectItem value="multifamily-large">Multifamily (5+ Units)</SelectItem>
              <SelectItem value="commercial">Commercial Building</SelectItem>
              <SelectItem value="mixed-use">Mixed Use</SelectItem>
              <SelectItem value="land">Land / Lot</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="property-condition">Property Condition</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="excellent">Excellent / Move-in Ready</SelectItem>
              <SelectItem value="good">Good / Minor Repairs</SelectItem>
              <SelectItem value="fair">Fair / Needs Work</SelectItem>
              <SelectItem value="poor">Poor / Major Repairs</SelectItem>
              <SelectItem value="teardown">Tear-Down Candidate</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label>Occupancy Status *</Label>
        <RadioGroup defaultValue="vacant" className="flex flex-wrap gap-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="vacant" id="vacant" />
            <Label htmlFor="vacant" className="font-normal cursor-pointer">Vacant</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="owner-occupied" id="owner-occupied" />
            <Label htmlFor="owner-occupied" className="font-normal cursor-pointer">Owner Occupied</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="tenant-occupied" id="tenant-occupied" />
            <Label htmlFor="tenant-occupied" className="font-normal cursor-pointer">Tenant Occupied</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="asking-price">Asking Price</Label>
          <Input id="asking-price" placeholder="$250,000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="current-rent">Current Rent (if applicable)</Label>
          <Input id="current-rent" placeholder="$1,500/month" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="timeline-sell">Timeline to Sell</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select timeline" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="asap">ASAP</SelectItem>
            <SelectItem value="30-days">Within 30 days</SelectItem>
            <SelectItem value="60-days">Within 60 days</SelectItem>
            <SelectItem value="90-days">Within 90 days</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="property-notes">Additional Notes</Label>
        <Textarea 
          id="property-notes" 
          placeholder="Any additional details about the property, situation, or timeline..."
          className="min-h-[100px] resize-none"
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
