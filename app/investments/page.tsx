import { Metadata } from "next"
import Link from "next/link"
import { InvestmentCalculator } from "@/components/investment-calculator"
import { InvestorForm } from "@/components/forms/investor-form"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Calculator,
  MapPin,
  CalendarCheck,
  FileCheck,
  Key,
  Wallet,
  CheckCircle2,
  TrendingUp,
  Building2,
  Shield,
  Clock,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Investment Calculator | Suissio Holdings",
  description: "Calculate your potential returns with our interactive investment calculator. Explore real estate investment opportunities with Suissio Holdings.",
}

const stages = [
  { step: 1, icon: Calculator, title: "Calculate Your Return", description: "Use our calculator to estimate potential returns based on your investment profile" },
  { step: 2, icon: MapPin, title: "Choose a City or Market", description: "Select target markets that align with your investment strategy" },
  { step: 3, icon: CalendarCheck, title: "Schedule an Appointment", description: "Book a call with our team to discuss specific opportunities" },
  { step: 4, icon: FileCheck, title: "Review the Proposal", description: "Evaluate deal specifics, projections, and documentation" },
  { step: 5, icon: Key, title: "Sign and Secure the Asset", description: "Formalize the investment and lock in the opportunity" },
  { step: 6, icon: Wallet, title: "Secure Funding", description: "Complete financing and fund the transaction" },
  { step: 7, icon: CheckCircle2, title: "Collect Rent (~60 Days)", description: "Begin participating in rental income and cash flow" },
]

const howToInvest = [
  { title: "Submit Investor Form", description: "Provide your investment profile and preferences" },
  { title: "Speak With Our Team", description: "Discuss your goals and review available opportunities" },
  { title: "Review Markets & Opportunities", description: "Evaluate specific deals with detailed analysis" },
  { title: "Select a Proposal", description: "Choose the investment that best fits your criteria" },
  { title: "Finalize Documents", description: "Complete all necessary paperwork and agreements" },
  { title: "Fund the Transaction", description: "Deploy capital and close the investment" },
  { title: "Participate in Returns", description: "Begin receiving income and building equity" },
]

export default function InvestmentsPage() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <Calculator className="size-4" />
                Investment Tools
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Explore Our Investment Opportunities
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
                Use our interactive calculator to estimate potential returns and understand the investment process from start to finish.
              </p>
            </div>
          </div>
        </section>

        {/* Investment Overview */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Investment Overview
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Suissio Holdings offers structured real estate investment opportunities focused on value creation and income generation. Our approach combines rigorous underwriting with strategic property selection.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                      <TrendingUp className="size-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Target Returns</p>
                      <p className="text-sm text-muted-foreground">35%–45% annually</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                      <Building2 className="size-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Asset-Backed</p>
                      <p className="text-sm text-muted-foreground">Real estate secured</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                      <Shield className="size-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Value-Add Focus</p>
                      <p className="text-sm text-muted-foreground">Strategic improvements</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                      <Clock className="size-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">~60 Day Income</p>
                      <p className="text-sm text-muted-foreground">Fast cash flow start</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-gold/10 to-emerald/10 p-8">
                <div className="text-center">
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Annual Acquisition Volume</p>
                  <p className="mt-2 font-serif text-5xl font-bold text-foreground">$16M–$20M</p>
                  <p className="mt-2 text-muted-foreground">in real estate per year</p>
                  <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <Button asChild>
                      <Link href="/invest">
                        Start Investing
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/contact">Book a Call</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <section id="calculator" className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Annual Return Calculator
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Estimate your potential returns based on investment amount, target return rate, and investment period.
              </p>
            </div>
            <div className="mx-auto max-w-4xl">
              <InvestmentCalculator />
            </div>
          </div>
        </section>

        {/* Stages of Investment */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Stages of Investment
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                From initial calculation to collecting rental income, here&apos;s your investment journey.
              </p>
            </div>
            <div className="mt-12">
              <div className="relative">
                {/* Connection line */}
                <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />
                
                <div className="space-y-8 lg:space-y-0">
                  {stages.map((stage, index) => (
                    <div 
                      key={index}
                      className={`relative flex flex-col lg:flex-row lg:items-center ${
                        index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      }`}
                    >
                      {/* Content */}
                      <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                        <Card className="inline-block w-full border-border/50 lg:max-w-md">
                          <CardContent className="pt-6">
                            <div className={`flex items-center gap-4 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold/10">
                                <stage.icon className="size-6 text-gold" />
                              </div>
                              <div className={index % 2 === 0 ? 'lg:text-right' : ''}>
                                <h3 className="font-semibold text-foreground">{stage.title}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Center step number */}
                      <div className="absolute left-1/2 hidden -translate-x-1/2 lg:flex">
                        <div className="flex size-10 items-center justify-center rounded-full border-4 border-background bg-gold text-sm font-bold text-gold-foreground">
                          {stage.step}
                        </div>
                      </div>
                      
                      {/* Spacer for the other side */}
                      <div className="hidden flex-1 lg:block" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Invest */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  How to Invest
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Our streamlined process makes it easy to go from initial interest to active investment.
                </p>
                <div className="mt-8 space-y-4">
                  {howToInvest.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-gold-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                    Submit Your Investor Inquiry
                  </h3>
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
              <strong>Important Disclaimer:</strong> Calculator results and target returns are illustrative estimates only and do not constitute guarantees. 
              Actual investment performance depends on deal structure, market conditions, execution, and other risk factors. 
              Investment opportunities are subject to review, underwriting, and applicable legal requirements. 
              Past performance does not guarantee future results.
            </p>
          </div>
        </section>
    </main>
  )
}
