import { Metadata } from "next"
import Link from "next/link"
import { WebinarForm } from "@/components/forms/webinar-form"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Video,
  BookOpen,
  Target,
  Users,
  TrendingUp,
  Handshake,
  MapPin,
  DollarSign,
  CheckCircle2,
  Clock,
  Calendar,
  ArrowRight
} from "lucide-react"

export const metadata: Metadata = {
  title: "Brokerage 101 Webinar | Suissio Holdings",
  description: "Learn the fundamentals of real estate acquisitions, investor communication, and deal flow. Free educational webinar from Suissio Holdings.",
}

const whatYouWillLearn = [
  { icon: Target, title: "Understanding Acquisition Criteria", description: "Learn what investors look for and how to identify qualifying opportunities" },
  { icon: TrendingUp, title: "How Investors Evaluate Deals", description: "Understand the metrics and factors that drive investment decisions" },
  { icon: Users, title: "Communicating Opportunities", description: "Master the art of presenting deals to investors and buyers" },
  { icon: MapPin, title: "Market Selection Basics", description: "Learn how to identify and analyze target markets" },
  { icon: DollarSign, title: "Funding & Structuring Overview", description: "Understand deal structures and financing fundamentals" },
  { icon: Handshake, title: "Building Long-Term Relationships", description: "Create lasting partnerships in real estate" },
]

const whoShouldAttend = [
  "Aspiring real estate brokers and agents",
  "Wholesalers looking to improve their deal presentation",
  "New investors wanting to understand acquisitions",
  "Anyone interested in the investor side of real estate",
  "Market partners seeking to bring better deals",
  "Professionals looking to enter real estate",
]

export default function Brokerage101Page() {
  return (
    <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
                  <Video className="size-4" />
                  Free Educational Webinar
                </p>
                <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                  Brokerage 101 Webinar
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70 max-w-2xl">
                  Learn the fundamentals of bringing real estate opportunities together, understanding acquisitions, and working within modern deal flow. Perfect for aspiring brokers, agents, and wholesalers.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button size="lg" variant="secondary" asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
                    <a href="#register">Register Now</a>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-gold/20 to-emerald/20 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <BookOpen className="mx-auto size-16 text-primary-foreground/50" />
                    <p className="mt-4 font-serif text-2xl font-bold text-primary-foreground">Learn. Connect. Grow.</p>
                    <p className="mt-2 text-primary-foreground/70">Real estate education that matters</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Learn */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What You&apos;ll Learn
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                This comprehensive webinar covers the essential knowledge for working in real estate acquisitions.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {whatYouWillLearn.map((item, index) => (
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

        {/* Who Should Attend */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Who Should Attend
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  This webinar is designed for anyone looking to understand how acquisitions work from the investor&apos;s perspective.
                </p>
                <div className="mt-8 space-y-3">
                  {whoShouldAttend.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="size-5 shrink-0 text-gold" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8">
                <div className="flex items-center gap-4 border-b border-border pb-6">
                  <div className="flex size-12 items-center justify-center rounded-full bg-gold/10">
                    <Calendar className="size-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Webinar Format</p>
                    <p className="font-semibold text-foreground">Live Online Session</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-border py-6">
                  <div className="flex size-12 items-center justify-center rounded-full bg-gold/10">
                    <Clock className="size-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-semibold text-foreground">60–90 Minutes</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-6">
                  <div className="flex size-12 items-center justify-center rounded-full bg-gold/10">
                    <DollarSign className="size-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Cost</p>
                    <p className="font-semibold text-foreground">Free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section id="register" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Register for the Webinar
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Sign up to receive webinar details and join our next session.
                </p>
              </div>
              <Card className="mt-12 border-border/50">
                <CardContent className="pt-6">
                  <WebinarForm />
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
                  Ready to bring deals to Suissio Holdings?
                </h3>
                <p className="mt-2 text-primary-foreground/70">
                  If you have opportunities to discuss, we want to hear from you.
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
