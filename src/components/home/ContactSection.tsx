import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MapPin, Phone, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { FadeUp } from '@/src/components/motion/Reveal';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { portfolioApi } from '@/src/lib/api';
import { MOTION_EASE } from '@/src/lib/motionConfig';
import type { SiteSettings, SocialLink } from '@/src/types/portfolio';

const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a valid phone number')
    .regex(/^[+\d\s().-]+$/, 'Phone number contains invalid characters'),
  subject: z.string().trim().min(3, 'Please enter a brief subject'),
  budget: z.string().min(1, 'Please select an estimated project budget'),
  message: z.string().trim().min(10, 'Please share at least 10 characters about your initiative'),
  acceptedTerms: z.boolean().refine((v) => v === true, {
    message: 'You must accept the privacy and terms notice',
  }),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const BUDGET_OPTIONS = [
  '$15k – $30k',
  '$30k – $50k',
  '$50k – $100k',
  '$100k+ / Advisory Retainer',
];

export function ContactSection({
  settings,
  socialLinks,
}: {
  settings: SiteSettings;
  socialLinks: SocialLink[];
}) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      budget: '$50k – $100k',
      message: '',
      acceptedTerms: false,
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);
    try {
      const result = await portfolioApi.submitContact({
        ...values,
        acceptedTerms: true,
      });
      setSubmittedId(result.id);
      toast.success('Inquiry sent successfully');
      reset();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send inquiry right now.';
      setSubmitError(msg);
      toast.error(msg);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF8F4] border-t border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <FadeUp className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-[var(--accent)] mb-3">07. Initiate Dialogue</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413]">
                Discuss an architecture mandate or build
              </h2>
              <p className="text-sm sm:text-base text-[#5C5A55] mt-4 leading-relaxed">
                {settings.availabilityNote ||
                  'Available for executive technical advisory, full-stack platform builds, and flagship interactive experiences.'}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#E3DFD7]">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center gap-3.5 text-sm sm:text-base text-[#141413] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span>{settings.contactEmail}</span>
              </a>

              <a
                href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 text-sm sm:text-base text-[#141413] hover:text-[var(--accent)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="font-tabular">{settings.contactPhone}</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm sm:text-base text-[#5C5A55]">
                <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span>{settings.location}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E3DFD7] flex flex-wrap gap-5">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#141413] hover:text-[var(--accent)] underline-offset-4 hover:underline transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </FadeUp>

          {/* Right Column: Validated Form */}
          <FadeUp delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-6 sm:p-10">
              {submittedId ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: MOTION_EASE.settle }}
                  className="py-10 text-center space-y-4"
                >
                  <CheckCircle2
                    className="w-12 h-12 text-[var(--accent)] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                    Inquiry received and logged
                  </h3>
                  <p className="text-sm text-[#5C5A55] max-w-md mx-auto">
                    Reference <span className="font-tabular text-[#141413]">{submittedId}</span> has
                    been saved and routed to {settings.brandName}. Expect a direct response within 1
                    business day.
                  </p>
                  <div className="pt-4">
                    <AnimatedButton
                      variant="outline"
                      onClick={() => setSubmittedId(null)}
                      showArrow={false}
                    >
                      Send Another Inquiry
                    </AnimatedButton>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  {/* Honeypot anti-spam field */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...register('website')}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Alex Mercer"
                        {...register('fullName')}
                        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] placeholder:text-[#5C5A55]/60 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="alex@company.com"
                        {...register('email')}
                        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] placeholder:text-[#5C5A55]/60 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 415 555 0198"
                        {...register('phone')}
                        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] placeholder:text-[#5C5A55]/60 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-xs font-medium text-[#141413] mb-1.5">
                        Project Budget *
                      </label>
                      <select
                        id="budget"
                        {...register('budget')}
                        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1 text-xs text-red-700">{errors.budget.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-[#141413] mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Platform modernization & interactive flagship build"
                      {...register('subject')}
                      className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] placeholder:text-[#5C5A55]/60 focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-700">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-[#141413] mb-1.5">
                      Project Brief *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Share your goals, timeline, and technical scope..."
                      {...register('message')}
                      className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] placeholder:text-[#5C5A55]/60 focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('acceptedTerms')}
                        className="mt-1 w-4 h-4 accent-[var(--accent)] rounded"
                      />
                      <span className="text-xs text-[#5C5A55] leading-relaxed">
                        I agree to the processing of my inquiry details in accordance with the
                        Privacy Policy and Terms & Conditions.
                      </span>
                    </label>
                    {errors.acceptedTerms && (
                      <p className="mt-1 text-xs text-red-700">{errors.acceptedTerms.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-300 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-red-800"
                    >
                      <span>{submitError}</span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 font-semibold underline cursor-pointer shrink-0"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Retry</span>
                      </button>
                    </div>
                  )}

                  <div className="pt-2">
                    <AnimatedButton type="submit" variant="primary" loading={isSubmitting}>
                      {isSubmitting ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
                    </AnimatedButton>
                  </div>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
