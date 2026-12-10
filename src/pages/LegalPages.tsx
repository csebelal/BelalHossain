import { Link } from 'react-router-dom';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function PrivacyPolicyPage() {
  const { bootstrap } = usePortfolio();
  const brand = bootstrap?.settings.brandName || 'Md Belal Hossain';
  const email = bootstrap?.settings.contactEmail || 'csebelal9@gmail.com';

  return (
    <>
      <DocumentMeta title={`Privacy Policy — ${brand}`} />
      <section className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4] min-h-screen">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-xs font-medium text-[var(--accent)]">Legal Documentation</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#5C5A55]">Last updated: December 2026</p>

          <div className="space-y-5 text-base text-[#141413]/85 leading-relaxed pt-4 border-t border-[#E3DFD7]">
            <p>
              {brand} respects visitor privacy and collects only the information voluntarily
              submitted through our project inquiry form (name, email address, phone number, project
              budget, and inquiry brief).
            </p>
            <p>
              Submitted inquiry data is used exclusively to evaluate engagement fit, respond to
              consultation requests, and maintain project correspondence. Inquiry records are never
              sold, rented, or shared with third-party advertising networks.
            </p>
            <p>
              To request deletion or export of any submitted correspondence, email{' '}
              <a href={`mailto:${email}`} className="text-[var(--accent)] underline">
                {email}
              </a>
              .
            </p>
          </div>

          <div className="pt-6">
            <Link to="/" className="text-sm font-medium text-[#141413] hover:text-[var(--accent)]">
              ← Return Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  const { bootstrap } = usePortfolio();
  const brand = bootstrap?.settings.brandName || 'Md Belal Hossain';

  return (
    <>
      <DocumentMeta title={`Terms & Conditions — ${brand}`} />
      <section className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4] min-h-screen">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-xs font-medium text-[var(--accent)]">Legal Documentation</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413]">
            Terms & Conditions
          </h1>
          <p className="text-sm text-[#5C5A55]">Last updated: December 2026</p>

          <div className="space-y-5 text-base text-[#141413]/85 leading-relaxed pt-4 border-t border-[#E3DFD7]">
            <p>
              All architectural case studies, written essays, source components, and bespoke design
              compositions published on this site are the intellectual property of {brand} unless
              explicitly attributed to a partner organization.
            </p>
            <p>
              Submitting an inquiry via the contact form initiates an advisory conversation and does
              not constitute a binding statement of work until a formal master services agreement is
              executed by both parties.
            </p>
          </div>

          <div className="pt-6">
            <Link to="/" className="text-sm font-medium text-[#141413] hover:text-[var(--accent)]">
              ← Return Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
