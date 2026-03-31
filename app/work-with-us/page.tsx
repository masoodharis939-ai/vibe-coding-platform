import { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Briefcase,
  TrendingUp,
  Users,
  BookOpen,
  Handshake,
  DollarSign,
  Target,
  Building2,
  FileSearch,
  HeadphonesIcon,
  MapPin,
  UserPlus,
  CheckCircle2,
  Loader2
} from "lucide-react"
import { ApplicationForm } from "@/components/forms/application-form"

export const metadata: Metadata = {
  title: "Work With Us | Suissio Holdings",
  description: "Join Suissio Holdings - a fast-moving real estate acquisitions team built around opportunity, performance, and growth. Explore career opportunities.",
}

const whyJoinUs = [
  { icon: TrendingUp, title: "High-Growth Environment", description: "Be part of a company actively acquiring $16M-$20M in real estate annually" },
  { icon: Target, title: "Performance-Driven Culture", description: "Your results matter and are recognized and rewarded" },
  { icon: BookOpen, title: "Real Estate Knowledge", description: "Gain deep expertise in acquisitions, underwriting, and deal structuring" },
  { icon: Users, title: "Flexible Opportunities", description: "Various roles and engagement models to fit your situation" },
  { icon: Handshake, title: "Relationship-Driven Work", description: "Build lasting connections with investors, sellers, and partners" },
  { icon: DollarSign, title: "Competitive Earning Potential", description: "Compensation structures designed to reward high performers" },
]

const benefits = [
  "Access to real estate and acquisitions knowledge",
  "Professional development opportunities",
  "Exposure to deals, underwriting, and investor relations",
  "Collaborative and entrepreneurial environment",
  "Opportunity to grow with a scaling company",
  "Work with motivated, driven professionals",
]

const roles = [
  { icon: Target, title: "Acquisition Managers", description: "Source, evaluate, and close real estate deals" },
  { icon: FileSearch, title: "Deal Analysts", description: "Underwrite and analyze investment opportunities" },
  { icon: Users, title: "Sales Representatives", description: "Build relationships and drive deal flow" },
  { icon: Handshake, title: "Investor Relations", description: "Manage investor communications and relationships" },
  { icon: Building2, title: "Broker Relations", description: "Develop and maintain broker partnerships" },
  { icon: MapPin, title: "Market Researchers", description: "Identify and analyze target markets" },
  { icon: HeadphonesIcon, title: "Operations Support", description: "Keep deals moving and operations running smoothly" },
  { icon: UserPlus, title: "Deal Finders", description: "Source off-market opportunities and leads" },
]

export default function WorkWithUsPage() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                <Briefcase className="size-4" />
                Careers
              </p>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Work With Suissio Holdings
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                Join a fast-moving real estate acquisitions team built around opportunity, performance, and growth. We&apos;re looking for driven individuals ready to make an impact.
              </p>
              <div className="mt-8">
                <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <a href="#apply">Apply Now</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why Join Us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                At Suissio Holdings, you&apos;ll be part of a dynamic team shaping the future of real estate acquisitions.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whyJoinUs.map((item, index) => (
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

        {/* Benefits */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Benefits of Working With Us
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We invest in our team members&apos; growth and success, creating an environment where ambitious professionals thrive.
                </p>
                <div className="mt-8 space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="size-5 shrink-0 text-gold" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-gold/10 to-emerald/10 p-8 lg:p-12">
                <div className="text-center">
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Annual Acquisition Volume</p>
                  <p className="mt-2 font-serif text-5xl font-bold text-foreground">$16M–$20M</p>
                  <p className="mt-2 text-muted-foreground">in real estate per year</p>
                  <div className="mt-6 h-px w-full bg-border" />
                  <p className="mt-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">Operating In</p>
                  <p className="mt-2 font-serif text-5xl font-bold text-foreground">46 States</p>
                  <p className="mt-2 text-muted-foreground">across the U.S.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roles We Value */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Roles We Value
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                We&apos;re always looking for talented individuals in these areas. If you see yourself here, reach out.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {roles.map((role, index) => (
                <Card key={index} className="group border-border/50 bg-card transition-all duration-300 hover:border-gold/30 hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted group-hover:bg-gold/10 transition-colors">
                      <role.icon className="size-5 text-muted-foreground group-hover:text-gold transition-colors" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{role.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{role.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section id="apply" className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Apply Now
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Tell us about yourself and why you want to work with Suissio Holdings.
                </p>
              </div>
              <Card className="mt-12 border-border/50">
                <CardContent className="pt-6">
                  <ApplicationForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
    </main>
  )
}
