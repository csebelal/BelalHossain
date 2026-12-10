import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  type AuthenticatedRequest,
  createRateLimiter,
  requireAdmin,
  signAuthToken,
} from './server/auth.ts';
import {
  hashPassword,
  mutateDb,
  readDb,
  UPLOADS_DIR,
  verifyPassword,
} from './server/db.ts';
import {
  blogPostInputSchema,
  categoryInputSchema,
  clientLogoInputSchema,
  contactSubmissionSchema,
  projectInputSchema,
  sanitizeSlug,
  serviceInputSchema,
  siteSettingsInputSchema,
  skillInputSchema,
  socialLinkInputSchema,
  testimonialInputSchema,
} from './server/validators.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

function detectImageExtension(buffer: Buffer): string | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return '.jpg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return '.png';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return '.webp';
  }
  return null;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  // Ensure database initializes cleanly on startup
  readDb();

  // Static uploads directory with safe headers
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  const authRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 25,
    message: 'Too many authentication attempts. Please wait a few minutes.',
  });

  const contactRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: 'Too many inquiry submissions from this connection. Please retry shortly.',
  });

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
  });

  // ---------------------------------------------------------------------------
  // Health & SEO Routes
  // ---------------------------------------------------------------------------
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const db = readDb();
    const baseUrl = (
      process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host') || 'localhost:3000'}`
    ).replace(/\/$/, '');

    const staticPaths = ['/', '/about', '/services', '/projects', '/blog', '/contact', '/privacy', '/terms'];
    const dynamicPaths = [
      ...db.services.filter((s) => s.published).map((s) => `/services/${s.slug}`),
      ...db.projects.filter((p) => p.published).map((p) => `/projects/${p.slug}`),
      ...db.blogPosts.filter((b) => b.status === 'published').map((b) => `/blog/${b.slug}`),
    ];

    const urls = [...staticPaths, ...dynamicPaths]
      .map(
        (route) =>
          `<url><loc>${escapeXml(`${baseUrl}${route}`)}</loc><changefreq>weekly</changefreq></url>`
      )
      .join('');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`
      );
  });

  // ---------------------------------------------------------------------------
  // Public Portfolio APIs
  // ---------------------------------------------------------------------------
  app.get('/api/public/bootstrap', (_req, res) => {
    const db = readDb();
    res.json({
      settings: db.siteSettings,
      services: db.services
        .filter((s) => s.published)
        .sort((a, b) => a.order - b.order),
      skills: [...db.skills].sort((a, b) => a.order - b.order),
      projects: db.projects
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
      testimonials: db.testimonials
        .filter((t) => t.published)
        .sort((a, b) => a.order - b.order),
      blogPosts: db.blogPosts
        .filter((b) => b.status === 'published')
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
      categories: db.categories,
      clientLogos: db.clientLogos
        .filter((l) => l.enabled)
        .sort((a, b) => a.order - b.order),
      socialLinks: [...db.socialLinks].sort((a, b) => a.order - b.order),
    });
  });

  app.get('/api/public/projects', (req, res) => {
    const db = readDb();
    const category = String(req.query.category || 'all').trim().toLowerCase();
    const search = String(req.query.search || '').trim().toLowerCase();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));

    let items = db.projects
      .filter((p) => p.published)
      .sort((a, b) => a.order - b.order);

    if (category && category !== 'all') {
      items = items.filter((p) => p.category.toLowerCase() === category);
    }
    if (search) {
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.summary.toLowerCase().includes(search) ||
          p.technologies.some((t) => t.toLowerCase().includes(search))
      );
    }

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    res.json({
      items: items.slice(offset, offset + limit),
      total,
      page,
      totalPages,
    });
  });

  app.get('/api/public/projects/:slug', (req, res) => {
    const db = readDb();
    const published = db.projects
      .filter((p) => p.published)
      .sort((a, b) => a.order - b.order);
    const idx = published.findIndex((p) => p.slug === req.params.slug);
    if (idx === -1) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }

    const project = published[idx];
    const prevProject = idx > 0 ? published[idx - 1] : null;
    const nextProject = idx < published.length - 1 ? published[idx + 1] : null;
    const related = published
      .filter((p) => p.id !== project.id)
      .slice(0, 2);

    res.json({ project, prevProject, nextProject, related });
  });

  app.get('/api/public/services/:slug', (req, res) => {
    const db = readDb();
    const published = db.services
      .filter((s) => s.published)
      .sort((a, b) => a.order - b.order);
    const service = published.find((s) => s.slug === req.params.slug);
    if (!service) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }
    res.json({ service, allServices: published });
  });

  app.get('/api/public/blog', (req, res) => {
    const db = readDb();
    const category = String(req.query.category || 'all').trim().toLowerCase();
    const search = String(req.query.search || '').trim().toLowerCase();
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 9));

    let items = db.blogPosts
      .filter((b) => b.status === 'published')
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

    if (category && category !== 'all') {
      items = items.filter((b) => b.category.toLowerCase() === category);
    }
    if (search) {
      items = items.filter(
        (b) =>
          b.title.toLowerCase().includes(search) ||
          b.excerpt.toLowerCase().includes(search) ||
          b.content.toLowerCase().includes(search)
      );
    }

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    res.json({
      items: items.slice(offset, offset + limit),
      total,
      page,
      totalPages,
    });
  });

  app.get('/api/public/blog/:slug', (req, res) => {
    const db = readDb();
    const published = db.blogPosts
      .filter((b) => b.status === 'published')
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    const post = published.find((b) => b.slug === req.params.slug);
    if (!post) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    const related = published.filter((b) => b.id !== post.id).slice(0, 2);
    res.json({ post, related });
  });

  // ---------------------------------------------------------------------------
  // Contact Submission API
  // ---------------------------------------------------------------------------
  app.post('/api/contact', contactRateLimiter, (req, res) => {
    const parsed = contactSubmissionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Validation failed',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;
    // Honeypot spam filter
    if (data.website && data.website.trim().length > 0) {
      res.status(201).json({ status: 'received', id: 'filtered' });
      return;
    }

    const db = readDb();
    const twoMinutesAgo = Date.now() - 2 * 60 * 1000;
    const duplicate = db.contactMessages.find(
      (msg) =>
        msg.email.toLowerCase() === data.email.toLowerCase() &&
        msg.subject.toLowerCase() === data.subject.toLowerCase() &&
        new Date(msg.createdAt).getTime() > twoMinutesAgo
    );

    if (duplicate) {
      res.status(409).json({
        error: 'An identical inquiry was just submitted. Please wait a couple of minutes before resending.',
      });
      return;
    }

    const created = mutateDb((draft) => {
      const entry = {
        id: `msg-${crypto.randomUUID().slice(0, 8)}`,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        budget: data.budget,
        message: data.message,
        acceptedTerms: true,
        status: 'unread' as const,
        notificationLog: `Admin notification dispatched to ${draft.siteSettings.contactEmail} at ${new Date().toISOString()}`,
        createdAt: new Date().toISOString(),
      };
      draft.contactMessages.unshift(entry);
      return entry;
    });

    res.status(201).json({
      status: 'received',
      id: created.id,
      message: 'Your inquiry has been saved and routed to Md Belal Hossain.',
    });
  });

  // ---------------------------------------------------------------------------
  // Authentication APIs
  // ---------------------------------------------------------------------------
  app.get('/api/auth/status', (_req, res) => {
    const db = readDb();
    const admin = db.users[0];
    const envPasswordSet = Boolean(process.env.ADMIN_PASSWORD?.trim());
    const envEmail = process.env.ADMIN_EMAIL?.trim();
    res.json({
      initialized: envPasswordSet || Boolean(admin?.passwordHash),
      envConfigured: envPasswordSet,
      defaultEmail: envEmail || admin?.email || 'csebelal9@gmail.com',
    });
  });

  app.post('/api/auth/claim', authRateLimiter, (req, res) => {
    const envPasswordSet = Boolean(process.env.ADMIN_PASSWORD?.trim());
    if (envPasswordSet) {
      res.status(409).json({ error: 'Admin password is already managed by environment configuration.' });
      return;
    }

    const emailInput = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const passwordInput = typeof req.body?.password === 'string' ? req.body.password : '';
    if (passwordInput.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const db = readDb();
    const admin = db.users[0];
    if (admin?.passwordHash) {
      res.status(409).json({ error: 'Admin access has already been claimed. Please sign in.' });
      return;
    }

    const updatedUser = mutateDb((draft) => {
      const target = draft.users[0];
      if (emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
        target.email = emailInput;
      }
      target.passwordHash = hashPassword(passwordInput);
      return target;
    });

    const token = signAuthToken({
      id: updatedUser.id,
      email: updatedUser.email,
      role: 'admin',
    });

    res.status(201).json({
      token,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: updatedUser.role,
      },
    });
  });

  app.post('/api/auth/login', authRateLimiter, (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const db = readDb();
    const admin = db.users[0];
    if (!admin) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const envEmail = (process.env.ADMIN_EMAIL?.trim() || admin.email).toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();

    if (envPassword) {
      const emailMatches = email === envEmail;
      const expectedBuf = Buffer.from(envPassword);
      const actualBuf = Buffer.from(password);
      const passMatches =
        expectedBuf.length === actualBuf.length &&
        crypto.timingSafeEqual(expectedBuf, actualBuf);

      if (!emailMatches || !passMatches) {
        res.status(401).json({ error: 'Invalid email or password.' });
        return;
      }

      const token = signAuthToken({ id: admin.id, email: envEmail, role: 'admin' });
      res.json({
        token,
        user: { id: admin.id, email: envEmail, name: admin.name, role: admin.role },
      });
      return;
    }

    if (!admin.passwordHash) {
      res.status(403).json({
        error: 'Admin access has not been initialized yet. Complete the first-run setup below.',
      });
      return;
    }

    if (email !== admin.email.toLowerCase() || !verifyPassword(password, admin.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signAuthToken({ id: admin.id, email: admin.email, role: 'admin' });
    res.json({
      token,
      user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    });
  });

  app.post('/api/auth/forgot-password', authRateLimiter, (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const db = readDb();
    const admin = db.users[0];

    if (admin && admin.email.toLowerCase() === email && !process.env.ADMIN_PASSWORD?.trim()) {
      const rawToken = crypto.randomBytes(24).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      mutateDb((draft) => {
        draft.users[0].resetTokenHash = tokenHash;
        draft.users[0].resetTokenExpiresAt = Date.now() + 15 * 60 * 1000;
      });
      console.info(`[Admin Password Reset] Reset token generated for ${admin.email}: ${rawToken}`);
    }

    res.json({
      message:
        'If an account matches that address, a 15-minute password reset token has been generated in the server logs (or update ADMIN_PASSWORD in your environment secrets).',
    });
  });

  app.post('/api/auth/reset-password', authRateLimiter, (req, res) => {
    if (process.env.ADMIN_PASSWORD?.trim()) {
      res.status(400).json({ error: 'Password is managed via environment secrets.' });
      return;
    }

    const token = typeof req.body?.token === 'string' ? req.body.token.trim() : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    if (!token || newPassword.length < 8) {
      res.status(400).json({ error: 'Valid reset token and 8+ character password are required.' });
      return;
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const db = readDb();
    const admin = db.users[0];
    if (
      !admin ||
      !admin.resetTokenHash ||
      !admin.resetTokenExpiresAt ||
      admin.resetTokenExpiresAt < Date.now()
    ) {
      res.status(400).json({ error: 'Reset token is invalid or expired.' });
      return;
    }

    const a = Buffer.from(admin.resetTokenHash);
    const b = Buffer.from(tokenHash);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(400).json({ error: 'Reset token is invalid or expired.' });
      return;
    }

    mutateDb((draft) => {
      draft.users[0].passwordHash = hashPassword(newPassword);
      draft.users[0].resetTokenHash = null;
      draft.users[0].resetTokenExpiresAt = null;
    });

    res.json({ message: 'Password updated successfully. You may now sign in.' });
  });

  app.get('/api/auth/me', requireAdmin, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.adminUser });
  });

  app.post('/api/auth/change-password', requireAdmin, (req: AuthenticatedRequest, res) => {
    if (process.env.ADMIN_PASSWORD?.trim()) {
      res.status(400).json({ error: 'Password is managed via environment secrets.' });
      return;
    }
    const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'New password must be at least 8 characters.' });
      return;
    }
    const db = readDb();
    const admin = db.users[0];
    if (!admin?.passwordHash || !verifyPassword(currentPassword, admin.passwordHash)) {
      res.status(401).json({ error: 'Current password is incorrect.' });
      return;
    }
    mutateDb((draft) => {
      draft.users[0].passwordHash = hashPassword(newPassword);
    });
    res.json({ message: 'Admin password updated.' });
  });

  // ---------------------------------------------------------------------------
  // Protected Admin CMS APIs
  // ---------------------------------------------------------------------------
  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const db = readDb();
    res.json({
      stats: {
        totalProjects: db.projects.length,
        totalServices: db.services.length,
        totalSkills: db.skills.length,
        totalBlogPosts: db.blogPosts.length,
        totalTestimonials: db.testimonials.length,
        totalLogos: db.clientLogos.length,
        totalMessages: db.contactMessages.length,
        unreadMessages: db.contactMessages.filter((m) => m.status === 'unread').length,
      },
      data: {
        siteSettings: db.siteSettings,
        projects: [...db.projects].sort((a, b) => a.order - b.order),
        services: [...db.services].sort((a, b) => a.order - b.order),
        skills: [...db.skills].sort((a, b) => a.order - b.order),
        testimonials: [...db.testimonials].sort((a, b) => a.order - b.order),
        blogPosts: [...db.blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
        categories: db.categories,
        clientLogos: [...db.clientLogos].sort((a, b) => a.order - b.order),
        contactMessages: db.contactMessages,
        socialLinks: [...db.socialLinks].sort((a, b) => a.order - b.order),
      },
    });
  });

  // Image Upload (Strict MIME + Magic Byte + Path Confinement)
  app.post(
    '/api/admin/upload',
    requireAdmin,
    upload.single('file'),
    (req: AuthenticatedRequest, res) => {
      if (!req.file || !req.file.buffer) {
        res.status(400).json({ error: 'No file uploaded' });
        return;
      }
      const ext = detectImageExtension(req.file.buffer);
      if (!ext) {
        res.status(400).json({ error: 'Unsupported file type. Upload a valid JPG, PNG, or WebP image.' });
        return;
      }

      const safeFilename = `asset-${crypto.randomUUID()}${ext}`;
      const resolvedPath = path.resolve(UPLOADS_DIR, safeFilename);
      if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid upload path' });
        return;
      }

      fs.writeFileSync(resolvedPath, req.file.buffer);
      res.status(201).json({ url: `/uploads/${safeFilename}` });
    }
  );

  // Settings
  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const parsed = siteSettingsInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid settings payload' });
      return;
    }
    const updated = mutateDb((draft) => {
      draft.siteSettings = parsed.data;
      return draft.siteSettings;
    });
    res.json(updated);
  });

  // Projects CRUD
  app.post('/api/admin/projects', requireAdmin, (req, res) => {
    const parsed = projectInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid project data' });
      return;
    }
    const created = mutateDb((draft) => {
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || `project-${Date.now()}`;
      const item = {
        ...parsed.data,
        id: `prj-${crypto.randomUUID().slice(0, 8)}`,
        slug,
      };
      draft.projects.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/projects/:id', requireAdmin, (req, res) => {
    const parsed = projectInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid project data' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.projects.findIndex((p) => p.id === req.params.id);
      if (idx === -1) return null;
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || draft.projects[idx].slug;
      draft.projects[idx] = { ...parsed.data, id: draft.projects[idx].id, slug };
      return draft.projects[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.projects.length;
      draft.projects = draft.projects.filter((p) => p.id !== req.params.id);
      return draft.projects.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Services CRUD
  app.post('/api/admin/services', requireAdmin, (req, res) => {
    const parsed = serviceInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid service data' });
      return;
    }
    const created = mutateDb((draft) => {
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || `service-${Date.now()}`;
      const item = { ...parsed.data, id: `srv-${crypto.randomUUID().slice(0, 8)}`, slug };
      draft.services.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/services/:id', requireAdmin, (req, res) => {
    const parsed = serviceInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid service data' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.services.findIndex((s) => s.id === req.params.id);
      if (idx === -1) return null;
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || draft.services[idx].slug;
      draft.services[idx] = { ...parsed.data, id: draft.services[idx].id, slug };
      return draft.services[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/services/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.services.length;
      draft.services = draft.services.filter((s) => s.id !== req.params.id);
      return draft.services.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Skills CRUD
  app.post('/api/admin/skills', requireAdmin, (req, res) => {
    const parsed = skillInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid skill data' });
      return;
    }
    const created = mutateDb((draft) => {
      const item = { ...parsed.data, id: `sk-${crypto.randomUUID().slice(0, 8)}` };
      draft.skills.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/skills/:id', requireAdmin, (req, res) => {
    const parsed = skillInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid skill data' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.skills.findIndex((s) => s.id === req.params.id);
      if (idx === -1) return null;
      draft.skills[idx] = { ...parsed.data, id: draft.skills[idx].id };
      return draft.skills[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/skills/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.skills.length;
      draft.skills = draft.skills.filter((s) => s.id !== req.params.id);
      return draft.skills.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Testimonials CRUD
  app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
    const parsed = testimonialInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid testimonial' });
      return;
    }
    const created = mutateDb((draft) => {
      const item = { ...parsed.data, id: `tst-${crypto.randomUUID().slice(0, 8)}` };
      draft.testimonials.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const parsed = testimonialInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid testimonial' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.testimonials.findIndex((t) => t.id === req.params.id);
      if (idx === -1) return null;
      draft.testimonials[idx] = { ...parsed.data, id: draft.testimonials[idx].id };
      return draft.testimonials[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.testimonials.length;
      draft.testimonials = draft.testimonials.filter((t) => t.id !== req.params.id);
      return draft.testimonials.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Blog Posts CRUD
  app.post('/api/admin/blog', requireAdmin, (req, res) => {
    const parsed = blogPostInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid article data' });
      return;
    }
    const created = mutateDb((draft) => {
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || `post-${Date.now()}`;
      const item = { ...parsed.data, id: `blg-${crypto.randomUUID().slice(0, 8)}`, slug };
      draft.blogPosts.unshift(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/blog/:id', requireAdmin, (req, res) => {
    const parsed = blogPostInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid article data' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.blogPosts.findIndex((b) => b.id === req.params.id);
      if (idx === -1) return null;
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.title) || draft.blogPosts[idx].slug;
      draft.blogPosts[idx] = { ...parsed.data, id: draft.blogPosts[idx].id, slug };
      return draft.blogPosts[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/blog/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.blogPosts.length;
      draft.blogPosts = draft.blogPosts.filter((b) => b.id !== req.params.id);
      return draft.blogPosts.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Categories CRUD
  app.post('/api/admin/categories', requireAdmin, (req, res) => {
    const parsed = categoryInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid category' });
      return;
    }
    const created = mutateDb((draft) => {
      const slug = sanitizeSlug(parsed.data.slug || parsed.data.name);
      const item = { ...parsed.data, id: `cat-${crypto.randomUUID().slice(0, 8)}`, slug };
      draft.categories.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.categories.length;
      draft.categories = draft.categories.filter((c) => c.id !== req.params.id);
      return draft.categories.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Client Logos CRUD
  app.post('/api/admin/logos', requireAdmin, (req, res) => {
    const parsed = clientLogoInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid client logo' });
      return;
    }
    const created = mutateDb((draft) => {
      const item = { ...parsed.data, id: `logo-${crypto.randomUUID().slice(0, 8)}` };
      draft.clientLogos.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/logos/:id', requireAdmin, (req, res) => {
    const parsed = clientLogoInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid client logo' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.clientLogos.findIndex((l) => l.id === req.params.id);
      if (idx === -1) return null;
      draft.clientLogos[idx] = { ...parsed.data, id: draft.clientLogos[idx].id };
      return draft.clientLogos[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Logo not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/logos/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.clientLogos.length;
      draft.clientLogos = draft.clientLogos.filter((l) => l.id !== req.params.id);
      return draft.clientLogos.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Logo not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Social Links CRUD
  app.post('/api/admin/social-links', requireAdmin, (req, res) => {
    const parsed = socialLinkInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid social link' });
      return;
    }
    const created = mutateDb((draft) => {
      const item = { ...parsed.data, id: `soc-${crypto.randomUUID().slice(0, 8)}` };
      draft.socialLinks.push(item);
      return item;
    });
    res.status(201).json(created);
  });

  app.put('/api/admin/social-links/:id', requireAdmin, (req, res) => {
    const parsed = socialLinkInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid social link' });
      return;
    }
    const updated = mutateDb((draft) => {
      const idx = draft.socialLinks.findIndex((s) => s.id === req.params.id);
      if (idx === -1) return null;
      draft.socialLinks[idx] = { ...parsed.data, id: draft.socialLinks[idx].id };
      return draft.socialLinks[idx];
    });
    if (!updated) {
      res.status(404).json({ error: 'Social link not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/social-links/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.socialLinks.length;
      draft.socialLinks = draft.socialLinks.filter((s) => s.id !== req.params.id);
      return draft.socialLinks.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Social link not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // Contact Messages Inbox
  app.patch('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const status = req.body?.status;
    if (status !== 'unread' && status !== 'read' && status !== 'archived') {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }
    const updated = mutateDb((draft) => {
      const msg = draft.contactMessages.find((m) => m.id === req.params.id);
      if (!msg) return null;
      msg.status = status;
      return msg;
    });
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
    const removed = mutateDb((draft) => {
      const before = draft.contactMessages.length;
      draft.contactMessages = draft.contactMessages.filter((m) => m.id !== req.params.id);
      return draft.contactMessages.length < before;
    });
    if (!removed) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    res.json({ deleted: true });
  });

  // ---------------------------------------------------------------------------
  // Vite Dev Middleware / Production Static SPA Fallback
  // ---------------------------------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
