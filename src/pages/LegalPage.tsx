import { ArrowLeft } from 'lucide-react'
import { BRAND } from '../data/drsData'

interface LegalPageProps {
  type: 'privacy' | 'terms'
  onBackHome: () => void
}

export function LegalPage({ type, onBackHome }: LegalPageProps) {
  const isPrivacy = type === 'privacy'
  const updated = 'December 31, 2026'

  return (
    <div className="min-h-screen bg-[var(--ground)] text-[var(--ink)]">
      {/* Top header */}
      <header className="border-b border-[var(--rule-2)] bg-[var(--sheet)]">
        <div className="container-drs h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-3 bg-transparent border-0 p-0 cursor-pointer text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="w-9 h-9 border border-[var(--rule-2)] bg-[var(--ground)] flex items-center justify-center p-1">
              <img src={BRAND.logoDark} alt="DRS Group logo" className="w-full h-full object-contain" />
            </span>
            <span className="font-display-wide text-[16px] font-semibold tracking-[-0.02em]">
              DRS Group
            </span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="btn-drs btn-drs-ghost !min-h-[38px] !px-4 !text-[13.5px]"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      <main className="container-drs py-16 lg:py-24">
        <div className="max-w-[760px]">
          <span className="eyebrow">
            {isPrivacy ? 'Legal Document 01' : 'Legal Document 02'}
          </span>
          <h1 className="h-section mt-4 mb-3">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="font-mono-tech text-[12px] text-[var(--ink-66)] pb-8 border-b border-[var(--rule-2)]">
            DRS Group of Companies ({BRAND.websiteDisplay}) · Last updated: {updated}
          </p>

          {isPrivacy ? (
            <div className="mt-10 space-y-8 text-[15.5px] leading-[1.68] text-[var(--ink-80)]">
              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  1. Overview
                </h2>
                <p className="m-0">
                  This Privacy Policy describes how DRS Group of Companies handles information submitted or accessed through {BRAND.websiteDisplay}. We respect your privacy and collect only the information needed to respond to legitimate business inquiries.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  2. Information You Provide via Inquiry Forms
                </h2>
                <p className="m-0">
                  When you use our contact form or inquiry dialog, you may enter your full name, company name, email address, phone number, service interest, and project requirements. On the current static website configuration, form data is validated locally in your browser and prepared as a draft email to {BRAND.email} (or copied by you to your clipboard). No form submission is stored in a website database or sent automatically to third-party servers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  3. Use of Information
                </h2>
                <p className="m-0">
                  Once you send an email directly to {BRAND.email} or contact us by phone at {BRAND.phone}, we use those details solely to evaluate your project scope, respond to your request, provide proposals, and maintain business correspondence. We do not sell or rent client contact information to third parties.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  4. Cookies and Analytics
                </h2>
                <p className="m-0">
                  This website does not set advertising cookies or third-party tracking scripts. Your browser may cache static assets (such as fonts, images, and frames) locally to improve page load performance. Fonts are requested from Google Fonts (fonts.googleapis.com / fonts.gstatic.com).
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  5. Data Retention and Your Rights
                </h2>
                <p className="m-0">
                  You may request access to, correction of, or deletion of business correspondence you have sent to us by writing to {BRAND.email}. We retain inquiry correspondence only as long as necessary to address your inquiry or meet legal and contractual obligations.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  6. External Links
                </h2>
                <p className="m-0">
                  Links to external websites are provided for convenience. We are not responsible for the privacy practices or content of external websites.
                </p>
              </section>

              <section className="pt-6 border-t border-[var(--rule-2)]">
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  7. Contact for Privacy Questions
                </h2>
                <p className="m-0">
                  DRS Group of Companies<br />
                  Email: <a href={BRAND.emailHref} className="text-[var(--accent)]">{BRAND.email}</a><br />
                  Phone: <a href={BRAND.phoneHref} className="text-[var(--ink)]">{BRAND.phone}</a><br />
                  Website: <a href={BRAND.website} target="_blank" rel="noopener noreferrer" className="text-[var(--ink)]">{BRAND.websiteDisplay}</a>
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-10 space-y-8 text-[15.5px] leading-[1.68] text-[var(--ink-80)]">
              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  1. Acceptance of Terms
                </h2>
                <p className="m-0">
                  By accessing or using {BRAND.websiteDisplay}, you agree to these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of this website.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  2. Purpose of Website Content
                </h2>
                <p className="m-0">
                  Content on this website provides an overview of DRS Group of Companies, including DRS Consultancy Services, DRS Smart Solutions, and DRS Foundation. Information is provided for general business reference and does not constitute a binding commercial offer, technical audit, or service-level agreement. Formal terms are established solely through signed agreements between DRS and each client.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  3. Historical Case Studies and Financial Figures
                </h2>
                <p className="m-0">
                  Financial savings reported on this site (including anonymized engagements citing Rs. 48 Crore, Rs. 14 Crore, Rs. 2.5 Crore, and Rs. 2 Crore in annual savings) reflect historical outcomes documented in the DRS Group company profile. Actual results depend on baseline spend, site conditions, vendor contracts, and project scope, and similar savings are not guaranteed for every organization.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  4. Intellectual Property and Trademarks
                </h2>
                <p className="m-0">
                  The DRS Group name, logo, website layout, and original written materials belong to DRS Group of Companies. Third-party customer logos displayed in the customer showcase remain the property and trademarks of their respective owners and are shown solely to reflect historical business relationships documented in the company profile.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  5. Limitation of Liability
                </h2>
                <p className="m-0">
                  While we make reasonable efforts to keep site information accurate and current, this website is provided on an "as is" basis without warranties of completeness or uninterrupted availability. DRS Group of Companies is not liable for indirect or consequential losses arising from reliance on general website content.
                </p>
              </section>

              <section>
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  6. Governing Law
                </h2>
                <p className="m-0">
                  These Terms and Conditions are governed by and construed in accordance with the laws of India.
                </p>
              </section>

              <section className="pt-6 border-t border-[var(--rule-2)]">
                <h2 className="font-display text-[22px] font-medium text-[var(--ink)] mb-2">
                  7. Contact
                </h2>
                <p className="m-0">
                  For questions regarding these terms, contact DRS Group of Companies at{' '}
                  <a href={BRAND.emailHref} className="text-[var(--accent)]">{BRAND.email}</a> or{' '}
                  <a href={BRAND.phoneHref} className="text-[var(--ink)]">{BRAND.phone}</a>.
                </p>
              </section>
            </div>
          )}

          <div className="mt-14 pt-8 border-t border-[var(--rule)] flex flex-wrap gap-3">
            <button type="button" onClick={onBackHome} className="btn-drs">
              Return to Main Website
            </button>
            <a
              href={isPrivacy ? '/terms-and-conditions' : '/privacy-policy'}
              onClick={(e) => {
                e.preventDefault()
                window.history.pushState({}, '', isPrivacy ? '/terms-and-conditions' : '/privacy-policy')
                window.dispatchEvent(new PopStateEvent('popstate'))
              }}
              className="btn-drs btn-drs-ghost"
            >
              View {isPrivacy ? 'Terms and Conditions' : 'Privacy Policy'}
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
