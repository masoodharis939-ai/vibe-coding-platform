import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair"
})

export const metadata: Metadata = {
  title: {
    default: "Suissio Holdings | Nationwide Real Estate Acquisitions",
    template: "%s | Suissio Holdings"
  },
  description: "Suissio Holdings is a Casper, Wyoming-based real estate acquisitions firm specializing in single-family, multifamily, Section 8, value-add, distressed, and commercial properties across the United States. We acquire $16M-$20M in real estate annually.",
  keywords: ["real estate acquisitions", "real estate investment", "property investment", "commercial real estate", "multifamily properties", "Section 8 rentals", "distressed properties", "value-add investments", "Casper Wyoming"],
  authors: [{ name: "Suissio Holdings" }],
  openGraph: {
    title: "Suissio Holdings | Nationwide Real Estate Acquisitions",
    description: "We buy, structure, and fund high-value real estate opportunities across the United States.",
    type: "website",
    siteName: "Suissio Holdings",
  },
}

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
