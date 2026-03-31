import { Metadata } from "next"
import Link from "next/link"
import { USStatesMap } from "@/components/us-states-map"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Building2,
  Zap,
  Shield,
  Target,
  Brain,
  Handshake,
  Users,
  Home,
  TrendingUp,
  MapPin,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Suissio Holdings",
  description: "Learn about Suissio Holdings - a Casper, Wyoming-based real estate acquisitions firm acquiring $16M-$20M in real estate annually across 46 U.S. states.",
}

const values = [
  { icon: Zap, title: "Speed", description: "We move quickly on opportunities and decisions" },
  { icon: Shield, title: "Integrity", description: "Honest, transparent dealings in every transaction" },
  { icon: Target, title: "Opportunity", description: "Finding value where others don&apos;t look" },
  { icon: Brain, title: "Discipline", description: "Rigorous underwriting and analysis" },
  { icon: TrendingUp, title: "Strategic Thinking", description: "Long-term vision with tactical execution" },
  { icon: Handshake, title: "Relationships", description: "Building lasting partnerships that create value" },
]

const whoWeWorkWith = [
  { icon: Home, title: "Sellers", description: "Property owners looking to sell quickly and efficiently" },
  { icon: Users, title: "Agents", description: "Real estate agents with deals to bring to the table" },
  { icon: Building2, title: "Brokers", description: "Commercial and residential brokers seeking serious buyers" },
  { icon: TrendingUp, title: "Wholesalers", description: "Deal finders with off-market opportunities" },
  { icon: Target, title: "Investors", description: "Capital partners seeking real estate-backed returns" },
  { icon: MapPin, title: "Market Partners", description: "Local experts who know their markets deeply" },
]

const metrics = [
  { value: "$16M–$20M", label: "Annual Acquisitions" },
  { value: "$50K–$10M", label: "Deal Range" },
  { value: "46", label: "States Active" },
  { value: "20–200", label: "Unit Commercial Targets" },
]

export default function AboutPage() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <Building2 className="size-4" />
                About Us
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                About Suissio Holdings
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                A real estate acquisitions firm built on speed, integrity, and strategic opportunity. Based in Casper, Wyoming, we operate nationwide with a focus on value creation.
              </p>
            </div>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Who We Are
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    Suissio Holdings is a real estate acquisitions firm headquartered in Casper, Wyoming. We focus on identifying, underwriting, and acquiring real estate opportunities across multiple asset classes throughout the United States.
                  </p>
                  <p>
                    We work with agents, sellers, investors, and market partners nationwide, specializing in single-family homes, multifamily properties, Section 8 rentals, commercial buildings, fixer-uppers, distressed assets, and value-add opportunities.
                  </p>
                  <p>
                    Our acquisition activity ranges from $50,000 to $10,000,000 per property, with commercial targets typically in the 20 to 200 unit range. Each year, we acquire approximately $16 million to $20 million in real estate.
                  </p>
                  <p>
                    Our mission is simple: move quickly, structure intelligently, and create strong value for both investors and counterparties. We combine institutional-level analysis with the speed and flexibility of a focused acquisitions team.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="pt-6 text-center">
                      <p className="font-serif text-3xl font-bold text-foreground">{metric.value}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our Values
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide every acquisition, partnership, and decision we make.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                    <value.icon className="size-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Work With */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Who We Work With
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We build relationships with everyone involved in real estate transactions.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {whoWeWorkWith.map((item, index) => (
                <Card key={index} className="border-border/50 bg-card">
                  <CardContent className="pt-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-gold/10">
                      <item.icon className="size-5 text-gold" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage Map */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our Coverage
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Operating across 46 states, we have the reach to find and close opportunities nationwide.
              </p>
            </div>
            <div className="mt-12">
              <USStatesMap />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                Ready to Work Together?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">
                Whether you&apos;re selling a property, bringing a deal, or looking to invest, we want to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <Link href="/sell">
                    Sell a Property
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/invest">Invest With Us</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
    </main>
  )
}
