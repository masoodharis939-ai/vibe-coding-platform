import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/work-with-us", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
  investors: [
    { href: "/invest", label: "Invest With Us" },
    { href: "/investments", label: "Investment Calculator" },
    { href: "/investor-hunting", label: "Investor Referral Program" },
  ],
  sellers: [
    { href: "/sell", label: "Sell Your Property" },
    { href: "/brokerage-101", label: "Brokerage 101 Webinar" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-bold">
              Suissio Holdings
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              A Casper, Wyoming-based real estate acquisitions firm specializing in high-potential real estate opportunities across the United States.
            </p>
            <div className="mt-6 space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>Casper, Wyoming</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a href="mailto:management@suissioholdings.com" className="hover:text-primary-foreground transition-colors">
                  management@suissioholdings.com
                </a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Investors Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              Investors
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.investors.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sellers Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              Sellers & Agents
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.sellers.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-primary-foreground/50">
              &copy; {new Date().getFullYear()} Suissio Holdings. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/40">
              Investment opportunities involve risk. Past performance does not guarantee future results.
            </p>
            <script src="https://widgets.leadconnectorhq.com/loader.js" data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js" data-widget-id="6a65ab7da07fdd808a4ce434" data-source="WEB_USER"></script>
          </div>
        </div>
      </div>
    </footer>
  )
}
