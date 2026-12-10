export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin';
  passwordHash: string | null;
  resetTokenHash?: string | null;
  resetTokenExpiresAt?: number | null;
  createdAt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  client: string;
  role: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  technologies: string[];
  coverImage: string;
  gallery: string[];
  liveUrl: string;
  projectDate: string;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface Service {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  architectureStack: string[];
  previewImage: string;
  order: number;
  published: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  percentage: number;
  order: number;
}

export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  companyName: string;
  avatarUrl: string;
  quote: string;
  outcome: string;
  published: boolean;
  order: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  publishedAt: string;
  readTime: string;
  status: 'published' | 'draft';
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: 'project' | 'blog';
}

export interface ClientLogo {
  id: string;
  companyName: string;
  logoUrl: string;
  monogram: string;
  websiteUrl: string;
  enabled: boolean;
  order: number;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  budget: string;
  message: string;
  acceptedTerms: boolean;
  status: 'unread' | 'read' | 'archived';
  notificationLog: string;
  createdAt: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  order: number;
}

export interface CareerHighlight {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  provider: string;
  period: string;
  topics: string;
}

export interface ReferencePerson {
  name: string;
  designation: string;
  phone: string;
  email: string;
  relation: string;
}

export interface SiteSettings {
  brandName: string;
  roleTitle: string;
  introLabel: string;
  heroFirstName: string;
  heroLastName: string;
  heroTagline: string;
  specialties: string[];
  marqueeItems: string[];
  signatureText: string;
  logoUrl: string;
  fullLogoUrl: string;
  cvUrl: string;
  profileImage: string;
  studioImage: string;
  aboutHeading: string;
  aboutBiography: string;
  aboutSecondaryBio: string;
  experienceYears: string;
  systemsDelivered: string;
  uptimeRecord: string;
  careerHistory: CareerHighlight[];
  education: EducationItem[];
  certifications: CertificationItem[];
  languages: string;
  availabilityDetails: string;
  reference: ReferencePerson;
  contactEmail: string;
  contactPhone: string;
  location: string;
  accentColor: string;
  seoTitle: string;
  seoDescription: string;
  footerHeading: string;
  footerCopyright: string;
  availabilityNote: string;
}

export interface PortfolioDatabase {
  users: AdminUser[];
  projects: Project[];
  services: Service[];
  skills: Skill[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  categories: Category[];
  clientLogos: ClientLogo[];
  contactMessages: ContactMessage[];
  socialLinks: SocialLink[];
  siteSettings: SiteSettings;
}

export interface PublicBootstrapPayload {
  settings: SiteSettings;
  services: Service[];
  skills: Skill[];
  projects: Project[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  categories: Category[];
  clientLogos: ClientLogo[];
  socialLinks: SocialLink[];
}
