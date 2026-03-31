import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Suissio Holdings",
  description: "Privacy Policy for Suissio Holdings - Learn how we collect, use, and protect your information.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl text-primary-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-primary-foreground/70">
              Last Updated: January 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-slate">
            <div className="space-y-10">
              {/* Introduction */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Suissio Holdings (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy and ensuring 
                  the security of your personal information. This Privacy Policy explains how we collect, use, 
                  disclose, and safeguard your information when you visit our website or engage with our services. 
                  By using our website or submitting information to us, you agree to the terms of this Privacy Policy.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may collect the following types of information:
                </p>
                <h3 className="font-semibold text-lg text-foreground mb-2">Personal Information</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>Name, email address, phone number, and mailing address</li>
                  <li>Property information you submit (address, type, condition, value)</li>
                  <li>Investment preferences and financial information relevant to investment inquiries</li>
                  <li>Employment information submitted through career applications</li>
                  <li>Any other information you voluntarily provide through our forms</li>
                </ul>
                <h3 className="font-semibold text-lg text-foreground mb-2">Automatically Collected Information</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>

              {/* How We Use Information */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>To evaluate real estate opportunities and property submissions</li>
                  <li>To communicate with you about potential acquisitions, investments, or partnerships</li>
                  <li>To process investment inquiries and provide relevant information about opportunities</li>
                  <li>To consider employment applications</li>
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To send you updates, newsletters, and marketing communications (with your consent)</li>
                  <li>To improve our website and services</li>
                  <li>To comply with legal obligations and protect our rights</li>
                </ul>
              </div>

              {/* Information Sharing */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Information Sharing and Disclosure</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>We do not sell your personal information to third parties.</strong>
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may share your information in the following circumstances:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Service Providers:</strong> With trusted third-party vendors who assist us in operating our business (e.g., email services, analytics providers, CRM systems)</li>
                  <li><strong>Business Partners:</strong> With investment partners, lenders, or other parties as necessary to evaluate and complete real estate transactions</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  <li><strong>Protection:</strong> To protect our rights, property, safety, or the safety of others</li>
                </ul>
              </div>

              {/* Data Security */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal 
                  information against unauthorized access, alteration, disclosure, or destruction. However, no method 
                  of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee 
                  absolute security of your data.
                </p>
              </div>

              {/* Communication Consent */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Communication Consent</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By submitting a form on our website, you consent to being contacted by Suissio Holdings regarding 
                  your inquiry, including communications about real estate acquisitions, investment opportunities, 
                  career opportunities, or related services. You may opt out of marketing communications at any time 
                  by contacting us or using the unsubscribe link in our emails. Opting out of marketing communications 
                  does not affect transactional or service-related communications.
                </p>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Cookies and Tracking Technologies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your experience on our website, analyze 
                  site traffic, and understand user behavior. You can control cookie settings through your browser 
                  preferences. Disabling cookies may affect certain features of our website.
                </p>
              </div>

              {/* Third Party Links */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Third-Party Links</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website may contain links to third-party websites. We are not responsible for the privacy 
                  practices or content of these external sites. We encourage you to review the privacy policies 
                  of any third-party sites you visit.
                </p>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location, you may have certain rights regarding your personal information, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>The right to access the personal information we hold about you</li>
                  <li>The right to request correction of inaccurate information</li>
                  <li>The right to request deletion of your personal information</li>
                  <li>The right to opt out of certain data processing activities</li>
                  <li>The right to data portability</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise any of these rights, please contact us using the information provided below.
                </p>
              </div>

              {/* Data Retention */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes for which 
                  it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. 
                  When information is no longer needed, we will securely delete or anonymize it.
                </p>
              </div>

              {/* Children */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Children&apos;s Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website and services are not directed to individuals under the age of 18. We do not knowingly 
                  collect personal information from children. If you believe we have inadvertently collected information 
                  from a minor, please contact us immediately.
                </p>
              </div>

              {/* Changes */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Changes to This Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal 
                  requirements. We will post the updated policy on this page with a revised &quot;Last Updated&quot; date. 
                  We encourage you to review this Privacy Policy periodically.
                </p>
              </div>

              {/* Contact */}
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-4">Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-muted/50 p-6 rounded-lg">
                  <p className="text-foreground font-semibold mb-2">Suissio Holdings</p>
                  <p className="text-muted-foreground">Casper, Wyoming</p>
                  <p className="text-muted-foreground">Email: privacy@suissioholdings.com</p>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="border-t pt-8">
                <p className="text-sm text-muted-foreground">
                  <strong>Disclaimer:</strong> By submitting any form on this website, you acknowledge and agree 
                  that you may be contacted by Suissio Holdings regarding real estate acquisitions, investment 
                  opportunities, career opportunities, referral programs, or other related services. Your submission 
                  constitutes consent to such communications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
