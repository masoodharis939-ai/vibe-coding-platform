import { Metadata } from "next"
import Link from "next/link"
import { SellerForm } from "@/components/forms/seller-form"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { 
  Home,
  Building2,
  Users,
  Wrench,
  Trash2,
  Store,
  Building,
  AlertTriangle,
  FileSearch,
  CheckCircle2,
  FileCheck,
  Handshake,
  Clock,
  Zap,
  Shield,
  DollarSign,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Sell Your Property | Suissio Holdings",
  description: "Sell your property to Suissio Holdings. We buy single-family homes, multifamily, commercial, distressed properties, and more. Fast evaluations and efficient closings.",
}

const whatWeBuy = [
  { icon: Home, title: "Single Family Homes", description: "Primary residences and investment SFRs" },
  { icon: Building2, title: "Multifamily Properties", description: "Duplexes to apartment buildings" },
  { icon: Users, title: "Section 8 Rentals", description: "Government-backed housing assets" },
  { icon: Wrench, title: "Fixer Uppers", description: "Properties needing renovation" },
  { icon: Trash2, title: "Tear-Down Opportunities", description: "Land and redevelopment plays" },
  { icon: Store, title: "Commercial Buildings", description: "Retail, office, and industrial" },
  { icon: Building, title: "20–200 Unit Assets", description: "Mid-size apartment complexes" },
  { icon: AlertTriangle, title: "Distressed Properties", description: "Underperforming and troubled assets" },
]

const howSellingWorks = [
  { step: 1, icon: FileSearch, title: "Submit Property Details", description: "Fill out our property submission form with key information about your property." },
  { step: 2, icon: CheckCircle2, title: "We Review the Opportunity", description: "Our acquisitions team evaluates the property against our investment criteria." },
  { step: 3, icon: FileCheck, title: "Assess Fit & Structure", description: "We determine if the property fits our portfolio and how to structure the deal." },
  { step: 4, icon: Handshake, title: "Receive Our Offer", description: "If it&apos;s a match, we present an offer or discuss next steps." },
  { step: 5, icon: DollarSign, title: "Close Efficiently", description: "We move toward closing quickly on qualified properties." },
]

const whySellToUs = [
  { icon: Zap, title: "Fast Evaluations", description: "Quick turnaround on property review and initial assessment" },
  { icon: Clock, title: "Efficient Underwriting", description: "Streamlined process to evaluate and make decisions" },
  { icon: Shield, title: "Flexible Timelines", description: "We work with your schedule and situation requirements" },
  { icon: CheckCircle2, title: "Problem-Solving Approach", description: "Creative solutions for complex property situations" },
  { icon: Handshake, title: "Professional Process", description: "Clear communication and straightforward dealings" },
  { icon: DollarSign, title: "Fair Offers", description: "Market-informed pricing based on thorough analysis" },
]

const faqs = [
  {
    question: "What kinds of properties do you buy?",
    answer: "We buy a wide range of properties including single-family homes, multifamily buildings, Section 8 rentals, fixer-uppers, tear-down opportunities, commercial buildings, and distressed properties. Our acquisition range spans from $50,000 to $10,000,000."
  },
  {
    question: "Do you buy distressed properties?",
    answer: "Yes, we actively seek distressed and value-add properties. These include properties with deferred maintenance, occupancy issues, management challenges, or other situations that create repositioning opportunities."
  },
  {
    question: "How quickly can you close?",
    answer: "We work to move quickly on qualified properties. While exact timelines depend on deal specifics and due diligence requirements, we aim to create a smooth, efficient closing process. Many transactions can be completed in 30-60 days or less."
  },
  {
    question: "What information do you need from sellers?",
    answer: "We typically need property address, type, condition, occupancy status, asking price, current rent (if applicable), and timeline to sell. Additional details about the property situation help us evaluate opportunities faster."
  },
  {
    question: "Do you work with agents and brokers?",
    answer: "Absolutely. We work with real estate agents, brokers, and wholesalers regularly. If you have a deal to bring us, we welcome the opportunity to evaluate it."
  },
  {
    question: "What if my property has problems?",
    answer: "We specialize in properties others might pass on. Whether it&apos;s deferred maintenance, title issues, tenant situations, or other challenges, we have experience navigating complex property situations."
  },
]

export default function SellPage() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <Home className="size-4" />
                Property Sellers
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Sell Your Property to Suissio Holdings
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                We buy real estate quickly, directly, and with a solutions-first approach. Whether you&apos;re an owner, agent, or broker, we make the selling process straightforward.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <a href="#seller-form">Submit Your Property</a>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contact">Speak With Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* What We Buy */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What We Buy
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We acquire properties across multiple asset classes and conditions. If you have real estate, we want to hear about it.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whatWeBuy.map((item, index) => (
                <Card key={index} className="group border-border/50 bg-card transition-all duration-300 hover:border-gold/30 hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-muted group-hover:bg-gold/10 transition-colors">
                      <item.icon className="size-6 text-muted-foreground group-hover:text-gold transition-colors" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How Selling Works */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How Selling Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our straightforward process takes your property from submission to closing with minimal friction.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {howSellingWorks.map((item, index) => (
                <div key={index} className="relative text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full border-2 border-gold bg-card">
                    <item.icon className="size-7 text-gold" />
                  </div>
                  <div className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:translate-x-6">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How Fast We Close */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Efficient Closings on Qualified Properties
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We work to move quickly on properties that meet our acquisition criteria. Our streamlined process and experienced team allow us to evaluate deals fast and close efficiently.
                </p>
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Zap className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Fast Evaluations</p>
                      <p className="text-sm text-muted-foreground">Quick initial review and feedback on submitted properties</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <FileCheck className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Efficient Underwriting</p>
                      <p className="text-sm text-muted-foreground">Streamlined due diligence and decision-making</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Clock className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Flexible Timelines</p>
                      <p className="text-sm text-muted-foreground">We adapt to seller needs and property-specific requirements</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Handshake className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Smooth Closing Process</p>
                      <p className="text-sm text-muted-foreground">Clear communication and professional execution</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-gold/10 to-emerald/10 p-8 lg:p-12">
                <div className="text-center">
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Purchase Range</p>
                  <p className="mt-2 font-serif text-4xl font-bold text-foreground sm:text-5xl">$50K – $10M</p>
                  <p className="mt-2 text-muted-foreground">per property</p>
                  <div className="mt-6 h-px w-full bg-border" />
                  <p className="mt-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">Commercial Targets</p>
                  <p className="mt-2 font-serif text-4xl font-bold text-foreground sm:text-5xl">20–200 Units</p>
                  <p className="mt-2 text-muted-foreground">apartment complexes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Sell To Us */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Sell to Suissio Holdings
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We bring a professional, solutions-oriented approach to every property acquisition.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whySellToUs.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <item.icon className="size-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Common questions about selling your property to us.
                </p>
              </div>
              <Accordion type="single" collapsible className="mt-12">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Seller Form */}
        <section id="seller-form" className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Submit Your Property
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Fill out the form below and our acquisitions team will review your property.
                </p>
              </div>
              <Card className="mt-12 border-border/50">
                <CardContent className="pt-6">
                  <SellerForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
              <div>
                <h3 className="font-serif text-2xl font-bold text-primary-foreground">
                  Have a deal to discuss?
                </h3>
                <p className="mt-2 text-primary-foreground/70">
                  Whether you&apos;re an agent, broker, or wholesaler, we want to hear about your opportunity.
                </p>
              </div>
              <Button size="lg" variant="secondary" asChild className="shrink-0 bg-gold text-gold-foreground hover:bg-gold/90">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
    </main>
  )
}
