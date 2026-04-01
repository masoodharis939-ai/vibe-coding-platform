"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  MapPin, 
  Mail, 
  Phone, 
  ArrowRight, 
  CheckCircle2,
  Building2,
  DollarSign,
  Users,
  Handshake
} from "lucide-react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6 text-balance">
              Get in Touch
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Whether you have a property to sell, want to explore investment opportunities, 
              or are interested in working together, we would like to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Building2,
                  title: "Sell Property",
                  desc: "Submit your property for review",
                  href: "/sell"
                },
                {
                  icon: DollarSign,
                  title: "Invest With Us",
                  desc: "Explore investment opportunities",
                  href: "/invest"
                },
                {
                  icon: Users,
                  title: "Careers",
                  desc: "Join our acquisitions team",
                  href: "/work-with-us"
                },
                {
                  icon: Handshake,
                  title: "Partnerships",
                  desc: "Broker and referral programs",
                  href: "/investor-hunting"
                },
              ].map((item, i) => (
                <Link key={i} href={item.href}>
                  <Card className="h-full hover:border-accent/50 transition-colors cursor-pointer group">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-2">
                <h2 className="font-serif text-3xl text-foreground mb-6">
                  Contact Information
                </h2>
                <p className="text-muted-foreground mb-8">
                  Reach out to discuss real estate opportunities, investment inquiries, 
                  or any questions about working with Suissio Holdings.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Headquarters</h3>
                      <p className="text-muted-foreground">
                        Casper, Wyoming<br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">
                        management@suissioholdings.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">
                        Contact form preferred
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="mt-10 p-6 bg-card rounded-xl border">
                  <h3 className="font-semibold mb-4">Response Times</h3>
                  <p className="text-sm text-muted-foreground">
                    Our team reviews inquiries during business hours (Monday–Friday, 9AM–6PM MT). 
                    We typically respond to qualified inquiries within 1–2 business days.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-3">
                {submitted ? (
                  <Card className="border-accent/30">
                    <CardContent className="p-12 text-center">
                      <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-6" />
                      <h3 className="font-serif text-2xl mb-4">Message Received</h3>
                      <p className="text-muted-foreground mb-6">
                        Thank you for reaching out. Our team will review your message 
                        and respond as soon as possible.
                      </p>
                      <Button variant="outline" onClick={() => setSubmitted(false)}>
                        Send Another Message
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Send Us a Message</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input id="name" required placeholder="John Smith" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input id="email" type="email" required placeholder="john@example.com" />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company (Optional)</Label>
                            <Input id="company" placeholder="Your company name" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="inquiry">Inquiry Type *</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="What is your inquiry about?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="sell">Selling a Property</SelectItem>
                              <SelectItem value="invest">Investment Opportunity</SelectItem>
                              <SelectItem value="partnership">Partnership / Referral</SelectItem>
                              <SelectItem value="career">Career Inquiry</SelectItem>
                              <SelectItem value="broker">Broker Relationship</SelectItem>
                              <SelectItem value="media">Media / Press</SelectItem>
                              <SelectItem value="general">General Question</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject *</Label>
                          <Input id="subject" required placeholder="Brief description of your inquiry" />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea 
                            id="message" 
                            required
                            placeholder="Please provide details about your inquiry..."
                            rows={6}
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

  <p className="text-xs text-muted-foreground">
    Your information will be reviewed by Suissio Holdings for customer service and
    business communication purposes. View our{" "}
    <Link href="/privacy" className="underline hover:text-foreground">
      Privacy Policy
    </Link>.
  </p>

  <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
    Send Message
    <ArrowRight className="ml-2 w-4 h-4" />
  </Button>
</div>
                      </form>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Whether you are selling a property, exploring investment opportunities, or bringing us a deal, 
              we are ready to work with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/sell">
                  Submit a Property
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/invest">
                  Explore Investments
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
