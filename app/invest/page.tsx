import { Metadata } from "next"
import Link from "next/link"
import { InvestorForm } from "@/components/forms/investor-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { 
  TrendingUp, 
  Shield, 
  Handshake, 
  Target, 
  DollarSign,
  CheckCircle2,
  Calculator,
  Clock,
  Building2,
  PiggyBank,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Invest With Us | Suissio Holdings",
  description: "Invest in real estate opportunities with Suissio Holdings. We target 35-45% annual returns on qualified opportunities through structured real estate investments.",
}

const whyInvest = [
  {
    icon: TrendingUp,
    title: "Targeted Returns of 35%–45%",
    description: "Our investment opportunities are structured to aim for strong annualized returns on qualified deals."
  },
  {
    icon: Building2,
    title: "Real Estate-Backed",
    description: "Every opportunity is secured by tangible real estate assets with clear value and income potential."
  },
  {
    icon: Shield,
    title: "Structured & Transparent",
    description: "Clear documentation, underwriting, and ongoing communication throughout the investment lifecycle."
  },
  {
    icon: Target,
    title: "Value-Add Focus",
    description: "We target properties with repositioning potential, creating value through strategic improvements."
  },
  {
    icon: Handshake,
    title: "Funding Assistance",
    description: "We help investors secure financing and structure deals for optimal capital deployment."
  },
  {
    icon: Clock,
    title: "Accelerated Deployment",
    description: "Our established deal flow means faster capital deployment into qualified opportunities."
  },
]

const process = [
  { step: 1, title: "Submit Inquiry", description: "Fill out our investor form with your investment profile and goals." },
  { step: 2, title: "Initial Call", description: "Speak with our team to discuss opportunities that match your criteria." },
  { step: 3, title: "Review Opportunities", description: "Evaluate specific deals with detailed underwriting and projections." },
  { step: 4, title: "Select & Commit", description: "Choose the opportunity that fits and formalize your commitment." },
  { step: 5, title: "Fund & Close", description: "Complete funding and close the transaction with our support." },
  { step: 6, title: "Receive Returns", description: "Begin participating in cash flow and value appreciation." },
]

const faqs = [
  {
    question: "What types of investments do you offer?",
    answer: "We offer investment opportunities across multiple asset classes including single-family homes, multifamily properties, Section 8 rentals, value-add projects, and commercial buildings. Each opportunity is structured based on deal specifics and investor preferences."
  },
  {
    question: "How are returns structured?",
    answer: "Returns vary by deal type and structure. Many of our modeled opportunities aim for 35%–45% annual return profiles depending on risk profile, funding structure, and market conditions. Returns may come from rental income, property appreciation, or a combination of both."
  },
  {
    question: "Do you help secure funding?",
    answer: "Yes, we work with investors to identify funding sources and structure deals optimally. We have relationships with lenders and capital partners to help facilitate transactions."
  },
  {
    question: "What is the minimum investment amount?",
    answer: "Investment minimums vary by opportunity. Typical entry points range from $50,000 to $250,000 depending on the specific deal structure and asset type."
  },
  {
    question: "Do I need to be an accredited investor?",
    answer: "While some opportunities may require accredited investor status, we work with both accredited and non-accredited investors depending on the deal structure and applicable regulations."
  },
  {
    question: "How do I get started?",
    answer: "Complete our investor inquiry form below, and a member of our team will reach out to discuss your investment goals and current opportunities that may be a good fit."
  },
]

export default function InvestPage() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <PiggyBank className="size-4" />
                Investment Opportunities
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Invest in Real Estate Opportunities with Suissio Holdings
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                We offer structured real estate investment opportunities targeting strong returns. Partner with us to access high-potential acquisitions backed by tangible assets.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <Link href="/investments">
                    <Calculator className="size-4" />
                    Calculate Returns
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <a href="#investor-form">Start Investing</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Target Return Banner */}
        <section className="border-b border-border bg-gold/5 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center gap-4 text-center md:flex-row md:gap-12">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Target Annual Return Profile</p>
                <p className="mt-1 font-serif text-4xl font-bold text-foreground sm:text-5xl">35%–45%</p>
              </div>
              <div className="hidden h-16 w-px bg-border md:block" />
              <div className="max-w-md text-sm text-muted-foreground">
                <p>
                  Many of our modeled opportunities are structured to aim for these return profiles depending on deal type, risk profile, and funding structure.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Invest */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Invest With Us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Access institutional-quality real estate opportunities with the personalized attention and flexibility of a focused firm.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whyInvest.map((item, index) => (
                <Card key={index} className="border-border/50 bg-card">
                  <CardContent className="pt-6">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-gold/10">
                      <item.icon className="size-6 text-gold" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Investment Process */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How the Process Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                From initial inquiry to receiving returns, we guide you through every step of the investment process.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {process.map((item, index) => (
                <div key={index} className="relative rounded-xl border border-border bg-card p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground font-bold">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculator CTA */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Card className="border-gold/20 bg-gradient-to-br from-gold/5 to-emerald/5">
              <CardContent className="p-8 sm:p-12">
                <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gold/10">
                    <Calculator className="size-8 text-gold" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      Calculate Your Potential Returns
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      Use our interactive calculator to estimate potential returns based on investment amount, target return rates, and investment period.
                    </p>
                  </div>
                  <Button size="lg" asChild className="shrink-0">
                    <Link href="/investments">
                      Open Calculator
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Common questions about investing with Suissio Holdings.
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

        {/* Investor Form */}
        <section id="investor-form" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Start Your Investment Journey
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Complete the form below and our investor relations team will reach out to discuss opportunities.
                </p>
              </div>
              <Card className="mt-12 border-border/50">
                <CardContent className="pt-6">
                  <InvestorForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-border py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs text-muted-foreground leading-relaxed text-center max-w-4xl mx-auto">
              <strong>Important Disclaimer:</strong> Investment opportunities involve risk and are not suitable for all investors. 
              Target returns are illustrative projections based on modeled scenarios and do not constitute guarantees. 
              Actual performance depends on deal structure, market conditions, execution, and other risk factors. 
              Investment opportunities are subject to review, underwriting, and applicable legal requirements. 
              Past performance does not guarantee future results. Consult with qualified financial and legal advisors before making investment decisions.
            </p>
          </div>
        </section>
    </main>
  )
}
