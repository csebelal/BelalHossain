import { z } from 'zod';

export function isSafeUrl(val: string): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const safeUrlSchema = z
  .string()
  .trim()
  .max(1000)
  .refine(isSafeUrl, 'URL must start with /, http://, or https://');

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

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

export const projectInputSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160).optional(),
  category: z.string().trim().min(2).max(80),
  client: z.string().trim().min(1).max(120),
  role: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(10).max(400),
  overview: z.string().trim().min(10).max(3000),
  challenge: z.string().trim().min(10).max(3000),
  solution: z.string().trim().min(10).max(3000),
  impactMetric: z.string().trim().max(160).default(''),
  technologies: z.array(z.string().trim().min(1).max(60)).min(1).max(20),
  coverImage: safeUrlSchema.default(''),
  gallery: z.array(safeUrlSchema).max(12).default([]),
  liveUrl: safeUrlSchema.default(''),
  projectDate: z.string().trim().min(4).max(32),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const serviceInputSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().min(2).max(140).optional(),
  indexLabel: z.string().trim().min(1).max(10),
  shortDescription: z.string().trim().min(10).max(360),
  fullDescription: z.string().trim().min(10).max(4000),
  deliverables: z.array(z.string().trim().min(2).max(200)).min(1).max(12),
  architectureStack: z.array(z.string().trim().min(1).max(60)).max(15).default([]),
  previewImage: safeUrlSchema.default(''),
  order: z.number().int().min(0).max(999).default(0),
  published: z.boolean().default(true),
});

export const skillInputSchema = z.object({
  name: z.string().trim().min(2).max(100),
  category: z.string().trim().min(2).max(60),
  percentage: z.number().int().min(1).max(100),
  order: z.number().int().min(0).max(999).default(0),
});

export const testimonialInputSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  designation: z.string().trim().min(2).max(120),
  companyName: z.string().trim().min(2).max(120),
  avatarUrl: safeUrlSchema.default(''),
  quote: z.string().trim().min(10).max(1500),
  outcome: z.string().trim().max(200).default(''),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const blogPostInputSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().min(2).max(180).optional(),
  category: z.string().trim().min(2).max(80),
  excerpt: z.string().trim().min(10).max(450),
  content: z.string().trim().min(20).max(30000),
  featuredImage: safeUrlSchema.default(''),
  publishedAt: z.string().trim().min(4).max(32),
  readTime: z.string().trim().min(2).max(40),
  status: z.enum(['published', 'draft']).default('published'),
  metaTitle: z.string().trim().max(180).default(''),
  metaDescription: z.string().trim().max(320).default(''),
  ogImage: safeUrlSchema.default(''),
});

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(80).optional(),
  type: z.enum(['project', 'blog']),
});

export const clientLogoInputSchema = z.object({
  companyName: z.string().trim().min(2).max(100),
  logoUrl: safeUrlSchema.default(''),
  monogram: z.string().trim().min(1).max(4),
  websiteUrl: safeUrlSchema.default(''),
  enabled: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const socialLinkInputSchema = z.object({
  platform: z.string().trim().min(1).max(40),
  label: z.string().trim().min(1).max(60),
  url: safeUrlSchema,
  order: z.number().int().min(0).max(999).default(0),
});

export const siteSettingsInputSchema = z.object({
  brandName: z.string().trim().min(2).max(100),
  roleTitle: z.string().trim().min(2).max(160),
  introLabel: z.string().trim().min(2).max(160),
  heroFirstName: z.string().trim().min(1).max(60),
  heroLastName: z.string().trim().min(1).max(60),
  heroTagline: z.string().trim().min(5).max(360),
  specialties: z.array(z.string().trim().min(2).max(80)).min(1).max(6),
  marqueeItems: z.array(z.string().trim().min(2).max(40)).min(3).max(12),
  signatureText: z.string().trim().min(1).max(80),
  logoUrl: safeUrlSchema.default(''),
  fullLogoUrl: safeUrlSchema.default(''),
  cvUrl: safeUrlSchema.default(''),
  profileImage: safeUrlSchema,
  studioImage: safeUrlSchema,
  aboutHeading: z.string().trim().min(5).max(200),
  aboutBiography: z.string().trim().min(10).max(3000),
  aboutSecondaryBio: z.string().trim().max(3000).default(''),
  experienceYears: z.string().trim().min(1).max(40),
  systemsDelivered: z.string().trim().min(1).max(40),
  uptimeRecord: z.string().trim().min(1).max(40),
  careerHistory: z
    .array(
      z.object({
        period: z.string().trim().min(2).max(60),
        role: z.string().trim().min(2).max(120),
        organization: z.string().trim().min(2).max(120),
        summary: z.string().trim().min(5).max(800),
      })
    )
    .max(10),
  education: z
    .array(
      z.object({
        degree: z.string().trim().min(2).max(160),
        institution: z.string().trim().min(2).max(160),
        period: z.string().trim().min(2).max(80),
        details: z.string().trim().max(240).default(''),
      })
    )
    .max(8)
    .default([]),
  certifications: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(160),
        provider: z.string().trim().min(2).max(160),
        period: z.string().trim().min(2).max(80),
        topics: z.string().trim().max(400).default(''),
      })
    )
    .max(12)
    .default([]),
  languages: z.string().trim().max(240).default(''),
  availabilityDetails: z.string().trim().max(240).default(''),
  reference: z
    .object({
      name: z.string().trim().max(120),
      designation: z.string().trim().max(120),
      phone: z.string().trim().max(60),
      email: z.string().trim().max(160),
      relation: z.string().trim().max(80),
    })
    .default({
      name: '',
      designation: '',
      phone: '',
      email: '',
      relation: '',
    }),
  contactEmail: z.string().trim().email().max(180),
  contactPhone: z.string().trim().min(5).max(50),
  location: z.string().trim().min(2).max(120),
  accentColor: z
    .string()
    .trim()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Accent color must be a 6-digit hex code'),
  seoTitle: z.string().trim().min(2).max(160),
  seoDescription: z.string().trim().min(5).max(320),
  footerHeading: z.string().trim().min(2).max(120),
  footerCopyright: z.string().trim().min(2).max(160),
  availabilityNote: z.string().trim().max(200).default(''),
});
