"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, DollarSign, Users, Handshake, ArrowRight, Sparkles } from "lucide-react"

export default function InvestorHuntingPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(180,160,120,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Referral Program
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6 text-balance">
              Get Paid for Bringing Us Investors
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Suissio Holdings offers strong referral compensation for qualified investor introductions. 
              Turn your network into opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* Compensation Highlight */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-accent/30 bg-gradient-to-br from-accent/5 to-transparent">
              <CardContent className="p-8 md:p-12 text-center">
                <DollarSign className="w-16 h-16 text-accent mx-auto mb-6" />
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                  $10,000 – $15,000 Average Referral Compensation
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Depending on the relationship structure and transaction terms, we pay meaningful referral 
                  compensation for qualified investor introductions that result in closed partnerships.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Perfect For Relationship Builders
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                If you have connections to individuals interested in real estate investment, 
                this program is designed for you.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: "Networkers", desc: "Those with extensive professional networks" },
                { icon: Handshake, title: "Brokers", desc: "Financial advisors and brokers with investor clients" },
                { icon: DollarSign, title: "Connectors", desc: "Business professionals who know high-net-worth individuals" },
                { icon: Sparkles, title: "Entrepreneurs", desc: "Business owners with investor relationships" },
              ].map((item, i) => (
                <Card key={i} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground text-center mb-12">
              How the Referral Process Works
            </h2>
            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Submit Your Information",
                  desc: "Complete the referral form below with your details and information about your investor contact."
                },
                {
                  step: "02",
                  title: "Tell Us About the Investor",
                  desc: "Share relevant details about the potential investor, including their investment interests and capacity."
                },
                {
                  step: "03",
                  title: "We Review the Fit",
                  desc: "Our team evaluates the introduction and determines alignment with our current investment opportunities."
                },
                {
                  step: "04",
                  title: "Referral Compensation Paid",
                  desc: "If the introduction becomes a qualified investor relationship and closes according to terms, referral compensation is paid as agreed."
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xl">{item.step}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground mb-12">
              Why Partner With Suissio Holdings
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: DollarSign,
                  title: "Meaningful Compensation",
                  desc: "Earn $10,000–$15,000 average on qualified investor relationships"
                },
                {
                  icon: CheckCircle2,
                  title: "Simple Process",
                  desc: "Straightforward referral structure with clear terms"
                },
                {
                  icon: Handshake,
                  title: "Professional Partnership",
                  desc: "Work with an established real estate acquisitions firm"
                },
              ].map((item, i) => (
                <div key={i} className="text-primary-foreground">
                  <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Referral Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Submit a Referral
              </h2>
              <p className="text-muted-foreground">
                Tell us about yourself and the potential investor you would like to introduce.
              </p>
            </div>

            {submitted ? (
              <Card className="border-accent/30">
                <CardContent className="p-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" />
                  <h3 className="font-serif text-2xl mb-4">Referral Submitted Successfully</h3>
                  <p className="text-muted-foreground">
                    Thank you for your submission. Our team will review the referral information 
                    and be in touch regarding next steps.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Referral Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Full Name *</Label>
                        <Input id="name" required placeholder="John Smith" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Your Email *</Label>
                        <Input id="email" type="email" required placeholder="john@example.com" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Your Phone *</Label>
                        <Input id="phone" type="tel" required placeholder="(555) 123-4567" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Your City / State</Label>
                        <Input id="location" placeholder="Denver, CO" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="relationship">How Do You Know the Investor? *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select relationship type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal">Personal Friend / Family</SelectItem>
                          <SelectItem value="professional">Professional Contact</SelectItem>
                          <SelectItem value="client">Current / Former Client</SelectItem>
                          <SelectItem value="business">Business Partner</SelectItem>
                          <SelectItem value="network">Professional Network</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="capacity">Estimated Investor Capacity *</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select estimated investment range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50-100">$50,000 – $100,000</SelectItem>
                          <SelectItem value="100-250">$100,000 – $250,000</SelectItem>
                          <SelectItem value="250-500">$250,000 – $500,000</SelectItem>
                          <SelectItem value="500-1m">$500,000 – $1,000,000</SelectItem>
                          <SelectItem value="1m+">$1,000,000+</SelectItem>
                          <SelectItem value="unknown">Unknown / Not Sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea 
                        id="notes" 
                        placeholder="Any additional context about the investor or your relationship that would be helpful..."
                        rows={4}
                      />
                    </div>

                    <p className="text-xs text-muted-foreground">
                      By submitting this form, you acknowledge that referral compensation is subject to the 
                      investor becoming a qualified partner and completing a transaction according to agreed terms. 
                      All referral arrangements are subject to review and documentation.
                    </p>

                    <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      Submit Referral
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
