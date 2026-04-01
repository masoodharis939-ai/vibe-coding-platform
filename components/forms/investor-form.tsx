"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle2, Loader2 } from "lucide-react"

export function InvestorForm({ className }: { className?: string }) {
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
        <h3 className="text-xl font-semibold text-foreground">Thank You for Your Interest!</h3>
        <p className="mt-2 text-muted-foreground max-w-md">
          Our investor relations team will review your submission and reach out to discuss opportunities that match your investment profile.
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
          <Label htmlFor="investor-name">Full Name *</Label>
          <Input id="investor-name" placeholder="John Smith" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="investor-email">Email Address *</Label>
          <Input id="investor-email" type="email" placeholder="john@example.com" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="investor-phone">Phone Number *</Label>
          <Input id="investor-phone" type="tel" placeholder="(555) 123-4567" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="investor-location">City / State</Label>
          <Input id="investor-location" placeholder="New York, NY" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="investment-range">Investment Range *</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
              <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
              <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
              <SelectItem value="500k-1m">$500,000 - $1,000,000</SelectItem>
              <SelectItem value="1m+">$1,000,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="timeline">Timeline to Invest</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select timeline" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="immediate">Immediately</SelectItem>
              <SelectItem value="30-days">Within 30 days</SelectItem>
              <SelectItem value="90-days">Within 90 days</SelectItem>
              <SelectItem value="6-months">Within 6 months</SelectItem>
              <SelectItem value="exploring">Just exploring</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="asset-type">Preferred Asset Type</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select asset type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="single-family">Single Family Homes</SelectItem>
            <SelectItem value="multifamily">Multifamily Properties</SelectItem>
            <SelectItem value="section-8">Section 8 Rentals</SelectItem>
            <SelectItem value="commercial">Commercial Buildings</SelectItem>
            <SelectItem value="value-add">Value-Add / Distressed</SelectItem>
            <SelectItem value="flexible">Flexible / Open to Options</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>Are you an accredited investor? *</Label>
        <RadioGroup defaultValue="no" className="flex gap-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="yes" id="accredited-yes" />
            <Label htmlFor="accredited-yes" className="font-normal cursor-pointer">Yes</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="no" id="accredited-no" />
            <Label htmlFor="accredited-no" className="font-normal cursor-pointer">No</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="unsure" id="accredited-unsure" />
            <Label htmlFor="accredited-unsure" className="font-normal cursor-pointer">Not Sure</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="investor-message">Additional Information</Label>
        <Textarea 
          id="investor-message" 
          placeholder="Tell us about your investment goals, experience, or any questions you have..."
          className="min-h-[100px] resize-none"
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
      I agree to receive SMS messages from Suissio Holdings related to my investor inquiry,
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
      "Submit Investor Inquiry"
    )}
  </Button>

  <p className="text-xs text-muted-foreground text-center">
    By submitting this form, your information will be reviewed by Suissio Holdings for investor relations purposes.
  </p>
</div>
    </form>
  )
}
