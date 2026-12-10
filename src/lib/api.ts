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

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryAuthToken) {
    headers.set('Authorization', `Bearer ${inMemoryAuthToken}`);
  }

  const res = await fetch(url, { ...init, headers });
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      typeof data === 'object' && data && 'error' in data
        ? String((data as { error: unknown }).error)
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data as T;
}

export const portfolioApi = {
  // Public
  getBootstrap: () => request<PublicBootstrapPayload>('/api/public/bootstrap'),
  getProjects: (params: { category?: string; search?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return request<{ items: Project[]; total: number; page: number; totalPages: number }>(
      `/api/public/projects?${qs.toString()}`
    );
  },
  getProjectBySlug: (slug: string) =>
    request<{
      project: Project;
      prevProject: Project | null;
      nextProject: Project | null;
      related: Project[];
    }>(`/api/public/projects/${encodeURIComponent(slug)}`),
  getServiceBySlug: (slug: string) =>
    request<{ service: Service; allServices: Service[] }>(
      `/api/public/services/${encodeURIComponent(slug)}`
    ),
  getBlogPosts: (params: { category?: string; search?: string; page?: number; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params.category) qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    return request<{ items: BlogPost[]; total: number; page: number; totalPages: number }>(
      `/api/public/blog?${qs.toString()}`
    );
  },
  getBlogPostBySlug: (slug: string) =>
    request<{ post: BlogPost; related: BlogPost[] }>(
      `/api/public/blog/${encodeURIComponent(slug)}`
    ),
  submitContact: (payload: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    budget: string;
    message: string;
    acceptedTerms: boolean;
    website?: string;
  }) =>
    request<{ status: string; id: string; message: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  getAuthStatus: () =>
    request<{ initialized: boolean; envConfigured: boolean; defaultEmail: string }>(
      '/api/auth/status'
    ),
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
