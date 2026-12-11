import { z } from 'zod';

export const contactSubmissionSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(180),
  phone: z
    .string()
    .trim()
    .min(6, 'Please enter a valid phone number')
    .max(40)
    .regex(/^[+\d\s().-]+$/, 'Phone number contains invalid characters'),
  subject: z.string().trim().min(3, 'Subject is required').max(160),
  budget: z.string().trim().min(1, 'Please select a project budget').max(80),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  acceptedTerms: z.literal(true, {
    message: 'Please accept the terms and privacy notice',
  }),
  website: z.string().max(120).optional(), // Honeypot field
});

export type ValidatedContactSubmission = z.infer<typeof contactSubmissionSchema>;

export function buildContactMailtoUrl(
  recipientEmail: string,
  values: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    budget: string;
    message: string;
  }
): string {
  const safeEmail = recipientEmail.trim() || 'csebelal9@gmail.com';
  const bodyLines = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Estimated Budget: ${values.budget}`,
    '',
    values.message,
  ].join('\n');

  return `mailto:${encodeURIComponent(safeEmail)}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${values.subject}`
  )}&body=${encodeURIComponent(bodyLines)}`;
}
