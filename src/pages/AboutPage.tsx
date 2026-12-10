import { Award, Download, GraduationCap, Mail, Phone, UserCheck } from 'lucide-react';
import { SkillsSection } from '@/src/components/home/SkillsSection';
import { FadeUp } from '@/src/components/motion/Reveal';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function AboutPage() {
  const { bootstrap } = usePortfolio();
  if (!bootstrap) return null;

  const { settings, skills } = bootstrap;

  return (
    <>
      <DocumentMeta
        title={`About — ${settings.brandName}`}
        description={settings.aboutBiography}
      />
      <section className="pt-28 md:pt-36 pb-16 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeUp className="max-w-4xl">
            <p className="text-xs font-medium text-[var(--accent)] mb-3">
              About · {settings.roleTitle}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#141413] leading-[1.03]">
              {settings.aboutHeading}
            </h1>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E3DFD7] bg-gradient-to-b from-[#ECE8DF] via-[#F7F5F0] to-[#FFFFFF] h-full min-h-[380px]">
                <SafeMedia
                  src={settings.profileImage}
                  alt={settings.brandName}
                  fallbackTitle={settings.brandName}
                  aspectClass="h-full"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-[#141413] leading-relaxed">
                  {settings.aboutBiography}
                </p>
                {settings.aboutSecondaryBio && (
                  <p className="text-base text-[#5C5A55] leading-relaxed">
                    {settings.aboutSecondaryBio}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E3DFD7]">
                  <div>
                    <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[#141413]">
                      {settings.experienceYears}
                    </p>
                    <p className="text-xs text-[#5C5A55] mt-1">Infrastructure & Dev</p>
                  </div>
                  <div>
                    <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[#141413]">
                      {settings.systemsDelivered}
                    </p>
                    <p className="text-xs text-[#5C5A55] mt-1">Managed Environments</p>
                  </div>
                  <div>
                    <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[var(--accent)]">
                      {settings.uptimeRecord}
                    </p>
                    <p className="text-xs text-[#5C5A55] mt-1">Operational SLA</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#E3DFD7]">
                <span className="font-editorial italic text-3xl text-[#141413]">
                  {settings.signatureText}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {settings.cvUrl && (
                    <AnimatedButton
                      href={settings.cvUrl}
                      download="Md_Belal_Hossain_CV.pdf"
                      variant="secondary"
                      showArrow={false}
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download CV</span>
                    </AnimatedButton>
                  )}
                  <AnimatedButton to="/contact" variant="primary">
                    Contact Me
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="py-20 bg-[#F2EFE9] border-y border-[#E3DFD7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeUp className="mb-12">
            <p className="text-xs font-medium text-[var(--accent)] mb-2">Professional Experience</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
              Enterprise MIS, NOC & Network Engineering Track Record
            </h2>
          </FadeUp>

          <div className="divide-y divide-[#E3DFD7] border-y border-[#E3DFD7]">
            {settings.careerHistory.map((item) => (
              <div
                key={`${item.period}-${item.organization}`}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <p className="md:col-span-3 font-tabular text-sm text-[var(--accent)] font-medium">
                  {item.period}
                </p>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-semibold text-[#141413]">
                    {item.role}
                  </h3>
                  <p className="text-sm text-[#5C5A55] mt-1">{item.organization}</p>
                </div>
                <p className="md:col-span-5 text-sm sm:text-base text-[#5C5A55] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications (About Page Only) */}
      {(settings.education?.length > 0 || settings.certifications?.length > 0) && (
        <section className="py-20 bg-[#FAF8F4] border-b border-[#E3DFD7]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Education */}
            <FadeUp className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--accent)]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Academic Background</span>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#141413]">
                Education
              </h2>
              <div className="divide-y divide-[#E3DFD7] border-y border-[#E3DFD7]">
                {settings.education.map((edu) => (
                  <div key={`${edu.degree}-${edu.institution}`} className="py-5 space-y-1.5">
                    <p className="font-tabular text-xs text-[var(--accent)]">{edu.period}</p>
                    <h3 className="font-display text-lg font-semibold text-[#141413]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[#5C5A55]">
                      {edu.institution}
                      {edu.details ? ` · ${edu.details}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Certifications & Training */}
            <FadeUp delay={0.08} className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--accent)]">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Verified Credentials</span>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#141413]">
                Certifications & Training
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {settings.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#141413]">
                        {cert.title}
                      </h3>
                      <span className="font-tabular text-xs text-[var(--accent)]">
                        {cert.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#5C5A55]">{cert.provider}</p>
                    {cert.topics && (
                      <p className="text-sm text-[#5C5A55] leading-relaxed pt-1">{cert.topics}</p>
                    )}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Additional Information & Professional Reference */}
          {(settings.languages || settings.availabilityDetails || settings.reference?.name) && (
            <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 pt-12 border-t border-[#E3DFD7] grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[var(--accent)]">Additional Information</p>
                {settings.languages && (
                  <p className="text-sm text-[#141413]">
                    <span className="text-[#5C5A55]">Languages: </span>
                    {settings.languages}
                  </p>
                )}
                {settings.availabilityDetails && (
                  <p className="text-sm text-[#141413]">
                    <span className="text-[#5C5A55]">Availability: </span>
                    {settings.availabilityDetails}
                  </p>
                )}
              </div>

              {settings.reference?.name && (
                <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{settings.reference.relation || 'Professional Reference'}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#141413]">
                    {settings.reference.name}
                  </h3>
                  <p className="text-xs text-[#5C5A55]">{settings.reference.designation}</p>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#141413]">
                    {settings.reference.phone && (
                      <a
                        href={`tel:${settings.reference.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-tabular">{settings.reference.phone}</span>
                      </a>
                    )}
                    {settings.reference.email && (
                      <a
                        href={`mailto:${settings.reference.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{settings.reference.email}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      <SkillsSection skills={skills} />
    </>
  );
}
