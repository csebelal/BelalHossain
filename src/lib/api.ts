import { buildContactMailtoUrl, contactSubmissionSchema } from '@/src/shared/contactSchema';
import {
  createPublicSeedDataset,
  getPublicBlogPostBySlug,
  getPublicBootstrapPayload,
  getPublicProjectBySlug,
  getPublicServiceBySlug,
  queryPublicBlogPosts,
  queryPublicProjects,
} from '@/src/shared/portfolioSeed';
import type {
  BlogPost,
  Category,
  ClientLogo,
  ContactMessage,
  Project,
  PublicBootstrapPayload,
  Service,
  SiteSettings,
  Skill,
  SocialLink,
  Testimonial,
} from '@/src/types/portfolio';

// Auth token is kept strictly in JS memory, never localStorage/sessionStorage.
let inMemoryAuthToken: string | null = null;

export function setInMemoryAuthToken(token: string | null): void {
  inMemoryAuthToken = token;
}

export function getInMemoryAuthToken(): string | null {
  return inMemoryAuthToken;
}

class FallbackEligibleError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FallbackEligibleError';
  }
}

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryAuthToken) {
    headers.set('Authorization', `Bearer ${inMemoryAuthToken}`);
  }

  let res: Response;
  try {
    res = await fetch(url, { ...init, headers });
  } catch {
    throw new FallbackEligibleError('Network unavailable');
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const isJson = contentType.includes('application/json');
  const data = isJson ? await res.json().catch(() => null) : await res.text();

  if (!isJson) {
    // When hosted statically without /api rewrites, SPA fallback returns text/html.
    throw new FallbackEligibleError(`Non-JSON response (${res.status}) from ${url}`);
  }

  if (!res.ok) {
    const message =
      typeof data === 'object' && data && 'error' in data
        ? String((data as { error: unknown }).error)
        : `Request failed with status ${res.status}`;
    if (res.status >= 500) {
      throw new FallbackEligibleError(message);
    }
    throw new Error(message);
  }

  return data as T;
}

async function requestWithFallback<T>(
  url: string,
  fallback: () => T | null,
  notFoundMessage = 'Requested resource not found'
): Promise<T> {
  try {
    return await request<T>(url);
  } catch (err) {
    if (err instanceof FallbackEligibleError) {
      const resolved = fallback();
      if (resolved !== null) return resolved;
      throw new Error(notFoundMessage);
    }
    throw err;
  }
}

export interface ContactSubmissionResponse {
  status: string;
  id: string;
  message: string;
  deliveryMode?: 'persisted' | 'serverless-mailto' | 'mailto-fallback';
  mailtoUrl?: string;
}

export const portfolioApi = {
  // Public (API-first with automatic isomorphic bundled fallback)
  getBootstrap: () =>
    requestWithFallback<PublicBootstrapPayload>(
      '/api/public/bootstrap',
      () => getPublicBootstrapPayload()
    ),
  getProjects: (params: { category?: string; search?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return requestWithFallback<{ items: Project[]; total: number; page: number; totalPages: number }>(
      `/api/public/projects?${qs.toString()}`,
      () => queryPublicProjects(params)
    );
  },
  getProjectBySlug: (slug: string) =>
    requestWithFallback<{
      project: Project;
      prevProject: Project | null;
      nextProject: Project | null;
      related: Project[];
    }>(
      `/api/public/projects/${encodeURIComponent(slug)}`,
      () => getPublicProjectBySlug(slug),
      'Project not found'
    ),
  getServiceBySlug: (slug: string) =>
    requestWithFallback<{ service: Service; allServices: Service[] }>(
      `/api/public/services/${encodeURIComponent(slug)}`,
      () => getPublicServiceBySlug(slug),
      'Service not found'
    ),
  getBlogPosts: (params: { category?: string; search?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return requestWithFallback<{ items: BlogPost[]; total: number; page: number; totalPages: number }>(
      `/api/public/blog?${qs.toString()}`,
      () => queryPublicBlogPosts(params)
    );
  },
  getBlogPostBySlug: (slug: string) =>
    requestWithFallback<{ post: BlogPost; related: BlogPost[] }>(
      `/api/public/blog/${encodeURIComponent(slug)}`,
      () => getPublicBlogPostBySlug(slug),
      'Article not found'
    ),
  submitContact: async (payload: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    budget: string;
    message: string;
    acceptedTerms: boolean;
    website?: string;
  }): Promise<ContactSubmissionResponse> => {
    try {
      return await request<ContactSubmissionResponse>('/api/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch (err) {
      if (err instanceof FallbackEligibleError) {
        const parsed = contactSubmissionSchema.safeParse(payload);
        if (!parsed.success) {
          throw new Error(parsed.error.issues[0]?.message || 'Validation failed');
        }
        const recipient = createPublicSeedDataset().siteSettings.contactEmail;
        const fallbackId = `inq-${Date.now().toString(36)}`;
        return {
          status: 'received',
          id: fallbackId,
          deliveryMode: 'mailto-fallback',
          mailtoUrl: buildContactMailtoUrl(recipient, parsed.data),
          message: `Your inquiry (${fallbackId}) is ready to send via email to ${recipient}.`,
        };
      }
      throw err;
    }
  },

  // Auth
  getAuthStatus: () =>
    requestWithFallback<{
      initialized: boolean;
      envConfigured: boolean;
      readOnlyMode?: boolean;
      defaultEmail: string;
    }>('/api/auth/status', () => ({
      initialized: true,
      envConfigured: false,
      readOnlyMode: true,
      defaultEmail: createPublicSeedDataset().siteSettings.contactEmail,
    })),
  claimAdmin: (payload: { email: string; password: string }) =>
    request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/api/auth/claim',
      { method: 'POST', body: JSON.stringify(payload) }
    ),
  loginAdmin: (payload: { email: string; password: string }) =>
    request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/api/auth/login',
      { method: 'POST', body: JSON.stringify(payload) }
    ),
  forgotPassword: (email: string) =>
    request<{ message: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  resetPassword: (payload: { token: string; newPassword: string }) =>
    request<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    request<{ message: string }>('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin CMS
  getAdminOverview: () =>
    request<{
      stats: {
        totalProjects: number;
        totalServices: number;
        totalSkills: number;
        totalBlogPosts: number;
        totalTestimonials: number;
        totalLogos: number;
        totalMessages: number;
        unreadMessages: number;
      };
      data: {
        siteSettings: SiteSettings;
        projects: Project[];
        services: Service[];
        skills: Skill[];
        testimonials: Testimonial[];
        blogPosts: BlogPost[];
        categories: Category[];
        clientLogos: ClientLogo[];
        contactMessages: ContactMessage[];
        socialLinks: SocialLink[];
      };
    }>('/api/admin/overview'),

  uploadAsset: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request<{ url: string }>('/api/admin/upload', {
      method: 'POST',
      body: formData,
    });
  },

  updateSettings: (settings: SiteSettings) =>
    request<SiteSettings>('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),

  createProject: (project: Omit<Project, 'id'>) =>
    request<Project>('/api/admin/projects', { method: 'POST', body: JSON.stringify(project) }),
  updateProject: (id: string, project: Omit<Project, 'id'>) =>
    request<Project>(`/api/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(project) }),
  deleteProject: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/projects/${id}`, { method: 'DELETE' }),

  createService: (service: Omit<Service, 'id'>) =>
    request<Service>('/api/admin/services', { method: 'POST', body: JSON.stringify(service) }),
  updateService: (id: string, service: Omit<Service, 'id'>) =>
    request<Service>(`/api/admin/services/${id}`, { method: 'PUT', body: JSON.stringify(service) }),
  deleteService: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/services/${id}`, { method: 'DELETE' }),

  createSkill: (skill: Omit<Skill, 'id'>) =>
    request<Skill>('/api/admin/skills', { method: 'POST', body: JSON.stringify(skill) }),
  updateSkill: (id: string, skill: Omit<Skill, 'id'>) =>
    request<Skill>(`/api/admin/skills/${id}`, { method: 'PUT', body: JSON.stringify(skill) }),
  deleteSkill: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/skills/${id}`, { method: 'DELETE' }),

  createTestimonial: (t: Omit<Testimonial, 'id'>) =>
    request<Testimonial>('/api/admin/testimonials', { method: 'POST', body: JSON.stringify(t) }),
  updateTestimonial: (id: string, t: Omit<Testimonial, 'id'>) =>
    request<Testimonial>(`/api/admin/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(t),
    }),
  deleteTestimonial: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/testimonials/${id}`, { method: 'DELETE' }),

  createBlogPost: (post: Omit<BlogPost, 'id'>) =>
    request<BlogPost>('/api/admin/blog', { method: 'POST', body: JSON.stringify(post) }),
  updateBlogPost: (id: string, post: Omit<BlogPost, 'id'>) =>
    request<BlogPost>(`/api/admin/blog/${id}`, { method: 'PUT', body: JSON.stringify(post) }),
  deleteBlogPost: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/blog/${id}`, { method: 'DELETE' }),

  createCategory: (cat: { name: string; slug?: string; type: 'project' | 'blog' }) =>
    request<Category>('/api/admin/categories', { method: 'POST', body: JSON.stringify(cat) }),
  deleteCategory: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/categories/${id}`, { method: 'DELETE' }),

  createLogo: (logo: Omit<ClientLogo, 'id'>) =>
    request<ClientLogo>('/api/admin/logos', { method: 'POST', body: JSON.stringify(logo) }),
  updateLogo: (id: string, logo: Omit<ClientLogo, 'id'>) =>
    request<ClientLogo>(`/api/admin/logos/${id}`, { method: 'PUT', body: JSON.stringify(logo) }),
  deleteLogo: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/logos/${id}`, { method: 'DELETE' }),

  createSocialLink: (link: Omit<SocialLink, 'id'>) =>
    request<SocialLink>('/api/admin/social-links', { method: 'POST', body: JSON.stringify(link) }),
  updateSocialLink: (id: string, link: Omit<SocialLink, 'id'>) =>
    request<SocialLink>(`/api/admin/social-links/${id}`, {
      method: 'PUT',
      body: JSON.stringify(link),
    }),
  deleteSocialLink: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/social-links/${id}`, { method: 'DELETE' }),

  updateMessageStatus: (id: string, status: ContactMessage['status']) =>
    request<ContactMessage>(`/api/admin/messages/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteMessage: (id: string) =>
    request<{ deleted: boolean }>(`/api/admin/messages/${id}`, { method: 'DELETE' }),
};
