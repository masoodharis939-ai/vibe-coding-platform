import Link from "next/link"
import { USStatesMap } from "@/components/us-states-map"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Building2, 
  Home, 
  Building, 
  Wrench, 
  Trash2, 
  Store, 
  Users, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  Shield,
  TrendingUp,
  Handshake,
  Target,
  DollarSign,
  MapPin,
  Zap,
  FileCheck,
  Key,
  Wallet,
  CalendarCheck,
  ArrowRight
} from "lucide-react"

const trustMetrics = [
  { value: "$16M–$20M", label: "Real Estate Acquired Annually" },
  { value: "$50K to $10M", label: "Deal Range" },
  { value: "20–200 Units", label: "Commercial Targets" },
  { value: "46 States", label: "Nationwide Coverage" },
  { value: "Fast", label: "Closings" },
  { value: "35%–45%", label: "Target Returns" },
]

const whatWeBuy = [
  { icon: Home, title: "Single Family Homes", description: "Primary residences and investment properties" },
  { icon: Building2, title: "Multifamily Properties", description: "Duplexes to large apartment complexes" },
  { icon: Users, title: "Section 8 Rentals", description: "Government-backed housing opportunities" },
  { icon: Wrench, title: "Fixer Uppers", description: "Properties needing renovation and rehab" },
  { icon: Trash2, title: "Tear-Down Opportunities", description: "Land value and redevelopment plays" },
  { icon: Store, title: "Commercial Buildings", description: "Retail, office, and industrial properties" },
  { icon: Building, title: "20–200 Unit Assets", description: "Mid-size commercial apartment complexes" },
  { icon: AlertTriangle, title: "Distressed / Value-Add", description: "Underperforming assets with upside potential" },
]

const whyWorkWithUs = [
  { icon: Clock, title: "Fast Review & Underwriting", description: "Quick evaluation of deals and opportunities" },
  { icon: Target, title: "Flexible Acquisition Strategies", description: "Creative structures that work for all parties" },
  { icon: Handshake, title: "Strong Capital Partnerships", description: "Relationships with investors and funding sources" },
  { icon: MapPin, title: "Nationwide Reach", description: "Operating across 46 U.S. states" },
  { icon: Shield, title: "Section 8 & Value-Add Expertise", description: "Specialized knowledge in high-demand sectors" },
  { icon: TrendingUp, title: "Investor-Minded Process", description: "Decisions driven by sound investment principles" },
]

const howItWorks = [
  { step: 1, icon: DollarSign, title: "Calculate", description: "Estimate potential returns with our calculator" },
  { step: 2, icon: MapPin, title: "Choose a City", description: "Select your target market and location" },
  { step: 3, icon: CalendarCheck, title: "Schedule", description: "Book an appointment with our team" },
  { step: 4, icon: FileCheck, title: "Review Proposal", description: "Evaluate the opportunity and terms" },
  { step: 5, icon: Key, title: "Sign & Secure", description: "Lock in the asset with agreements" },
  { step: 6, icon: Wallet, title: "Secure Funding", description: "Finalize financing and capital" },
  { step: 7, icon: CheckCircle2, title: "Collect Rent", description: "Start receiving income in ~60 days" },
]

export default function HomePage() {
  return (
    <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <span className="size-1.5 rounded-full bg-gold animate-pulse" />
                Casper, Wyoming-Based Acquisitions Firm
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Nationwide Real Estate Acquisitions, Built for Speed and Scale
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                Suissio Holdings is a real estate acquisitions firm specializing in single-family, multifamily, Section 8, value-add, distressed, teardown, and commercial properties across the United States.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <Link href="/sell">Submit a Deal</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/invest">Invest With Us</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contact">Book a Call</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Metrics */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {trustMetrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <p className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
                </div>
              ))}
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
                We acquire properties across multiple asset classes, from single-family homes to large commercial complexes.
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

        {/* Deal Criteria */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Deal Criteria
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We evaluate opportunities based on clear acquisition parameters, seeking assets with strong fundamentals or value-creation potential.
                </p>
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Purchase Range: $50,000 – $10,000,000</p>
                      <p className="text-sm text-muted-foreground">Flexible deal sizes from starter properties to major assets</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Commercial: 20–200 Units</p>
                      <p className="text-sm text-muted-foreground">Targeting mid-size apartment communities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Off-Market, Distressed & Value-Add</p>
                      <p className="text-sm text-muted-foreground">Underperforming assets with repositioning potential</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Strong Cash Flow or Rental Upside</p>
                      <p className="text-sm text-muted-foreground">Properties with income potential or rent growth opportunity</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/5 to-gold/10 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Annual Acquisition Volume</p>
                    <p className="mt-2 font-serif text-5xl font-bold text-foreground sm:text-6xl">$16M–$20M</p>
                    <p className="mt-2 text-muted-foreground">in real estate per year</p>
                    <Button className="mt-6" asChild>
                      <Link href="/sell">
                        Submit Your Deal
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Work With Suissio Holdings
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We bring institutional-level expertise with the agility and responsiveness of a focused acquisitions team.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whyWorkWithUs.map((item, index) => (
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

        {/* States We Operate In */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                States We Operate In
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We acquire properties across the continental United States, with active operations in 46 states.
              </p>
            </div>
            <div className="mt-12">
              <USStatesMap />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process takes you from opportunity identification to rental income collection.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
              {howItWorks.map((item, index) => (
                <div key={index} className="relative text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-gold bg-gold/10">
                    <item.icon className="size-6 text-gold" />
                  </div>
                  <div className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground text-sm">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-primary py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              <Card className="border-primary-foreground/10 bg-primary-foreground/5 text-primary-foreground">
                <CardContent className="pt-6">
                  <Zap className="size-8 text-gold" />
                  <h3 className="mt-4 font-serif text-xl font-semibold">Looking to sell a property?</h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">
                    Get a fast, fair evaluation of your property and explore acquisition options.
                  </p>
                  <Button variant="secondary" className="mt-6 w-full bg-gold text-gold-foreground hover:bg-gold/90" asChild>
                    <Link href="/sell">Sell to Us</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-primary-foreground/10 bg-primary-foreground/5 text-primary-foreground">
                <CardContent className="pt-6">
                  <TrendingUp className="size-8 text-gold" />
                  <h3 className="mt-4 font-serif text-xl font-semibold">Looking to invest?</h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">
                    Explore opportunities with targeted returns of 35%–45% annually.
                  </p>
                  <Button variant="secondary" className="mt-6 w-full bg-gold text-gold-foreground hover:bg-gold/90" asChild>
                    <Link href="/invest">Invest Now</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-primary-foreground/10 bg-primary-foreground/5 text-primary-foreground">
                <CardContent className="pt-6">
                  <Handshake className="size-8 text-gold" />
                  <h3 className="mt-4 font-serif text-xl font-semibold">Looking to bring us a deal?</h3>
                  <p className="mt-2 text-sm text-primary-foreground/70">
                    Agents, brokers, and wholesalers - let&apos;s work together on opportunities.
                  </p>
                  <Button variant="secondary" className="mt-6 w-full bg-gold text-gold-foreground hover:bg-gold/90" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
    </main>
  )
}
